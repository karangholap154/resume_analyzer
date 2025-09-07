const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

async function analyzeResume(resumeText) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
    You are an expert technical recruiter and career coach.
    Analyze the following resume text and extract the information into a valid JSON object.

    Resume Text:
    """
    ${resumeText}
    """

    JSON Structure:
    {
      "name": "string | null",
      "email": "string | null",
      "phone": "string | null",
      "linkedin_url": "string | null",
      "portfolio_url": "string | null",
      "summary": "string | null",
      "work_experience": [
        { "role": "string", "company": "string", "duration": "string", "description": ["string"] }
      ],
      "education": [
        { "degree": "string", "institution": "string", "graduation_year": "string" }
      ],
      "technical_skills": ["string"],
      "soft_skills": ["string"],
      "projects": ["string"],
      "certifications": ["string"],
      "resume_rating": "number (1-10)",
      "improvement_areas": "string",
      "upskill_suggestions": ["string"]
    }

    Return ONLY valid JSON with no extra text.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse JSON safely
    return JSON.parse(text);
  } catch (error) {
    console.error("Error analyzing resume with Gemini:", error);
    throw error;
  }
}

module.exports = { analyzeResume };
