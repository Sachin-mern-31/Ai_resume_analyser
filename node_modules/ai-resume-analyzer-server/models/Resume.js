import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    filePath: { type: String, required: false },
    fileName: { type: String, required: false },
    atsScore: { type: Number, default: 0 },
    technicalSkills: [{ type: String }],
    missingKeywords: [{ type: String }],
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    formattingFeedback: { type: String, default: '' },
    generalFeedback: { type: String, default: '' },
    actionableFeedback: { type: String, default: '' },
    actionItems: [{ type: String }],
    jobMatchScore: { type: Number, default: 0 },
    recommendedJobs: [{ type: String }],
    jobMatchFeedback: { type: String, default: '' },
  },
  { timestamps: true }
);

const Resume = mongoose.model('Resume', resumeSchema);
export default Resume;
