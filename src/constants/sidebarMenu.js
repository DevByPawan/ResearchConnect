import {
    LayoutDashboard,
    User,
    FileText,
    FolderKanban,
    Users,
    MessageSquare,
    Bell,
    Bookmark,
    UserPlus,
    UsersRound,
    Settings,
} from "lucide-react";

export const sidebarMenu = [
    { title: "Dashboard", icon: LayoutDashboard, path: "/" },
    { title: "Profile", icon: User, path: "/profile" },
    { title: "Publications", icon: FileText, path: "/publications" },
    { title: "Projects", icon: FolderKanban, path: "/projects" },
    { title: "Collaborations", icon: Users, path: "/collaborations" },
    { title: "Messages", icon: MessageSquare, path: "/messages" },
    { title: "Notifications", icon: Bell, path: "/notifications" },
    { title: "Bookmarks", icon: Bookmark, path: "/bookmarks" },
    { title: "Following", icon: UserPlus, path: "/following" },
    { title: "Followers", icon: UsersRound, path: "/followers" },
    { title: "Settings", icon: Settings, path: "/settings" },
];