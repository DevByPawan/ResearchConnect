import { publicationStats } from "../data/publicationData";
import {
    FileText,
    Quote,
    BarChart3,
    TrendingUp,
} from "lucide-react";

const icons = {
    Publications: FileText,
    Citations: Quote,
    "H-Index": BarChart3,
    "Research Score": TrendingUp,
};

const PublicationStats = () => {
    return (
        <div className="grid grid-cols-4 gap-6">

            {publicationStats.map((item) => {

                const Icon = icons[item.title];

                return (

                    <div
                        key={item.id}
                        className="
bg-white
border
border-slate-200
rounded-2xl
p-6
shadow-sm
hover:-translate-y-1
hover:shadow-lg
transition-all
duration-300
"
                    >

                        <div className="flex justify-between items-center">

                            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">

                                <Icon
                                    className="text-blue-600"
                                    size={24}
                                />

                            </div>

                            <span className="text-green-600 text-xs font-semibold">
                                +8%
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

export default PublicationStats;