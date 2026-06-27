import { Orbit } from "lucide-react";

const SidebarLogo = () => {
    return (
        <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-sm">
                <Orbit size={24} className="text-white" />
            </div>

            <div>
                <h1 className="text-[17px] font-bold text-slate-900">
                    ResearchConnect
                </h1>

                <p className="text-[13px] text-slate-500 mt-0.5">
                    Connect • Collaborate • Discover
                </p>
            </div>
        </div>
    );
};

export default SidebarLogo;