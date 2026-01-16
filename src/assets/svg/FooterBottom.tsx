import GlobeIcon from "./GlobeIcon";

const FooterBottom = () => {
  return (
    <div className="border-t border-[#3A3A3A] bg-[#242424]">
      <div
        className="
          mx-auto max-w-7xl px-6 py-4
          flex flex-col gap-3
          sm:flex-row sm:items-center sm:justify-between
          text-xs text-gray-400
        "
      >
        {/* LEFT */}
        <div className="flex items-center gap-3">
          <span>© 2025 Spectra Plast. All rights reserved.</span>
           <div className="hidden sm:flex items-center gap-1
              rounded-md border border-gray-500
              px-2 py-0.5 text-gray-300">
                <GlobeIcon  stroke={"#FFF"}/>
             <button>EN</button>
           </div>
          {/* Language Selector */}
         
        </div>

        {/* MOBILE Language */}
        <div className="flex sm:hidden">
          <button
            className="
              flex items-center gap-1
              rounded-md border border-gray-500
              px-2 py-0.5 text-gray-300
            "
          >
            🌐 EN
          </button>
        </div>

        {/* RIGHT */}
        <div className="flex gap-2 sm:gap-4">
          <span>© 2025 by Business Name. All Rights Reserved.</span>
          <a href="#" className="hover:text-white transition">
            Privacy Policy
          </a>
          <span>|</span>
          <a href="#" className="hover:text-white transition">
            Terms of Use
          </a>
        </div>
      </div>
    </div>
  );
};

export default FooterBottom;
