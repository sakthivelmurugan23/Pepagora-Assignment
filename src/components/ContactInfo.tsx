import CallIcon from "../assets/svg/callIcon";
import MessageIcon from "../assets/svg/MessageIcon";
import Button from "./Button";

const ContactInfo = () => {
  return (
    <div className="space-y-6 text-left">
      {/* Title */}
      <div>
        <h3 className="text-xl font-semibold">Get in touch</h3>
        <p className="text-sm text-gray-600">
          Drop us a line sed id semper risus in hendrerit gravida rutrum.
        </p>
      </div>

      {/* Address */}
      <div>
        <h4 className="font-medium">Address</h4>
        <p className="text-sm text-gray-600 leading-relaxed">
          Company Name <br />
          2nd Floor, #13, old No.246, 13th Cross Rd, <br />
          Wilson Garden, Bengaluru, <br />
          Karnataka 560027, India
        </p>
      </div>

      {/* Phone */}
      <div className="flex flex-wrap gap-2">
        <h4 className="font-medium">Phone</h4>
        <p className="text-sm text-gray-600">+91 ***** ****0</p>
        <span className="rounded-md bg-[#F2F2F2] px-3 py-1 text-xs">
          🔒 View Number
        </span>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-3 justify-start">
        <Button icon={<CallIcon />} label="Call Us" variant="filled" />

        <Button
          icon={<MessageIcon stroke="#000" strokeWidth={2} />}
          label="Send Message"
          variant="filled"
        />

        <Button
          icon={<MessageIcon stroke="#000" strokeWidth={2} />}
          label="Send Email"
          variant="filled"
        />
      </div>
    </div>
  );
};

export default ContactInfo;
