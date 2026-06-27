import SearchBar from "./SearchBar";
import NavbarActions from "./NavbarActions";

const Navbar = () => {
    return (
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
            <SearchBar />

            <NavbarActions />
        </header>
    );
};

export default Navbar;