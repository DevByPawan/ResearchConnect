import { Search } from "lucide-react";

const SearchBar = () => {
    return (
        <div className="relative w-full">

            <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
                type="text"
                placeholder="Search publications..."
                className="
                    w-full
                    h-12
                    pl-12
                    pr-4
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    outline-none
                    transition-all
                    focus:border-blue-500
                    focus:ring-4
                    focus:ring-blue-100
                "
            />

        </div>
    );
};

export default SearchBar;