import MainLayout from "../../layouts/MainLayout";

import { projects } from "./data/projectData";

import ProjectStats from "./components/ProjectStats";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import ProjectCard from "./components/ProjectCard";

const Projects = () => {
    return (
        <MainLayout>

            <div className="max-w-7xl mx-auto px-10 py-8">

                {/* Header */}

                <div className="flex items-center justify-between">

                    <div>

                        <h1 className="text-4xl font-bold text-slate-900">
                            Projects
                        </h1>

                        <p className="mt-2 text-slate-500">
                            Manage your research projects.
                        </p>

                    </div>

                    <button
                        className="
                            h-12
                            px-5
                            rounded-xl
                            bg-blue-600
                            text-white
                            font-semibold
                            hover:bg-blue-700
                            transition
                        "
                    >
                        + New Project
                    </button>

                </div>

                {/* Stats */}

                <div className="mt-8">

                    <ProjectStats />

                </div>

                {/* Search + Filters */}

                <div className="mt-8 flex items-center justify-between gap-6">

                    <div className="flex-1">

                        <SearchBar />

                    </div>

                    <FilterBar />

                </div>

                {/* Project Cards */}

                <div className="grid grid-cols-2 gap-6 mt-8">

                    {projects.map((project) => (

                        <ProjectCard
                            key={project.id}
                            project={project}
                        />

                    ))}

                </div>

            </div>

        </MainLayout>
    );
};

export default Projects;