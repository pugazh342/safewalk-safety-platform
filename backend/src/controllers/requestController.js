import pkg from '@prisma/client';
const { PrismaClient } = pkg;

const prisma = new PrismaClient();

export const createEscortRequest = async (req, res) => {
  try {
    const { userId, startLat, startLng, endLat, endLng } = req.body;

    const newRequest = await prisma.escortRequest.create({
      data: {
        userId,
        startLat,
        startLng,
        endLat,
        endLng,
        status: 'PENDING'
      }
    });

    console.log(`New request created: ${newRequest.id}`);

    res.status(201).json({
      success: true,
      message: "Escort request created successfully.",
      data: newRequest
    });

  } catch (error) {
    console.error("Error creating request:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};