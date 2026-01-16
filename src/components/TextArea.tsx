import type { TextareaHTMLAttributes } from "react";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

const TextArea = ({ label, ...props }: TextAreaProps) => {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-1 block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <textarea
        className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-black focus:outline-none"
        rows={4}
        {...props}
      />
    </div>
  );
};

export default TextArea;
