import { FolderOpen, CircleCheckBig } from "lucide-react";

const FilterBar = () => {
    return (
        <div className="flex gap-4">

            <div className="relative">
                <FolderOpen
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <select
                    className="
                        h-12
                        pl-11
                        pr-8
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        outline-none
                        focus:border-blue-500
                    "
                >
                    <option>All Categories</option>
                    <option>Machine Learning</option>
                    <option>Web Development</option>
                    <option>Deep Learning</option>
                    <option>IoT</option>
                </select>
            </div>

            <div className="relative">
                <CircleCheckBig
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <select
                    className="
                        h-12
                        pl-11
                        pr-8
                        rounded-xl
                        border
                        border-slate-200
                        bg-white
                        outline-none
                        focus:border-blue-500
                    "
                >
                    <option>All Status</option>
                    <option>Planning</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                </select>
            </div>

        </div>
    );
};

export default FilterBar;