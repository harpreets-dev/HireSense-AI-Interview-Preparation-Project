const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

/* -------------------------------------------------------------------------- */
/*                               ZOD SCHEMA                                   */
/* -------------------------------------------------------------------------- */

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
            severity: z.enum([
                "low",
                "medium",
                "high",
            ]),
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

/* -------------------------------------------------------------------------- */
/*                             HELPER FUNCTION                                */
/* -------------------------------------------------------------------------- */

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

    if (start === -1 || end ===-1) {
        throw new Error(
            "No valid JSON object found.\n\n" + text
        );
    }

    return JSON.parse(
        text.substring(start, end + 1)
    );
}

/* -------------------------------------------------------------------------- */
/*                     GENERATE INTERVIEW REPORT                              */
/* -------------------------------------------------------------------------- */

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
            model: ""gemini-3.7-flash"",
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

    } catch (error) {

        console.error("Gemini Interview Error");
        console.error(error);

        throw error;

    }

}

/* -------------------------------------------------------------------------- */
/*                                  EXPORTS                                   */
/* -------------------------------------------------------------------------- */

module.exports = {
    generateInterviewReport,
};
