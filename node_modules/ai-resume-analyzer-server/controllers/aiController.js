import { askQuestion } from '../services/aiService.js';

export const help = async (req, res) => {
  const { question, history } = req.body;
  if (!question || typeof question !== 'string') {
    return res.status(400).json({ message: 'Question is required' });
  }

  try {
    const answer = await askQuestion(question, history);
    res.json({ answer });
  } catch (error) {
    console.error('AI help controller error:', error);
    res.status(500).json({ message: 'AI help failed' });
  }
};
