import EmailIcon from "../../assets/svg/EmailIcon";
import FacebookIcon from "../../assets/svg/FacebookIcon";
import InstagramIcon from "../../assets/svg/InstagramIcon";
import LinkedinIcon from "../../assets/svg/LinkedinIcon";
import LocationIcon from "../../assets/svg/LocationIcon";
import LogoIcon from "../../assets/svg/LogoIcon";
import MessageIcon from "../../assets/svg/MessageIcon";
import PhoneIcon from "../../assets/svg/PhoneIcon";
import YoutubeIcon from "../../assets/svg/YoutubeIcon";
import Button from "../Button";

const CompanyInfo = () => {
  return (
    <div className="space-y-3">
      
      {/* Logo */}
      <div className="flex items-center gap-3 text-white font-semibold">
            <LogoIcon/>
        Company Logo
      </div>

      {/* Description */}
      <p className="text-sm text-white leading-relaxed max-w-md">
        Leading manufacturer and exporter of modular belts, slat and conveyor
        components. Serving industries worldwide with innovative material
        handling solutions.
      </p>

      {/* Address */}
     <div className="flex items-start gap-3 text-sm text-gray-300">
        <span className="mt-0.5">
          <LocationIcon/>
        </span>
        <p className="leading-relaxed">
          No. 1A, Buddha 4th Street, Ramakrishnapuram,
          <br />
          Ganapathy, Coimbatore - 641006, India
        </p>
      </div>

      {/* Phone */}
      <div className="flex items-center gap-3 text-sm">
        <span><PhoneIcon/></span>
        <span className="rounded-md bg-[#2F2F2F] px-3 py-1">
          +91 ***** ****0
        </span>
        <span className="rounded-md bg-[#3A3A3A] px-3 py-1 text-xs">
          🔒 View Number
        </span>
      </div>

            <div className="flex items-center gap-3 text-sm">
        <EmailIcon size={24} stroke="white" />
        <span>Email@company.com</span>
      </div>

      {/* Share */}
      <div className="flex items-center gap-4 text-sm text-gray-400">
        <span>Share</span>
        <div className="flex gap-3 items-center">
          <span><LinkedinIcon/></span>
          <span><InstagramIcon /></span>
          <span><FacebookIcon/></span>
          <span><YoutubeIcon/></span>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 pt-2 h-14">
        <Button icon={<MessageIcon stroke="white" strokeWidth={2}/>} label="Send Message"  variant="gray"/>
        <Button icon={<EmailIcon/>} label="Send Email"  variant="gray"/>
      </div>
    </div>
  );
};

export default CompanyInfo;
