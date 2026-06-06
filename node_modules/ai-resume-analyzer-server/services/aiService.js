import OpenAI from 'openai';

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

const fallbackAnalysis = async (text) => {
  const baseScore = Math.min(80, Math.max(50, Math.floor(text.length / 50)));
  const randomFactor = Math.floor(Math.random() * 20);
  const score = Math.min(100, baseScore + randomFactor);

  const jobMatchScore = Math.min(100, Math.max(50, score + Math.floor(Math.random() * 15 - 5)));

  return {
    atsScore: score,
    technicalSkills: ['React', 'Node.js', 'JavaScript', 'MongoDB'],
    missingKeywords: ['Docker', 'AWS', 'TypeScript', 'CI/CD'],
    strengths: [
      'Good use of action verbs in descriptions.',
      'Clear section headings.',
      'Education is clearly stated.'
    ],
    weaknesses: [
      'Missing quantifiable metrics in experience.',
      'Summary section could be more impactful.',
      'Some formatting inconsistencies detected.'
    ],
    formattingFeedback: 'The resume structure is decent, but ensure consistent bullet points and font sizes throughout.',
    generalFeedback: 'This is a simulated AI analysis because a valid OpenAI API key was not provided. However, your resume has been parsed successfully! To get real AI feedback, please add a valid OpenAI API key to your backend .env file.',
    actionableFeedback: 'Focus on quantifying your achievements, tailoring your experience to role-specific keywords, and simplifying each bullet point for clarity.',
    actionItems: [
      'Add measurable results for each professional achievement.',
      'Include industry-specific keywords aligned with software engineering roles.',
      'Keep bullet points concise and action-oriented.',
    ],
    jobMatchScore,
    recommendedJobs: ['Frontend Developer', 'Full Stack Engineer', 'Software Engineer'],
    jobMatchFeedback: 'This resume appears well-aligned to software engineering roles, especially those focused on frontend development and full-stack work. Update your experience with more role-specific keywords and measurable outcomes for an even stronger match.',
  };
};

export default async function analyzeResumeText(text) {
  if (!process.env.OPENAI_API_KEY) {
    return fallbackAnalysis(text);
  }

  try {
    const prompt = `
You are an expert ATS (Applicant Tracking System) and senior technical recruiter.
Analyze the following resume text and return a JSON object evaluating the resume.
Do NOT wrap the response in markdown blocks like \`\`\`json, just return the raw JSON object.

The JSON MUST match exactly this schema:
{
  "atsScore": (number between 0 and 100),
  "technicalSkills": (array of strings, e.g., ["React", "Node.js", "Python"]),
  "missingKeywords": (array of strings, suggest standard industry keywords missing from the text),
  "strengths": (array of strings, max 3 bullet points highlighting strong areas),
  "weaknesses": (array of strings, max 3 bullet points highlighting weak areas or lacking metrics),
  "formattingFeedback": (string, feedback on the text layout, grammar, and readability),
  "generalFeedback": (string, a comprehensive 2-3 sentence overall review),
  "actionableFeedback": (string, a concise set of prioritized recommendations to improve the resume),
  "actionItems": (array of strings, specific action steps the candidate can take to improve the resume),
  "jobMatchScore": (number between 0 and 100 representing overall role fit),
  "recommendedJobs": (array of strings, top 3-5 job titles this resume is best matched to),
  "jobMatchFeedback": (string, a concise summary of the candidate's fit for those roles)
}

Resume Text:
${text}
`;

    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 800,
      response_format: { type: 'json_object' }
    });

    const content = completion.choices[0].message.content || '';
    const parsed = JSON.parse(content);
    return parsed;
  } catch (error) {
    console.error('OpenAI analysis failed:', error);
    return fallbackAnalysis(text);
  }
}

export async function askQuestion(question, history = []) {
  const getStaticAnswer = () => {
    const normalized = question.trim().toLowerCase();

    if (/upload|submit/.test(normalized) && /resume/.test(normalized)) {
      return 'To upload your resume, go to the Analyze page, choose a PDF or Word document, and click submit. Supported formats are PDF, DOC, and DOCX, and the file should be under 5MB.';
    }

    if (/format|file|type/.test(normalized) && /resume/.test(normalized)) {
      return 'We currently support PDF, DOC, and DOCX resume uploads. Please keep the file size under 5MB for the best results.';
    }

    if (/score|ats|analysis/.test(normalized)) {
      return 'After uploading your resume, the system evaluates it for ATS compatibility, keyword usage, formatting, and overall strength, then returns a score and improvement suggestions.';
    }

    if (/keyword|skills|matching/.test(normalized)) {
      return 'The assistant reviews your resume keywords and suggests improvements so your resume better matches job roles and passes ATS filters.';
    }

    return 'This helper provides quick guidance about uploading resumes, supported formats, and getting the best AI analysis. If you want, ask another question like "What formats are supported?" or "How can I improve my resume score?"';
  };

  if (!process.env.OPENAI_API_KEY || !client?.chat?.completions?.create) {
    return getStaticAnswer();
  }

  try {
    const system = { role: 'system', content: 'You are a helpful assistant that provides concise, actionable resume and usage guidance.' };
    // Map provided history (if any) into assistant/user messages the model understands
    const mapped = Array.isArray(history)
      ? history.map((h) => ({ role: h.role === 'ai' ? 'assistant' : 'user', content: h.text || h.content }))
      : [];

    const messages = [system, ...mapped, { role: 'user', content: question }];

    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      max_tokens: 400
    });

    const content = completion.choices?.[0]?.message?.content;
    return content || getStaticAnswer();
  } catch (error) {
    console.error('AI help failed:', error);
    return getStaticAnswer();
  }
}
