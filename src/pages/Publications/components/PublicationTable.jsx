import { publications } from "../data/publicationData";
import { Eye, Pencil, Trash2 } from "lucide-react";

const PublicationTable = () => {
    return (
        <div
            className="
        bg-white
        border
        border-slate-200
        rounded-3xl
        shadow-sm
        overflow-hidden
        hover:shadow-lg
        transition-all
        duration-300
    "
        >
            <div className="overflow-x-auto">
                <table className="w-full border-collapse">

                    <thead className="bg-slate-50 border-b border-slate-200">

                        <tr>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Title
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Journal
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Year
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Citations
                            </th>

                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Status
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {publications.map((publication) => (

                            <tr
                                key={publication.id}
                                className="
border-b
border-slate-100
hover:bg-blue-50/40
transition-colors
duration-200
"
                            >

                                <td className="px-6 py-5">

                                    <div className="font-semibold text-slate-900">
                                        {publication.title}
                                    </div>

                                    <div className="text-sm text-slate-500 mt-1">
                                        {publication.type}
                                    </div>

                                </td>

                                <td className="px-6 py-5 text-slate-600">
                                    {publication.journal}
                                </td>

                                <td className="px-6 py-5 text-slate-500">
                                    {publication.year}
                                </td>

                                <td className="px-6 py-5">

                                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold">
                                        {publication.citations}
                                    </span>

                                </td>

                                <td className="px-6 py-5">

                                    <span
                                        className={`
            inline-flex
            items-center
            px-3
            py-1
            rounded-full
            text-sm
            font-medium
            ${publication.status === "Published"
                                                ? "bg-green-100 text-green-700"
                                                : publication.status === "Under Review"
                                                    ? "bg-yellow-100 text-yellow-700"
                                                    : "bg-slate-100 text-slate-700"
                                            }
        `}
                                    >
                                        {publication.status}
                                    </span>

                                </td>

                                <td className="px-6 py-5">

                                    <div className="flex justify-center gap-2">

                                        <button
                                            aria-label="View publication"
                                            className="p-2 rounded-xl hover:bg-blue-100 transition-all duration-200 cursor-pointer"
                                        >
                                            <Eye size={18} className="text-blue-600" />
                                        </button>

                                        <button
                                            aria-label="Edit publication"
                                            className="p-2 rounded-xl hover:bg-amber-100 transition-all duration-200 cursor-pointer"
                                        >
                                            <Pencil size={18} className="text-amber-600" />
                                        </button>

                                        <button
                                            aria-label="Delete publication"
                                            className="p-2 rounded-xl hover:bg-red-100 transition-all duration-200 cursor-pointer"
                                        >
                                            <Trash2 size={18} className="text-red-600" />
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>
            </div>


        </div>
    );
};

export default PublicationTable;