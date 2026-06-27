import {
    Mail,
    Globe,
    Link,
    ExternalLink,
} from "lucide-react";

import { profileData } from "../data/profileData";

const ContactCard = () => {
    return (
        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm p-7">

            <h2 className="text-2xl font-bold text-slate-900">
                Contact
            </h2>

            <div className="mt-6 space-y-5">

                <div className="flex items-center gap-4">
                    <Mail className="text-blue-600" size={20} />
                    <span className="text-slate-700">
                        {profileData.email}
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    <Globe className="text-blue-600" size={20} />
                    <span className="text-slate-700">
                        {profileData.website}
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    <Link className="text-blue-600" size={20} />
                    <span className="text-slate-700">
                        {profileData.github}
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    <ExternalLink className="text-blue-600" size={20} />
                    <span className="text-slate-700">
                        {profileData.linkedin}
                    </span>
                </div>

            </div>

        </div>
    );
};

export default ContactCard;