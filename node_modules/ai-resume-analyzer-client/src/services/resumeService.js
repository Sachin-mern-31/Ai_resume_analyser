import api from './api';

export async function uploadResume(file) {
  try {
    const formData = new FormData();
    formData.append('resume', file);

    const response = await api.post('/resume/analyze', formData);
    return response.data;
  } catch (error) {
    console.error('Upload failed:', error);
    return null;
  }
}

export async function getResumeHistory() {
  try {
    const response = await api.get('/resume/history');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch history:', error);
    return [];
  }
}
