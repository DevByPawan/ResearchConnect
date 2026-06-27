import PublicationTable from "../components/PublicationTable";

const RecentPublicationsSection = () => {
    return (
        <div className="mt-10">

            <div className="flex items-center justify-between mb-5">

                <div>

                    <h2 className="text-2xl font-bold text-slate-900">
                        Recent Publications
                    </h2>

                    <p className="text-slate-500 mt-1">
                        Your latest research publications.
                    </p>

                </div>

                <button
                    className="
                    px-5
                    h-11
                    rounded-xl
                    border
                    border-slate-300
                    hover:bg-slate-50
                    transition
                "
                >
                    View All
                </button>

            </div>

            <PublicationTable />

        </div>
    );
};

export default RecentPublicationsSection;