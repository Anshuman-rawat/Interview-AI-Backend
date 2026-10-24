const { GoogleGenAI } = require("@google/genai")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
})

const MODELS = ["gemini-3.6-flash", "gemini-2.5-flash"]

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

async function generateWithRetry(request) {
    let lastError
    for (const model of MODELS) {
        for (let attempt = 1; attempt <= 3; attempt++) {
            try {
                return await ai.models.generateContent({ ...request, model })
            } catch (err) {
                lastError = err
                const isBusy = err.status === 503 || String(err.message).includes("503")
                if (!isBusy) throw err
                console.log(`${model} busy, attempt ${attempt}/3`)
                await sleep(attempt * 3000)
            }
        }
    }
    throw lastError
}

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {

    const promt = `Generate an interview report for a candidate based on the following details:

    Resume: ${resume}
    Self Description: ${selfDescription}
    Job Description: ${jobDescription}

    Respond ONLY with valid JSON — no markdown code blocks, no explanation. Use EXACTLY this structure and these EXACT key names:

{
     "title": "a short job title for this role, e.g. Full Stack Developer at BrightPath",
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

    const response = await generateWithRetry({
        contents: promt,
        config: { responseMimeType: "application/json" }
    })

    return JSON.parse(response.text)
}

module.exports = generateInterviewReport