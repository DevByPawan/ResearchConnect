import { profileData } from "../data/profileData";
import { Brain, Sparkles } from "lucide-react";

const ResearchInterestCard = () => {
    return (
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-8">

            <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center">
                    <Brain className="text-blue-600" size={22} />
                </div>

                <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                        Research Interests
                    </h2>

                    <p className="text-slate-500 text-sm mt-1">
                        Primary research domains
                    </p>
                </div>

            </div>

            <div className="flex flex-wrap gap-3 mt-8">

                {profileData.researchInterests.map((interest, index) => (

                    <div
                        key={index}
                        className="
                            flex
                            items-center
                            gap-2
                            px-4
                            py-2
                            rounded-full
                            bg-blue-50
                            border
                            border-blue-100
                            hover:bg-blue-100
                            transition-all
                        "
                    >

                        <Sparkles
                            size={15}
                            className="text-blue-600"
                        />

                        <span className="text-sm font-medium text-blue-700">
                            {interest}
                        </span>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default ResearchInterestCard;