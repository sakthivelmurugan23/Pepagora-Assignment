import { useState } from "react";
import NavLinks from "./NavLinks";
import NavActions from "./NavActions";
import MobileMenu from "./MobileMenu";
import MenuIcon from "../../assets/svg/MenuIcon";
import LogoIcon from "../../assets/svg/LogoIcon";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full border-b bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2 font-semibold">
            <LogoIcon/>
            Company Logo
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            <NavLinks />
            <NavActions />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
};

export default Navbar;
