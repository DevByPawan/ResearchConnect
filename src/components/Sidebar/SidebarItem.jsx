import { NavLink } from "react-router-dom";

const SidebarItem = ({ item }) => {
    const Icon = item.icon;

    return (
        <NavLink
            to={item.path}
            className={({ isActive }) =>
                `flex items-center gap-4 h-12 px-4 rounded-2xl font-medium text-[17px] transition-all duration-200 mb-2 ${isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-slate-700 hover:bg-slate-100"
                }`
            }
        >
            <Icon size={20} />

            <span className="font-medium">
                {item.title}
            </span>
        </NavLink>
    );
};

export default SidebarItem;