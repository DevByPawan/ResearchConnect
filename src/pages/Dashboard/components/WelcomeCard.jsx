import { FileText, Users, TrendingUp } from "lucide-react";

const WelcomeCard = () => {
    return (
        <div
            className="
            mt-8
            bg-white
            rounded-3xl
            border
            border-slate-200
            p-7
            shadow-sm
            flex
            justify-between
            items-center
        "
        >
            <div>
                <p className="text-slate-500 text-sm">
                    Welcome Back
                </p>

                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                    Pawan Agrahari
                </h2>

                <p className="mt-3 text-slate-500 max-w-xl">
                    Track publications, monitor research impact and discover collaboration opportunities.
                </p>

                <div className="flex gap-4 mt-8">
                    <button className="h-11 px-6 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">
                        Upload Publication
                    </button>

                    <button className="h-10 px-5 rounded-xl border border-slate-300 hover:bg-slate-100 transition">
                        Find Researchers
                    </button>
                </div>
            </div>

            <div className="w-64 rounded-2xl bg-slate-50 border border-slate-200 p-4">
                <h3 className="font-semibold text-slate-800 mb-4">
                    Research Overview
                </h3>

                <div className="space-y-4">

                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <FileText size={18} />
                            <span>Publications</span>
                        </div>

                        <span className="font-bold">24</span>
                    </div>

                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <TrendingUp size={18} />
                            <span>Research Score</span>
                        </div>

                        <span className="font-bold">87</span>
                    </div>

                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Users size={18} />
                            <span>Collaborations</span>
                        </div>

                        <span className="font-bold">18</span>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default WelcomeCard;