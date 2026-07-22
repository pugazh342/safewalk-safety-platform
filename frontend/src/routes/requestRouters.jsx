import express from 'express';
import { createEscortRequest } from '../controllers/requestController.js';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const router = express.Router();

// 1. Get all pending requests (MUST be placed before /:id routes)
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

// 2. Create a new escort request (Passenger)
router.post('/', createEscortRequest);

// 3. Accept a request (Volunteer)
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