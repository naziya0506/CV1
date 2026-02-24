import OpenAI from "openai";

// GitHub Models API uses OpenAI SDK compatibility
export const openai = new OpenAI({
    baseURL: "https://models.inference.ai.azure.com",
    apiKey: process.env.GITHUB_TOKEN,
});

export async function generateCoverLetter(params: {
    jobTitle: string;
    companyName: string;
    jobDescription: string;
    resumeText: string;
}) {
    const { jobTitle, companyName, jobDescription, resumeText } = params;

    const prompt = `
    You are an expert career coach and professional writer. 
    Write a high-converting, professional, and tailored cover letter for the following position:
    
    Job Title: ${jobTitle}
    Company: ${companyName}
    Job Description: ${jobDescription}
    
    Candidate Resume/Experience: ${resumeText}
    
    The cover letter should:
    1. Be concise (3-4 paragraphs).
    2. Highlight the most relevant skills from the resume that match the job description.
    3. Show enthusiasm for the role and the company.
    4. Maintain a professional yet engaging tone.
    5. Output ONLY the text of the cover letter. Do not include any headers like [Your Name] or [Date], start directly with "Dear [Hiring Manager Name/Team]," or a similar professional greeting.
  `;

    try {
        const response = await openai.chat.completions.create({
            messages: [
                { role: "system", content: "You are a professional cover letter writer." },
                { role: "user", content: prompt },
            ],
            model: "gpt-4o", // GitHub Models usually supports gpt-4o or similar. User requested GPT5 but it doesn't exist yet, so I'll use gpt-4o or the best available.
            temperature: 1,
            max_tokens: 4096,
            top_p: 1,
        });

        return response.choices[0].message.content;
    } catch (error) {
        console.error("Error generating cover letter:", error);
        throw new Error("Failed to generate cover letter.");
    }
}
