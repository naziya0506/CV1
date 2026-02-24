"use client";

import { useState } from "react";
import { generateCoverLetterAction } from "@/app/actions";
import { Loader2, Sparkles, Send, Copy, Check, RefreshCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function GenerateForm() {
    const [loading, setLoading] = useState(false);
    const [generatedContent, setGeneratedContent] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);
    const router = useRouter();

    const handleGenerate = async (formData: FormData) => {
        setLoading(true);
        const promise = generateCoverLetterAction(formData);

        toast.promise(promise, {
            loading: 'Crafting your perfect cover letter...',
            success: (data) => {
                if (data.success) {
                    setGeneratedContent(data.content);
                    router.refresh();
                    return 'Cover letter generated successfully!';
                }
                throw new Error(data.error || 'Failed to generate');
            },
            error: (err) => err.message || 'Something went wrong',
        });

        try {
            await promise;
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        if (generatedContent) {
            navigator.clipboard.writeText(generatedContent);
            setCopied(true);
            toast.success("Copied to clipboard!");
            setTimeout(() => setCopied(false), 2000);
        }
    };

    if (generatedContent) {
        return (
            <div className="p-8 animate-fade-in">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
                    <div>
                        <h3 className="text-2xl font-bold font-outfit text-slate-900">Final Result</h3>
                        <p className="text-sm text-slate-500">Your tailored cover letter is ready.</p>
                    </div>
                    <div className="flex gap-3 w-full md:w-auto">
                        <button
                            onClick={copyToClipboard}
                            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all shadow-sm"
                        >
                            {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                            {copied ? "Copied!" : "Copy Text"}
                        </button>
                        <button
                            onClick={() => setGeneratedContent(null)}
                            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
                        >
                            <RefreshCcw className="h-4 w-4" />
                            Generate Another
                        </button>
                    </div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12 whitespace-pre-wrap font-serif leading-relaxed text-slate-800 shadow-inner min-h-[500px] text-lg selection:bg-indigo-100">
                    {generatedContent}
                </div>
            </div>
        );
    }

    return (
        <form action={handleGenerate} className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-700 ml-1">Job Title</label>
                    <input
                        name="jobTitle"
                        required
                        placeholder="e.g. Senior Frontend Engineer"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm focus:bg-white"
                    />
                </div>
                <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-700 ml-1">Company Name</label>
                    <input
                        name="companyName"
                        required
                        placeholder="e.g. Google"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm focus:bg-white"
                    />
                </div>
            </div>

            <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 ml-1">Job Description</label>
                <textarea
                    name="jobDescription"
                    required
                    placeholder="Paste the job description here..."
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all h-40 resize-none shadow-sm focus:bg-white"
                />
            </div>

            <div className="space-y-3">
                <label className="text-sm font-bold text-slate-700 ml-1">Your Resume / Experience</label>
                <textarea
                    name="resumeText"
                    required
                    placeholder="Paste your resume or relevant experience here..."
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all h-60 resize-none shadow-sm focus:bg-white"
                />
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-5 rounded-2xl text-xl font-extrabold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-4 group hover:-translate-y-1"
            >
                {loading ? (
                    <>
                        <Loader2 className="h-6 w-6 animate-spin" />
                        Generating Your Future...
                    </>
                ) : (
                    <>
                        <Sparkles className="h-6 w-6 group-hover:scale-125 transition-transform duration-300" />
                        Generate Cover Letter
                        <Send className="h-5 w-5 opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all" />
                    </>
                )}
            </button>
        </form>
    );
}
