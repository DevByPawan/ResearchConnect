import ProfileMenu from "./ProfileMenu";
import { Bell, Mail } from "lucide-react";

const NavbarActions = () => {
    return (
        <div className="flex items-center gap-6">

            <div className="p-2 rounded-full hover:bg-slate-100 cursor-pointer transition">
                <Bell size={22} className="text-slate-600" />
            </div>

            <div className="p-2 rounded-full hover:bg-slate-100 cursor-pointer transition">
                <Mail size={22} className="text-slate-600" />
            </div>

            <ProfileMenu />

        </div>
    );
};

export default NavbarActions;