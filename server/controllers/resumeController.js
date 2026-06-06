import fs from 'fs/promises';
import analyzeResumeText from '../services/aiService.js';
import parseResume from '../utils/resumeParser.js';
import Resume from '../models/Resume.js';

export const analyzeResume = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Resume file is required' });
  }

  try {
    const text = await parseResume(req.file.path);
    const analysis = await analyzeResumeText(text);
    
    // Save to database
    const savedResume = await Resume.create({
      user: req.user._id,
      fileName: req.file.originalname,
      ...analysis
    });

    return res.json(savedResume);
  } catch (error) {
    console.error('Resume analysis failed:', error.message);
    return res.status(500).json({ message: 'Resume analysis failed' });
  } finally {
    try {
      await fs.unlink(req.file.path);
    } catch (cleanupError) {
      console.warn('Failed to remove uploaded resume file:', cleanupError.message);
    }
  }
};

export const getResumeHistory = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(resumes);
  } catch (error) {
    console.error('Failed to fetch resume history:', error.message);
    res.status(500).json({ message: 'Server error fetching history' });
  }
};
