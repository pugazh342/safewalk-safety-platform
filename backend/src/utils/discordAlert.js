export const sendDiscordSOS = async (userId, lat, lng) => {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) return;

  const locationUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  const payload = {
    content: "🚨 **EMERGENCY SOS TRIGGERED** 🚨\n@everyone Immediate action required!",
    embeds: [{
      title: "SafeWalk Emergency Alert",
      color: 16711680, // Hex for Red
      fields: [
        { name: "User ID", value: userId, inline: true },
        { name: "Live Location", value: `[Click here to view on Google Maps](${locationUrl})`, inline: false }
      ],
      timestamp: new Date().toISOString()
    }]
  };

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    console.log("✅ Discord SOS fired successfully.");
  } catch (error) {
    console.error("❌ Discord webhook failed:", error);
  }
};