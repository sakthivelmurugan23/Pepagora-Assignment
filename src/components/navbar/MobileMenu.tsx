import Button from "../Button";

interface Props {
  open: boolean;
  onClose: () => void;
}

const links = ["Home", "About us", "Products", "Contact"];
const MobileMenu = ({ open, onClose }: Props) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40">
      <div className="absolute right-0 h-full w-72 bg-white p-6">
        <button
          onClick={onClose}
          className="mb-6 text-lg text-black bg-gray-300 p-3 px-5 rounded-3xl "
        >
          Close X
        </button>
        <div className="items-end">
          <nav className="gap-10 mb-12 text-md font-medium text-gray-700 items-center">
            {links.map((link) => {
              return (
                <div>
                  <span>{link}</span>
                </div>
              );
            })}
          </nav>
        </div>
         <Button label="Request Quote" />
      </div>   
    </div>
  );
};

export default MobileMenu;
