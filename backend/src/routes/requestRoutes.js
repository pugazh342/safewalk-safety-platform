import express from 'express';
import { createEscortRequest } from '../controllers/requestController.js';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const router = express.Router();

// MUST be placed BEFORE any /:id routes
router.get('/pending', async (req, res) => {
  try {
    const requests = await prisma.escortRequest.findMany({
      where: { status: 'PENDING' },
      orderBy: { createdAt: 'desc' }
    });
    res.json({ success: true, data: requests });
  } catch (error) {
    console.error("Error fetching pending requests:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

router.post('/', createEscortRequest);

router.patch('/:id/accept', async (req, res) => {
  try {
    const { id } = req.params;
    const { volunteerId } = req.body;

    const updatedRequest = await prisma.escortRequest.update({
      where: { id },
      data: { 
        status: 'ACCEPTED',
        volunteerId: volunteerId || 'VOLUNTEER_DEFAULT'
      }
    });

    res.json({ success: true, message: "Request accepted successfully.", data: updatedRequest });
  } catch (error) {
    console.error("Error accepting request:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

export default router;

// 4. Complete/End a request
router.patch('/:id/complete', async (req, res) => {
  try {
    const { id } = req.params;
    const updatedRequest = await prisma.escortRequest.update({
      where: { id },
      data: { status: 'COMPLETED' }
    });
    res.json({ success: true, message: "Escort completed successfully.", data: updatedRequest });
  } catch (error) {
    console.error("Error completing request:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// Volunteer application route
router.post('/volunteers/apply', async (req, res) => {
  try {
    const { userId, fullName, phone, idProof } = req.body;
    
    // Update user role to VOLUNTEER, but keep isVerified as false
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name: fullName,
        phone: phone,
        role: 'VOLUNTEER',
        isVerified: false
      }
    });

    res.json({ success: true, message: "Application submitted successfully.", data: updatedUser });
  } catch (error) {
    console.error("Error submitting volunteer application:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// Admin verification route
router.patch('/admin/verify-volunteer/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { isVerified: true }
    });
    res.json({ success: true, message: "Volunteer verified successfully.", data: updatedUser });
  } catch (error) {
    console.error("Error verifying volunteer:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});