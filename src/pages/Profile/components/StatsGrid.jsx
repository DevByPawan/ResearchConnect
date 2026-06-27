import { profileData } from "../data/profileData";
import {
    FileText,
    Quote,
    Users,
    TrendingUp,
} from "lucide-react";

const icons = {
    Publications: FileText,
    Citations: Quote,
    Followers: Users,
    "Research Score": TrendingUp,
};

const StatsGrid = () => {
    return (
        <div className="grid grid-cols-4 gap-6 mt-8">

            {profileData.stats.map((item) => {

                const Icon = icons[item.title];

                return (

                    <div
                        key={item.id}
                        className="
                        bg-white
                        rounded-2xl
                        border
                        border-slate-200
                        p-6
                        shadow-sm
                        hover:shadow-md
                        transition-all
                    "
                    >

                        <div className="flex items-center justify-between">

                            <Icon
                                size={24}
                                className="text-blue-600"
                            />

                            <span className="text-xs font-medium text-green-600">
                                +12%
                            </span>

                        </div>

                        <h2 className="mt-5 text-4xl font-bold text-slate-900">
                            {item.value}
                        </h2>

                        <p className="mt-2 text-slate-500">
                            {item.title}
                        </p>

                    </div>

                );
            })}

        </div>
    );
};

export default StatsGrid;