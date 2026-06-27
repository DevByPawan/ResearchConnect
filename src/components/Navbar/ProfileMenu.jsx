import { ChevronDown } from "lucide-react";

const ProfileMenu = () => {
    return (
        <div className="flex items-center gap-3 cursor-pointer">

            <img
                src="https://i.pravatar.cc/100"
                alt="Profile"
                className="
w-10
h-10
rounded-full
ring-2
ring-white
shadow-md
"
            />

            <div>

                <h3 className="text-sm font-semibold">
                    Pawan Agrahari
                </h3>

            </div>

            <ChevronDown size={18} />

        </div>
    );
};

export default ProfileMenu;