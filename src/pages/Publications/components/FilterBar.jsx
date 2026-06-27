import { Calendar, BookOpen, FileText } from "lucide-react";

const FilterBar = () => {
    return (
        <div className="flex items-center gap-4">

            {/* Year */}

            <div className="relative">

                <Calendar
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <select
                    className="
                        h-12
                        pl-11
                        pr-8
                        rounded-2xl
                        border
                        border-slate-200
                        bg-white
                        shadow-sm
                        text-sm
                        outline-none
                        transition-all
                        duration-300
                        hover:border-blue-300
                        focus:border-blue-500
                        focus:ring-4
                        focus:ring-blue-100
                    "
                >
                    <option>All Years</option>
                    <option>2025</option>
                    <option>2024</option>
                    <option>2023</option>
                </select>

            </div>

            {/* Journal */}

            <div className="relative">

                <BookOpen
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <select
                    className="
                        h-12
                        pl-11
                        pr-8
                        rounded-2xl
                        border
                        border-slate-200
                        bg-white
                        shadow-sm
                        text-sm
                        outline-none
                        transition-all
                        duration-300
                        hover:border-blue-300
                        focus:border-blue-500
                        focus:ring-4
                        focus:ring-blue-100
                    "
                >
                    <option>All Journals</option>
                    <option>IEEE Access</option>
                    <option>Springer</option>
                    <option>Elsevier</option>
                    <option>Nature</option>
                </select>

            </div>

            {/* Status */}

            <div className="relative">

                <FileText
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <select
                    className="
                        h-12
                        pl-11
                        pr-8
                        rounded-2xl
                        border
                        border-slate-200
                        bg-white
                        shadow-sm
                        text-sm
                        outline-none
                        transition-all
                        duration-300
                        hover:border-blue-300
                        focus:border-blue-500
                        focus:ring-4
                        focus:ring-blue-100
                    "
                >
                    <option>All Status</option>
                    <option>Published</option>
                    <option>Under Review</option>
                    <option>Draft</option>
                </select>

            </div>

        </div>
    );
};

export default FilterBar;