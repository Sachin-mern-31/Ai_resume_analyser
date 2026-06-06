import nodemailer from 'nodemailer';

const sendEmail = async (email, subject, text, html) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail', // Standard configuration for Gmail
      auth: {
        user: process.env.SMTP_EMAIL || 'your-email@gmail.com', // Fallback for safety
        pass: process.env.SMTP_PASSWORD || 'your-app-password',
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_EMAIL || 'your-email@gmail.com',
      to: email,
      subject: subject,
      text: text,
      html: html,
    });

    console.log(`Email sent successfully to ${email}`);
  } catch (error) {
    console.error('Email not sent:', error);
    throw new Error('Failed to send email');
  }
};

export default sendEmail;
