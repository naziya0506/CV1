import { generateCoverLetterAction } from "@/app/actions";
import { Sparkles, ArrowRight, Loader2 } from "lucide-react";
import GenerateForm from "@/components/GenerateForm";

export default function GeneratePage() {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h2 className="text-3xl font-bold font-outfit text-slate-900 mb-2">Create New Cover Letter</h2>
                <p className="text-slate-500">Provide the job details and your resume to generate a tailored letter.</p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
                <GenerateForm />
            </div>
        </div>
    );
}
