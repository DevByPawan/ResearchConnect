import { Building2, MapPin, Pencil } from "lucide-react";
import { profileData } from "../data/profileData";

const ProfileHero = () => {
    return (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

            {/* Cover Banner */}
            <div className="h-48 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600"></div>

            {/* Content */}
            <div className="px-8 pb-8">

                <div className="flex justify-between items-end">

                    {/* Left */}

                    <div className="flex items-end gap-6">

                        <div className="-mt-16 w-32 h-32 rounded-full bg-white p-1 shadow-lg">

                            <div className="w-full h-full rounded-full bg-blue-600 flex items-center justify-center text-4xl font-bold text-white">

                                PA

                            </div>

                        </div>

                        <div className="pb-2">

                            <h1 className="text-3xl font-bold text-slate-900">
                                {profileData.name}
                            </h1>

                            <p className="mt-2 text-blue-600 font-semibold">
                                {profileData.designation}
                            </p>

                            <div className="flex items-center gap-5 mt-3 text-sm text-slate-500">

                                <div className="flex items-center gap-2">
                                    <Building2 size={16} />
                                    {profileData.organization}
                                </div>

                                <div className="flex items-center gap-2">
                                    <MapPin size={16} />
                                    {profileData.location}
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Right */}

                    <button className="flex items-center gap-2 h-11 px-5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">

                        <Pencil size={18} />

                        Edit Profile

                    </button>

                </div>

            </div>

        </div>
    );
};

export default ProfileHero;