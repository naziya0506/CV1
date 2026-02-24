"use server";

import { generateCoverLetter } from "@/lib/ai";
import { db } from "@/db";
import { coverLetters } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";

export async function generateCoverLetterAction(formData: FormData) {
    const { userId } = await auth();

    if (!userId) {
        return { success: false, error: "Unauthorized" };
    }

    const jobTitle = formData.get("jobTitle") as string;
    const companyName = formData.get("companyName") as string;
    const jobDescription = formData.get("jobDescription") as string;
    const resumeText = formData.get("resumeText") as string;

    if (!jobTitle || !companyName || !jobDescription || !resumeText) {
        return { success: false, error: "Missing required fields" };
    }

    try {
        const generatedContent = await generateCoverLetter({
            jobTitle,
            companyName,
            jobDescription,
            resumeText,
        });

        if (!generatedContent) {
            return { success: false, error: "Failed to generate content" };
        }

        // Save to database
        await db.insert(coverLetters).values({
            userId,
            jobTitle,
            companyName,
            jobDescription,
            resumeText,
            generatedContent,
        });

        revalidatePath("/dashboard");
        revalidatePath("/dashboard/history");

        return { success: true, content: generatedContent };
    } catch (error) {
        console.error("Action error:", error);
        return { success: false, error: "An error occurred during generation" };
    }
}

export async function deleteCoverLetterAction(formData: FormData) {
    const { userId } = await auth();
    if (!userId) return;

    const idString = formData.get("id") as string;
    const id = parseInt(idString);
    if (isNaN(id)) return;

    try {
        await db.delete(coverLetters).where(eq(coverLetters.id, id));
        revalidatePath("/dashboard");
        revalidatePath("/dashboard/history");
    } catch (error) {
        console.error("Delete error:", error);
    }
}
