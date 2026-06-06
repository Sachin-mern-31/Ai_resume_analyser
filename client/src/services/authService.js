import api from './api';

export async function login(credentials) {
  try {
    const response = await api.post('/auth/login', credentials);
    const data = response.data;
    if (data?.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export async function sendOtp(email) {
  try {
    const response = await api.post('/auth/send-otp', { email });
    return response.data;
  } catch (error) {
    console.error('Send OTP error:', error.response?.data || error.message);
    throw error;
  }
}

export async function register(credentials) {
  try {
    const response = await api.post('/auth/register', credentials);
    const data = response.data;
    if (data?.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  } catch (error) {
    console.error('Register error:', error.response?.data || error.message);
    throw error;
  }
}

export async function verifyOtp(payload) {
  try {
    const response = await api.post('/auth/verify-otp', payload);
    return response.data;
  } catch (error) {
    console.error('Verify OTP error:', error.response?.data || error.message);
    throw error;
  }
}

export async function resendOtp(email) {
  try {
    const response = await api.post('/auth/resend-otp', { email });
    return response.data;
  } catch (error) {
    console.error('Resend OTP error:', error.response?.data || error.message);
    throw error;
  }
}

export async function forgotPassword(email) {
  try {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  } catch (error) {
    console.error('Forgot password error:', error.response?.data || error.message);
    throw error;
  }
}

export async function resetPassword(payload) {
  try {
    const response = await api.post('/auth/reset-password', payload);
    return response.data;
  } catch (error) {
    console.error('Reset password error:', error.response?.data || error.message);
    throw error;
  }
}

export async function analyzeResume(file) {
  try {
    const formData = new FormData();
    formData.append('resume', file);

    const response = await api.post('/resume/analyze', formData);
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
}
