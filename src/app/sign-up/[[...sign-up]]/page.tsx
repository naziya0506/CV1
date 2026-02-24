import { SignUp } from "@clerk/nextjs";

export default function Page() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-50 p-4">
            <SignUp appearance={{
                elements: {
                    formButtonPrimary: 'bg-indigo-600 hover:bg-indigo-700 text-sm font-bold',
                    card: 'shadow-xl border border-slate-100 rounded-3xl',
                    headerTitle: 'font-outfit text-2xl font-bold',
                }
            }} />
        </div>
    );
}
