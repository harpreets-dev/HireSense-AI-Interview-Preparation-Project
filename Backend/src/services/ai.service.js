const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const puppeteer = require("puppeteer");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

/* --------------------------- ZOD SCHEMAS --------------------------- */

const interviewReportSchema = z.object({
    title: z.string(),

    matchScore: z.number(),

    technicalQuestions: z.array(
        z.object({
            question: z.string(),
            intention: z.string(),
            answer: z.string(),
        })
    ),

    behavioralQuestions: z.array(
        z.object({
            question: z.string(),
            intention: z.string(),
            answer: z.string(),
        })
    ),

    skillGaps: z.array(
        z.object({
            skill: z.string(),
            severity: z.enum(["low", "medium", "high"]),
        })
    ),

    preparationPlan: z.array(
        z.object({
            day: z.number(),
            focus: z.string(),
            tasks: z.array(z.string()),
        })
    ),
});

const resumePdfSchema = z.object({
    html: z.string(),
});

/* --------------------------- HELPERS --------------------------- */

function cleanJson(text) {

    if (!text) {
        throw new Error("Gemini returned an empty response.");
    }

    text = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");

    if (start === -1 || end === -1) {
        throw new Error("No JSON object found.\n\n" + text);
    }

    return JSON.parse(text.substring(start, end + 1));
}

async function generateInterviewReport({
    resume,
    selfDescription,
    jobDescription,
}) {

    const prompt = `
You are an expert technical recruiter.

Analyze the candidate and generate an interview preparation report.

Return ONLY a valid JSON object.

DO NOT return markdown.
DO NOT return explanations.
DO NOT return any extra fields.

The JSON MUST have EXACTLY this structure:

{
  "title": "Software Engineer",

  "matchScore": 85,

  "technicalQuestions": [
    {
      "question": "...",
      "intention": "...",
      "answer": "..."
    }
  ],

  "behavioralQuestions": [
    {
      "question": "...",
      "intention": "...",
      "answer": "..."
    }
  ],

  "skillGaps": [
    {
      "skill": "...",
      "severity": "low"
    }
  ],

  "preparationPlan": [
    {
      "day": 1,
      "focus": "...",
      "tasks": [
        "...",
        "..."
      ]
    }
  ]
}

Candidate Resume:

${resume || "Not Provided"}

Self Description:

${selfDescription || "Not Provided"}

Job Description:

${jobDescription}
`;

    try {

        const response = await ai.models.generateContent({
            model: "gemini-flash-latest",
            contents: prompt,
        });

        const text =
            typeof response.text === "function"
                ? response.text()
                : response.text;

        console.log("========= GEMINI INTERVIEW =========");
        console.log(text);
        console.log("===================================");

        const json = cleanJson(text);

        return interviewReportSchema.parse(json);

    } catch (err) {

        console.error("Gemini Interview Error");

        console.error(err);

        throw err;
    }
}

async function generatePdfFromHtml(htmlContent) {

    const browser = await puppeteer.launch({
        headless: true,
    });

    const page = await browser.newPage();

    await page.setContent(htmlContent, {
        waitUntil: "networkidle0",
    });

    const pdfBuffer = await page.pdf({
        format: "A4",
        printBackground: true,
        margin: {
            top: "20mm",
            bottom: "20mm",
            left: "15mm",
            right: "15mm",
        },
    });

    await browser.close();

    return pdfBuffer;
}

async function generateResumePdf({
    resume,
    selfDescription,
    jobDescription,
}) {

    const prompt = `
You are an expert ATS Resume Writer.

Generate a professional ATS-friendly resume.

Return ONLY a valid JSON object.

DO NOT return markdown.
DO NOT return explanations.

The JSON MUST have EXACTLY this structure:

{
    "html":"<html>...</html>"
}

Requirements:

- Professional modern resume
- ATS Friendly
- Highlight relevant skills
- Tailor resume according to job description
- Maximum 2 pages
- Use proper HTML with inline CSS
- Do NOT use external CSS
- Return ONLY JSON

Candidate Resume:

${resume || "Not Provided"}

Self Description:

${selfDescription || "Not Provided"}

Job Description:

${jobDescription}
`;

    try {

        const response = await ai.models.generateContent({
            model: "gemini-flash-latest",
            contents: prompt,
        });

        const text =
            typeof response.text === "function"
                ? response.text()
                : response.text;

        console.log("========= GEMINI RESUME =========");
        console.log(text);
        console.log("================================");

        const json = cleanJson(text);

        const validated = resumePdfSchema.parse(json);

        return await generatePdfFromHtml(validated.html);

    } catch (err) {

        console.error("Gemini Resume Error");

        console.error(err);

        throw err;
    }
}

module.exports = {
    generateInterviewReport,
    generateResumePdf,
};