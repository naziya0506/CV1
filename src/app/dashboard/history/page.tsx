import { db } from "@/db";
import { coverLetters } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq, desc } from "drizzle-orm";
import { FileText, Calendar, Building2, Trash2 } from "lucide-react";
import Link from "next/link";
import { deleteCoverLetterAction } from "@/app/actions";

export default async function HistoryPage() {
    const { userId } = await auth();

    if (!userId) return null;

    const letters = await db.query.coverLetters.findMany({
        where: eq(coverLetters.userId, userId),
        orderBy: [desc(coverLetters.createdAt)],
    });

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-8">
                <h2 className="text-3xl font-bold font-outfit text-slate-900 mb-2">Generation History</h2>
                <p className="text-slate-500">Access all your previously generated cover letters.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {letters.length > 0 ? (
                    letters.map((letter) => (
                        <div key={letter.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group overflow-hidden">
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
                                        <FileText className="h-6 w-6" />
                                    </div>
                                    <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                                        <Calendar className="h-3 w-3" />
                                        {new Date(letter.createdAt).toLocaleDateString()}
                                    </span>
                                </div>

                                <h3 className="font-bold text-lg text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors line-clamp-1">
                                    {letter.jobTitle}
                                </h3>
                                <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                                    <Building2 className="h-4 w-4" />
                                    {letter.companyName}
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t gap-2">
                                    <Link
                                        href={`/dashboard/letter/${letter.id}`}
                                        className="flex-1 text-center bg-slate-50 hover:bg-slate-100 text-slate-900 py-2 rounded-lg text-sm font-bold transition-all"
                                    >
                                        View Letter
                                    </Link>
                                    <form action={deleteCoverLetterAction}>
                                        <input type="hidden" name="id" value={letter.id} />
                                        <button
                                            type="submit"
                                            className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-20 bg-white rounded-3xl border border-dashed border-slate-200 text-center">
                        <FileText className="h-16 w-16 text-slate-100 mx-auto mb-4" />
                        <h3 className="text-xl font-bold font-outfit text-slate-900 mb-2">No History Yet</h3>
                        <p className="text-slate-500 mb-8">Start generating tailored letters to see them here.</p>
                        <Link href="/dashboard/generate" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
                            Create New Letter
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
