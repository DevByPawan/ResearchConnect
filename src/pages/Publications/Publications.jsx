import MainLayout from "../../layouts/MainLayout";

import PublicationStats from "./components/PublicationStats";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import UploadButton from "./components/UploadButton";
import PublicationTable from "./components/PublicationTable";

const Publications = () => {
    return (
        <MainLayout>

            <div className="max-w-7xl mx-auto px-10 py-8">

                {/* Header */}

                <div className="flex items-center justify-between">

                    <div>

                        <h1 className="text-4xl font-bold text-slate-900">
                            Publications
                        </h1>

                        <p className="mt-2 text-slate-500">
                            Manage your research papers and publications.
                        </p>

                    </div>

                    <UploadButton />

                </div>

                {/* Stats */}

                <div className="mt-8">

                    <PublicationStats />

                </div>

                {/* Search + Filters */}

                <div className="mt-8 flex items-center justify-between gap-6">

                    <div className="flex-1">

                        <SearchBar />

                    </div>

                    <FilterBar />

                </div>

                {/* Table */}

                <div className="mt-8">

                    <PublicationTable />

                </div>

            </div>

        </MainLayout>
    );
};

export default Publications;