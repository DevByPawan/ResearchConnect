import {
    FolderOpen,
    PlayCircle,
    CircleCheckBig,
    Users,
} from "lucide-react";

import { projectStats } from "../data/projectData";

const icons = {
    Projects: FolderOpen,
    Active: PlayCircle,
    Completed: CircleCheckBig,
    Collaborators: Users,
};

const ProjectStats = () => {
    return (
        <div className="grid grid-cols-4 gap-6">

            {projectStats.map((item) => {

                const Icon = icons[item.title];

                return (

                    <div
                        key={item.id}
                        className="
                            bg-white
                            border
                            border-slate-200
                            rounded-2xl
                            p-6
                            shadow-sm
                            hover:-translate-y-1
                            hover:shadow-lg
                            transition-all
                            duration-300
                        "
                    >

                        <div className="flex items-center justify-between">

                            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">

                                <Icon
                                    size={24}
                                    className="text-blue-600"
                                />

                            </div>

                            <span className="text-xs font-semibold text-green-600">
                                +5%
                            </span>

                        </div>

                        <h2 className="mt-5 text-4xl font-bold text-slate-900">
                            {item.value}
                        </h2>

                        <p className="mt-2 text-slate-500">
                            {item.title}
                        </p>

                    </div>

                );

            })}

        </div>
    );
};

export default ProjectStats;