import { profileData } from "../data/profileData";

const AboutCard = () => {
    return (
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-8">

            <h2 className="text-2xl font-bold text-slate-900">
                About Me
            </h2>

            <p className="mt-5 text-slate-600 leading-8">
                {profileData.bio}
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">

                <div>
                    <p className="text-sm text-slate-500">
                        Organization
                    </p>

                    <h3 className="mt-2 font-semibold text-slate-900">
                        {profileData.organization}
                    </h3>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Location
                    </p>

                    <h3 className="mt-2 font-semibold text-slate-900">
                        {profileData.location}
                    </h3>
                </div>

            </div>

        </div>
    );
};

export default AboutCard;