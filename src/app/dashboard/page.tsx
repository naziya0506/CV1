import { db } from "@/db";
import { coverLetters } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";
import { eq, desc } from "drizzle-orm";
import { FileText, Clock, Send, CheckCircle } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
    const { userId } = await auth();

    if (!userId) return null;

    const recentLetters = await db.query.coverLetters.findMany({
        where: eq(coverLetters.userId, userId),
        orderBy: [desc(coverLetters.createdAt)],
        limit: 5,
    });

    const totalLetters = await db.query.coverLetters.findMany({
        where: eq(coverLetters.userId, userId),
    });

    return (
        <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="bg-indigo-50 p-3 rounded-xl text-indigo-600">
                            <FileText className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-500">Total Letters</p>
                            <p className="text-2xl font-bold font-outfit">{totalLetters.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="bg-violet-50 p-3 rounded-xl text-violet-600">
                            <Clock className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-500">Last Generated</p>
                            <p className="text-2xl font-bold font-outfit">
                                {recentLetters.length > 0 ? new Date(recentLetters[0].createdAt).toLocaleDateString() : 'None'}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center space-x-4 mb-4">
                        <div className="bg-emerald-50 p-3 rounded-xl text-emerald-600">
                            <CheckCircle className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-500">Success Rate</p>
                            <p className="text-2xl font-bold font-outfit">100%</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="p-6 border-b flex justify-between items-center">
                    <h3 className="font-bold text-lg font-outfit">Recent Cover Letters</h3>
                    <Link href="/dashboard/history" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                        View All
                    </Link>
                </div>
                <div className="divide-y">
                    {recentLetters.length > 0 ? (
                        recentLetters.map((letter) => (
                            <div key={letter.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                                <div className="flex items-center space-x-4">
                                    <div className="bg-slate-100 p-2 rounded-lg">
                                        <FileText className="h-5 w-5 text-slate-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">{letter.jobTitle}</h4>
                                        <p className="text-sm text-slate-500">{letter.companyName}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <span className="text-xs text-slate-400">
                                        {new Date(letter.createdAt).toLocaleDateString()}
                                    </span>
                                    <Link href={`/dashboard/letter/${letter.id}`} className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg transition-all">
                                        <Send className="h-4 w-4" />
                                    </Link>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="p-12 text-center">
                            <FileText className="h-12 w-12 text-slate-200 mx-auto mb-4" />
                            <p className="text-slate-500 mb-6">You haven't generated any cover letters yet.</p>
                            <Link href="/dashboard/generate" className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-700 transition-all">
                                Create Your First Letter
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
