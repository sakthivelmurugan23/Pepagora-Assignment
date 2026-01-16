import DownArrow from "../../assets/svg/DownArrow";

const links = ["Home", "About us", "Products", "Contact"];

const NavLinks = () => {
  return (
    <nav className="flex gap-8 text-sm font-medium text-gray-700 items-center">
      {links.map((link) => {
        const showArrow = link === "About us" || link === "Products";

        return (
          <div
            key={link}
            className="flex items-center gap-1"
          >
            <a
              href="#"
              className="hover:text-black transition"
            >
              {link}
            </a>

            {showArrow && <DownArrow />}
          </div>
        );
      })}
    </nav>
  );
};

export default NavLinks;
