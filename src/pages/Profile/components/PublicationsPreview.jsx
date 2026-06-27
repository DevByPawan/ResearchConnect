import { publications } from "../../Dashboard/data/publicationData";
import { FileText, ArrowRight } from "lucide-react";

const PublicationsPreview = () => {
    return (
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-8">

            <div className="flex items-center justify-between">

                <div>

                    <h2 className="text-2xl font-bold text-slate-900">
                        Recent Publications
                    </h2>

                    <p className="text-slate-500 mt-1">
                        Your latest research work
                    </p>

                </div>

                <button className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition">

                    View All

                    <ArrowRight size={18} />

                </button>

            </div>

            <div className="mt-8 space-y-6">

                {publications.slice(0, 3).map((publication) => (

                    <div
                        key={publication.id}
                        className="flex items-start gap-4 pb-5 border-b border-slate-100 last:border-none"
                    >

                        <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">

                            <FileText
                                size={22}
                                className="text-blue-600"
                            />

                        </div>

                        <div className="flex-1">

                            <h3 className="font-semibold text-slate-900">
                                {publication.title}
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                {publication.journal}
                                {" • "}
                                {publication.citations} Citations
                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default PublicationsPreview;