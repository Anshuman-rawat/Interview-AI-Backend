const { GoogleGenAI } = require("@google/genai")
const {z, int} = require("zod")
const {zodToJsonSchema} = require("zod-to-json-schema")
const { response } = require("../app")

const ai = new GoogleGenAI({
    apiKey:process.env.GOOGLE_GENAI_API_KEY
})

const interviewReportSchema = z.object({

    jobmatchScore:z.number().int().min(0).max(100).describe("Job match score is the score which tells how much you are suitable for the job you are applying for, it is calculated based on your resume,self describe and job describe"),
    technicalQuestions:z.array(z.object({
        question:z.string().describe("Technical question you can face in the interview"),
        intention:z.string().describe("Intention of the interviewer behind asking this question"),
        answer:z.string().describe("how to answer this question in the interview,what points to cover in the answer,what approach to take while answering this question")
    })),
    behavioralQuestions:z.array(z.object({
        question:z.string().describe("Behavioral question you can face in the interview"),
        intention:z.string().describe("Intention of the interviewer behind asking this question"),
        answer:z.string().describe("how to answer this question in the interview,what points to cover in the answer,what approach to take while answering this question")
    })).describe("Behavioral questions are the questions which are asked to know about your personality,work ethics,teamwork skills,problem solving skills etc"),
    skillGaps:z.array(z.object({
        skill:z.string().describe("Skill you need to improve to crack the interview"),
        severity:z.enum(["low", "medium", "high"]).describe("Severity of the skill gap, how much important is this skill for the job you are applying for")
    })).describe("Skill gaps are the areas where you need to improve to crack the interview"),
    preprationPlan:z.array(z.object({
        day:z.number().int().describe("Day number of the preparation plan"),
        focus:z.string().describe("Focus of the day, what to focus on this day"),
        tasks:z.array(z.string()).describe("Tasks to be done on this day")
    })).describe("Preparation plan is the plan which will help you to prepare for the interview in a structured way"),
    title:z.string().describe("Title of the interview report, it should be a short and catchy title which describes the interview report"),


})

async function generateInterviewReport({resume,selfDescription,jobDescription}){
    
   const promt = `Generate an interview report for a candidate based on the following details:

    Resume: ${resume}
    Self Description: ${selfDescription}
    Job Description: ${jobDescription}

    Respond ONLY with valid JSON — no markdown code blocks, no explanation. Use EXACTLY this structure and these EXACT key names:

{
     "matchScore": <a number between 0 and 100>,
     "technicalQuestions": [
     {"question": "...", "intention": "...", "answer": "..."}
 ],
     "behavioralQuestions": [
      {"question": "...", "intention": "...", "answer": "..."}
],
    "skillGaps": [
      {"skill": "...", "severity": "low, medium, or high"}
 ],
    "preparationPlan": [
      {"day": 1, "focus": "...", "tasks": ["..."]}
]
}

Generate at least 4 technicalQuestions, 3 behavioralQuestions, 2-3 skillGaps, and a 5-day preparationPlan.`

    const response = await ai.models.generateContent({
    model:"gemini-3.6-flash",
    contents:promt,
    config:{
        responseMimeType:"application/json",
    }

    })
    
    return JSON.parse(response.text)
}

module.exports = generateInterviewReport