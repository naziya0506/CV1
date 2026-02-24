import { db } from "@/db";
import { coverLetters } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq, and } from "drizzle-orm";
import { FileText, Building2, Calendar, ChevronLeft, Download, Copy } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyButton from "@/components/CopyButton";

export default async function LetterPage({ params }: { params: { id: string } }) {
    const { userId } = await auth();
    if (!userId) return null;

    const letterId = parseInt(params.id);
    if (isNaN(letterId)) notFound();

    const letter = await db.query.coverLetters.findFirst({
        where: and(
            eq(coverLetters.id, letterId),
            eq(coverLetters.userId, userId)
        ),
    });

    if (!letter) notFound();

    return (
        <div className="max-w-4xl mx-auto">
            <Link
                href="/dashboard/history"
                className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors mb-8 font-medium"
            >
                <ChevronLeft className="h-4 w-4" />
                Back to History
            </Link>

            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden mb-8">
                <div className="p-8 border-b bg-slate-50/50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-bold font-outfit text-slate-900 mb-1">{letter.jobTitle}</h2>
                        <div className="flex flex-wrap items-center gap-4 text-slate-500 text-sm">
                            <span className="flex items-center gap-1.5 font-medium">
                                <Building2 className="h-4 w-4 text-indigo-500" />
                                {letter.companyName}
                            </span>
                            <span className="flex items-center gap-1.5 font-medium">
                                <Calendar className="h-4 w-4 text-indigo-500" />
                                {new Date(letter.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                    <div className="flex gap-3 w-full md:w-auto">
                        <CopyButton text={letter.generatedContent} />
                    </div>
                </div>

                <div className="p-8 md:p-12 lg:p-16 whitespace-pre-wrap font-serif leading-relaxed text-slate-800 text-lg selection:bg-indigo-100">
                    {letter.generatedContent}
                </div>
            </div>

            <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
                <h3 className="font-bold text-indigo-900 mb-2 font-outfit">Prompt Context</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                    <div>
                        <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">Job Description Snapshot</p>
                        <p className="text-sm text-indigo-700/80 line-clamp-4 bg-white/50 p-3 rounded-lg border border-indigo-100/50">
                            {letter.jobDescription}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">Resume Snapshot</p>
                        <p className="text-sm text-indigo-700/80 line-clamp-4 bg-white/50 p-3 rounded-lg border border-indigo-100/50">
                            {letter.resumeText}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
