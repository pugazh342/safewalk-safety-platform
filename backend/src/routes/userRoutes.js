// Get user profile and emergency contact
router.get('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let user = await prisma.user.findUnique({
      where: { id },
      include: { emergencyContacts: true }
    });

    // If user record doesn't exist locally yet (Supabase auth sync fallback)
    if (!user) {
      user = await prisma.user.create({
        data: {
          id,
          email: req.query.email || 'user@safewalk.com',
          name: 'SafeWalk User'
        },
        include: { emergencyContacts: true }
      });
    }

    res.json({
      success: true,
      user: {
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isVerified: user.isVerified
      },
      emergencyContact: user.emergencyContacts[0] || null
    });
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// Update user profile and emergency contact
router.put('/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { phone, emergencyContact } = req.body;

    // Update user phone
    await prisma.user.update({
      where: { id },
      data: { phone }
    });

    // Upsert emergency contact
    if (emergencyContact && emergencyContact.name) {
      const existing = await prisma.emergencyContact.findFirst({ where: { userId: id } });
      if (existing) {
        await prisma.emergencyContact.update({
          where: { id: existing.id },
          data: {
            name: emergencyContact.name,
            phone: emergencyContact.phone,
            email: emergencyContact.email
          }
        });
      } else {
        await prisma.emergencyContact.create({
          data: {
            userId: id,
            name: emergencyContact.name,
            phone: emergencyContact.phone,
            email: emergencyContact.email
          }
        });
      }
    }

    res.json({ success: true, message: "Profile updated successfully." });
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});