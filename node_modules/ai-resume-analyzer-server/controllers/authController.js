import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Otp from '../models/Otp.js';
import generateToken from '../utils/generateToken.js';
import sendEmail from '../utils/sendEmail.js';

export const sendOtp = async (req, res) => {
  const { email } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString(); // 6-digit OTP

    await Otp.deleteMany({ email }); // Remove any existing OTP for this email
    await Otp.create({ email, otp: otpCode });

    const emailText = `Your verification code is ${otpCode}. It will expire in 5 minutes.`;
    
    // In development without SMTP credentials, we can bypass actually sending or log it:
    if (process.env.SMTP_EMAIL && process.env.SMTP_PASSWORD) {
      await sendEmail(email, 'Your Verification Code', emailText);
    } else {
      console.log(`[DEV MODE] OTP generated for ${email}: ${otpCode}`);
    }

    res.status(200).json({ message: 'OTP sent to email' });
  } catch (error) {
    console.error('Error sending OTP:', error);
    res.status(500).json({ message: 'Failed to send OTP' });
  }
};

export const registerUser = async (req, res) => {
  const { name, email, password, otp } = req.body;

  if (!otp) {
    return res.status(400).json({ message: 'OTP is required' });
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: 'Email already registered' });
  }

  const otpRecord = await Otp.findOne({ email, otp });
  if (!otpRecord) {
    return res.status(400).json({ message: 'Invalid or expired OTP' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashedPassword });

  await Otp.deleteMany({ email }); // Clean up

  res.status(201).json({
    message: 'User registered successfully.',
    user: { id: user._id, name: user.name, email: user.email },
    token: generateToken(user._id),
  });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Allow login for all users (old accounts may not have isVerified set)
  res.json({
    user: { id: user._id, name: user.name, email: user.email },
    token: generateToken(user._id),
  });
};

export const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  try {
    const otpRecord = await Otp.findOne({ email, otp });
    if (!otpRecord) return res.status(400).json({ message: 'Invalid or expired OTP' });

    // If a user exists and was created earlier (registration flow), mark verified
    const user = await User.findOne({ email });
    if (user) {
      user.isVerified = true;
      await user.save();
      await Otp.deleteMany({ email });
      return res.json({ message: 'Email verified', token: generateToken(user._id) });
    }

    // Otherwise inform the client to complete registration
    await Otp.deleteMany({ email });
    return res.json({ message: 'OTP valid. You may now complete registration.' });
  } catch (error) {
    console.error('Verify OTP error:', error);
    res.status(500).json({ message: 'Server error verifying OTP' });
  }
};

export const resendOtp = async (req, res) => {
  const { email } = req.body;
  try {
    // generate and save new OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    await Otp.deleteMany({ email });
    await Otp.create({ email, otp: otpCode });

    const html = `<p>Your verification code is <strong>${otpCode}</strong>. It will expire in 5 minutes.</p>`;
    if (process.env.SMTP_EMAIL && process.env.SMTP_PASSWORD) {
      await sendEmail(email, 'Your Verification Code', null, html);
    } else {
      console.log(`[DEV MODE] Resent OTP for ${email}: ${otpCode}`);
    }

    res.json({ message: 'OTP resent' });
  } catch (error) {
    console.error('Resend OTP error:', error);
    res.status(500).json({ message: 'Failed to resend OTP' });
  }
};

export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    await Otp.deleteMany({ email });
    await Otp.create({ email, otp: otpCode });

    const html = `<p>Your password reset code is <strong>${otpCode}</strong>. It will expire in 5 minutes.</p>`;
    if (process.env.SMTP_EMAIL && process.env.SMTP_PASSWORD) {
      await sendEmail(email, 'Password Reset Code', null, html);
    } else {
      console.log(`[DEV MODE] Password reset OTP for ${email}: ${otpCode}`);
    }

    res.json({ message: 'Password reset OTP sent' });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ message: 'Failed to send password reset OTP' });
  }
};

export const resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;
  try {
    const otpRecord = await Otp.findOne({ email, otp });
    if (!otpRecord) return res.status(400).json({ message: 'Invalid or expired OTP' });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    await Otp.deleteMany({ email });

    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ message: 'Failed to reset password' });
  }
};
