import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { FileText, PlusCircle, LayoutDashboard, History, Settings } from "lucide-react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-slate-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r flex flex-col">
                <div className="p-6">
                    <Link href="/dashboard" className="flex items-center space-x-2">
                        <div className="bg-indigo-600 p-1 rounded-lg">
                            <FileText className="h-5 w-5 text-white" />
                        </div>
                        <span className="font-bold text-lg font-outfit">CoverLetterGen</span>
                    </Link>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <Link
                        href="/dashboard"
                        className="flex items-center space-x-3 px-4 py-3 text-slate-700 hover:bg-slate-50 hover:text-indigo-600 rounded-xl transition-all font-medium group"
                    >
                        <LayoutDashboard className="h-5 w-5 group-hover:scale-110 transition-transform" />
                        <span>Overview</span>
                    </Link>
                    <Link
                        href="/dashboard/generate"
                        className="flex items-center space-x-3 px-4 py-3 text-slate-700 hover:bg-slate-50 hover:text-indigo-600 rounded-xl transition-all font-medium group"
                    >
                        <PlusCircle className="h-5 w-5 group-hover:scale-110 transition-transform" />
                        <span>New Letter</span>
                    </Link>
                    <Link
                        href="/dashboard/history"
                        className="flex items-center space-x-3 px-4 py-3 text-slate-700 hover:bg-slate-50 hover:text-indigo-600 rounded-xl transition-all font-medium group"
                    >
                        <History className="h-5 w-5 group-hover:scale-110 transition-transform" />
                        <span>History</span>
                    </Link>
                </nav>

                <div className="p-4 border-t">
                    <div className="flex items-center space-x-3 px-4 py-3">
                        <UserButton afterSignOutUrl="/" />
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-slate-900 leading-none mb-1">Account</span>
                            <span className="text-xs text-slate-500">Manage Profile</span>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                <header className="h-16 bg-white border-b flex items-center justify-between px-8 sticky top-0 z-10">
                    <h2 className="font-bold text-xl font-outfit">Dashboard</h2>
                    <div className="flex items-center space-x-4">
                        <Link href="/dashboard/generate" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 transition-all flex items-center gap-2">
                            <PlusCircle className="h-4 w-4" />
                            Create New
                        </Link>
                    </div>
                </header>
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
