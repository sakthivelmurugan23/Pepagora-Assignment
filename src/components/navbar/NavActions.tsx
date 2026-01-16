import DownArrow from "../../assets/svg/DownArrow";
import GlobeIcon from "../../assets/svg/GlobeIcon";
import SearchIcon from "../../assets/svg/SearchIcon";
import Button from "../Button";
import Input from "../CustomInput";

const NavActions = () => {
  return (
    <div className="flex items-center gap-2">
      {/* Search */}
      <div className="flex items-center gap-1 text-sm font-medium border-1 gap-2 p-2 rounded-md border-gray-200">
        <GlobeIcon />
       <button>
      EN 
      </button>
      <DownArrow/>
      </div>
      <div className=" flex items-center border-1 gap-2 pl-1 p-2 rounded-md border-gray-200">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2" />
        <Input
          placeholder="Search for products..."
          className=" w-56"
        />
      </div>

      {/* CTA */}
      <Button variant="blacked" label="Request Quote"  />
    </div>
  );
};

export default NavActions;
