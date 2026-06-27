import { publications } from "../data/publicationData";

const PublicationTable = () => {
    return (
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">

            <table className="w-full">

                <thead className="bg-slate-50 border-b border-slate-200">

                    <tr>
                        <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                            Title
                        </th>

                        <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                            Journal
                        </th>

                        <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                            Citations
                        </th>

                        <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                            Status
                        </th>
                    </tr>

                </thead>

                <tbody>

                    {publications.map((publication) => (

                        <tr
                            key={publication.id}
                            className="border-b border-slate-100 hover:bg-slate-50 transition"
                        >

                            <td className="px-6 py-5 font-medium text-slate-800">
                                {publication.title}
                            </td>

                            <td className="px-6 py-5 text-slate-600">
                                {publication.journal}
                            </td>

                            <td className="px-6 py-5 font-semibold">
                                {publication.citations}
                            </td>

                            <td className="px-6 py-5">

                                <span
                                    className={`px-3 py-1 rounded-full text-xs font-semibold ${publication.status === "Published"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-yellow-100 text-yellow-700"
                                        }`}
                                >
                                    {publication.status}
                                </span>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
};

export default PublicationTable;