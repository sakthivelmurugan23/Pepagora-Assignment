import Button from "./Button";
import Input from "./CustomInput";
import TextArea from "./TextArea";

const ContactForm = () => {
  return (
    <form className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input placeholder="Your name*" required />
        <Input placeholder="Email*" type="email" required />
        <Input placeholder="Phone" />
        <Input placeholder="Company" />
      </div>

      <Input placeholder="Location" />
      <TextArea placeholder="Description" />
   <div className="flex  justify-between text-left">
    <p className="text-xs text-gray-500 self-start">
        By clicking on "Submit" button you accept the Privacy Policy and
        Processing of personal data
      </p>

      <div className="flex justify-end">
        <Button className="
      w-full 
      text-sm 
      px-2 py-2 sm:px-6 sm:py-3 bg-[#000] text-white rounded-lg flex-row"
    label="Submit→" variant="blacked"  type="submit">Submit </Button>
      </div>

   </div>
      
    </form>
  );
};

export default ContactForm;
