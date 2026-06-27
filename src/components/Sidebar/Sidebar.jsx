import SidebarLogo from "./SidebarLogo";
import SidebarMenu from "./SidebarMenu";

const Sidebar = () => {
    return (
        <aside className="w-72 h-screen bg-white border-r border-slate-200 flex flex-col px-5 py-6">

            <SidebarLogo />

            <div className="mt-8 flex-1 overflow-y-auto">
                <SidebarMenu />
            </div>

            <button className="mt-4 w-full h-12 border border-blue-600 rounded-2xl text-blue-600 font-semibold hover:bg-blue-50 transition-all duration-200">
                + Upload Publication
            </button>

        </aside>
    );
};

export default Sidebar;