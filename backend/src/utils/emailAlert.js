import nodemailer from 'nodemailer';

export const sendEmailSOS = async (userId, lat, lng) => {
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  const alertEmail = process.env.EMERGENCY_CONTACT_EMAIL;

  if (!emailUser || !emailPass || !alertEmail) return;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: emailUser, pass: emailPass }
  });

  const locationUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  const mailOptions = {
    from: emailUser,
    to: alertEmail,
    subject: `🚨 URGENT: SOS Alert from SafeWalk User ${userId} 🚨`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; border: 3px solid red; border-radius: 8px; max-width: 600px;">
        <h2 style="color: red; margin-top: 0;">Emergency Alert Triggered</h2>
        <p>A SafeWalk user has pressed the SOS button.</p>
        <p><b>User ID:</b> ${userId}</p>
        <p>Please check their live location and dispatch help immediately:</p>
        <a href="${locationUrl}" style="display: inline-block; background: red; color: white; padding: 12px 20px; text-decoration: none; font-weight: bold; border-radius: 5px; margin-top: 10px;">View Live Location on Google Maps</a>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("✅ Email SOS fired successfully.");
  } catch (error) {
    console.error("❌ Email delivery failed:", error);
  }
};