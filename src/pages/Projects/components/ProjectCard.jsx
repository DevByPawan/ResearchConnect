import {
    Users,
    CalendarDays,
    ArrowRight,
} from "lucide-react";

import ProgressBar from "./ProgressBar";
import TechBadge from "./TechBadge";

const ProjectCard = ({ project }) => {
    return (
        <div
            className="
                bg-white
                border
                border-slate-200
                rounded-3xl
                shadow-sm
                p-6
                hover:shadow-lg
                hover:-translate-y-1
                transition-all
                duration-300
            "
        >

            {/* Header */}

            <div className="flex items-start justify-between">

                <div>

                    <h2 className="text-2xl font-bold text-slate-900">
                        {project.title}
                    </h2>

                    <p className="text-slate-500 mt-2">
                        {project.description}
                    </p>

                </div>

                <span
                    className={`
                        px-3
                        py-1
                        rounded-full
                        text-sm
                        font-medium
                        ${project.status === "Completed"
                            ? "bg-green-100 text-green-700"
                            : project.status === "In Progress"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-yellow-100 text-yellow-700"
                        }
                    `}
                >
                    {project.status}
                </span>

            </div>

            {/* Tech Stack */}

            <div className="flex flex-wrap gap-2 mt-5">

                {project.technologies.map((tech) => (

                    <TechBadge
                        key={tech}
                        tech={tech}
                    />

                ))}

            </div>

            {/* Progress */}

            <ProgressBar progress={project.progress} />

            {/* Footer */}

            <div className="flex items-center justify-between mt-6">

                <div className="flex items-center gap-5 text-sm text-slate-500">

                    <div className="flex items-center gap-2">

                        <Users size={16} />

                        <span>
                            {project.team} Members
                        </span>

                    </div>

                    <div className="flex items-center gap-2">

                        <CalendarDays size={16} />

                        <span>
                            {project.updated}
                        </span>

                    </div>

                </div>

                <button
                    className="
                        flex
                        items-center
                        gap-2
                        text-blue-600
                        font-semibold
                        hover:text-blue-700
                    "
                >
                    View Details

                    <ArrowRight size={18} />

                </button>

            </div>

        </div>
    );
};

export default ProjectCard;