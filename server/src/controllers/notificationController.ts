import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import prisma from '../db';

// @desc    Get all notifications for a user
// @route   GET /api/notifications
// @access  Private
export const getNotifications = asyncHandler(async (req: any, res: Response) => {
    // This is a simplified version. A real app might have a more complex notification system.
    const notifications = await prisma.notification.findMany({
        // where: { employeeId: req.user.id }, // Or notifications could be global
        orderBy: {
            timestamp: 'desc',
        },
        take: 20,
    });
    res.json(notifications);
});

// @desc    Mark notifications as read
// @route   POST /api/notifications/read
// @access  Private
export const markNotificationAsRead = asyncHandler(async (req: any, res: Response) => {
    const notificationId = req.params.id;
    
    const notification = await prisma.notification.update({
        where: { 
            id: notificationId,
            employeeId: req.user.id // Ensure user can only mark their own notifications as read
        },
        data: { read: true }
    });
    
    res.json(notification);
});
