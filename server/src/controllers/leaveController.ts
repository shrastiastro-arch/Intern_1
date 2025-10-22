import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import prisma from '../db';
import { LeaveStatus, LeaveType } from '@prisma/client';

// @desc    Get all leave requests (Admin/HR/Manager)
// @route   GET /api/leaves
// @access  Private
export const getAllLeaveRequests = asyncHandler(async (req: Request, res: Response) => {
    const requests = await prisma.leaveRequest.findMany({
        orderBy: { startDate: 'desc' }
    });
    res.json(requests);
});

// @desc    Get my leave requests
// @route   GET /api/leaves/my
// @access  Private
export const getMyLeaveRequests = asyncHandler(async (req: any, res: Response) => {
    const requests = await prisma.leaveRequest.findMany({
        where: { employeeId: req.user.id },
        orderBy: { startDate: 'desc' }
    });
    res.json(requests);
});

// @desc    Get all leave balances
// @route   GET /api/leaves/balances
// @access  Private
export const getAllLeaveBalances = asyncHandler(async (req: Request, res: Response) => {
    const balances = await prisma.leaveBalance.findMany();
    const formattedBalances = balances.map(balance => ({
        employeeId: balance.employeeId,
        balances: [
            { type: 'Annual', total: balance.annual, used: balance.annualUsed, pending: balance.annualPending },
            { type: 'Sick', total: balance.sick, used: balance.sickUsed, pending: balance.sickPending },
            { type: 'Casual', total: balance.casual, used: balance.casualUsed, pending: balance.casualPending },
            { type: 'Unpaid', total: balance.unpaid, used: balance.unpaidUsed, pending: balance.unpaidPending },
        ]
    }));
    res.json(formattedBalances);
});

// @desc    Get my leave balances
// @route   GET /api/leaves/balances/my
// @access  Private
export const getMyLeaveBalances = asyncHandler(async (req: any, res: Response) => {
    const balance = await prisma.leaveBalance.findUnique({
        where: { employeeId: req.user.id }
    });
    
    if (!balance) {
        res.status(404);
        throw new Error('Leave balance not found');
    }
    
    const response = {
        employeeId: req.user.id,
        balances: [
            { type: 'Annual', total: balance.annual, used: balance.annualUsed, pending: balance.annualPending },
            { type: 'Sick', total: balance.sick, used: balance.sickUsed, pending: balance.sickPending },
            { type: 'Casual', total: balance.casual, used: balance.casualUsed, pending: balance.casualPending },
            { type: 'Unpaid', total: balance.unpaid, used: balance.unpaidUsed, pending: balance.unpaidPending },
        ]
    };
    res.json(response);
});

// @desc    Submit a new leave request
// @route   POST /api/leaves
// @access  Private
// @desc    Submit a new leave request
// @route   POST /api/leaves
// @access  Private
export const createLeaveRequest = asyncHandler(async (req: any, res: Response) => {
    const { leaveType, startDate, endDate, reason } = req.body;
    const sDate = new Date(startDate);
    const eDate = new Date(endDate);
    const days = Math.ceil((eDate.getTime() - sDate.getTime()) / (1000 * 3600 * 24)) + 1;

    const balance = await prisma.leaveBalance.findUnique({
        where: { employeeId: req.user.id }
    });

    if (!balance) {
        res.status(400);
        throw new Error('Leave balance not found');
    }

    // Check available balance based on leave type
    let availableBalance = 0;
    let currentUsed = 0;
    let currentPending = 0;

    switch (leaveType) {
        case LeaveType.Annual:
            availableBalance = balance.annual;
            currentUsed = balance.annualUsed;
            currentPending = balance.annualPending;
            break;
        case LeaveType.Sick:
            availableBalance = balance.sick;
            currentUsed = balance.sickUsed;
            currentPending = balance.sickPending;
            break;
        case LeaveType.Casual:
            availableBalance = balance.casual;
            currentUsed = balance.casualUsed;
            currentPending = balance.casualPending;
            break;
        case LeaveType.Unpaid:
            availableBalance = 999; // Unlimited unpaid leave
            currentUsed = balance.unpaidUsed;
            currentPending = balance.unpaidPending;
            break;
    }

    if (leaveType !== LeaveType.Unpaid && (availableBalance - currentUsed - currentPending) < days) {
        res.status(400);
        throw new Error('Insufficient leave balance');
    }

    const employee = await prisma.employee.findUnique({ where: { id: req.user.id }});

    const leaveRequest = await prisma.leaveRequest.create({
        data: {
            employeeId: req.user.id,
            employeeName: employee!.name,
            leaveType,
            startDate: sDate,
            endDate: eDate,
            reason,
            days,
            status: LeaveStatus.Pending,
        }
    });

    // Update pending balance
    const updateData: any = {};
    switch (leaveType) {
        case LeaveType.Annual:
            updateData.annualPending = currentPending + days;
            break;
        case LeaveType.Sick:
            updateData.sickPending = currentPending + days;
            break;
        case LeaveType.Casual:
            updateData.casualPending = currentPending + days;
            break;
        case LeaveType.Unpaid:
            updateData.unpaidPending = currentPending + days;
            break;
    }

    await prisma.leaveBalance.update({
        where: { employeeId: req.user.id },
        data: updateData
    });

    res.status(201).json(leaveRequest);
});

// @desc    Action a leave request (Approve/Reject)
// @route   PUT /api/leaves/:id/action
// @access  Private (Admin/HR/Manager)
export const updateLeaveRequestStatus = asyncHandler(async (req: Request, res: Response) => {
    const { status } = req.body;
    const requestId = req.params.id;

    const request = await prisma.leaveRequest.findUnique({ where: { id: requestId } });
    if (!request || request.status !== LeaveStatus.Pending) {
        res.status(400);
        throw new Error('Leave request not found or already actioned');
    }

    const updatedRequest = await prisma.leaveRequest.update({
        where: { id: requestId },
        data: { status }
    });

    const balance = await prisma.leaveBalance.findUnique({
        where: { employeeId: request.employeeId }
    });
    
    if (balance) {
        const updateData: any = {};
        
        switch (request.leaveType) {
            case LeaveType.Annual:
                updateData.annualPending = balance.annualPending - request.days;
                if (status === LeaveStatus.Approved) {
                    updateData.annualUsed = balance.annualUsed + request.days;
                }
                break;
            case LeaveType.Sick:
                updateData.sickPending = balance.sickPending - request.days;
                if (status === LeaveStatus.Approved) {
                    updateData.sickUsed = balance.sickUsed + request.days;
                }
                break;
            case LeaveType.Casual:
                updateData.casualPending = balance.casualPending - request.days;
                if (status === LeaveStatus.Approved) {
                    updateData.casualUsed = balance.casualUsed + request.days;
                }
                break;
            case LeaveType.Unpaid:
                updateData.unpaidPending = balance.unpaidPending - request.days;
                if (status === LeaveStatus.Approved) {
                    updateData.unpaidUsed = balance.unpaidUsed + request.days;
                }
                break;
        }

        await prisma.leaveBalance.update({
            where: { employeeId: request.employeeId },
            data: updateData
        });
    }

    res.json(updatedRequest);
});
