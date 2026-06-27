import { Search } from "lucide-react";

const SearchBar = () => {
    return (
        <div className="w-full max-w-2xl relative">

            <input
                type="text"
                placeholder="Search researchers, publications, keywords..."
                className="
w-full
h-12
rounded-full
bg-slate-50
border
border-slate-200
pl-12
pr-6
text-[15px]
text-slate-700
placeholder:text-slate-400
outline-none
transition-all
duration-200
focus:border-blue-500
focus:bg-white
focus:ring-4
focus:ring-blue-100
shadow-sm
"
            />

            <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

        </div>
    );
};

export default SearchBar;