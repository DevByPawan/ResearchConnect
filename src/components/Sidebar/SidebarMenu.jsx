import SidebarItem from "./SidebarItem";
import { sidebarMenu } from "../../constants/sidebarMenu";

const SidebarMenu = () => {
    return (
        <div>
            {sidebarMenu.map((item) => (
                <SidebarItem
                    key={item.title}
                    item={item}
                />
            ))}
        </div>
    );
};

export default SidebarMenu;