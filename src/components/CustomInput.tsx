import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const Input = ({ label, ...props }: InputProps) => {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-1 block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-black focus:outline-none"
        {...props}
      />
    </div>
  );
};

export default Input;
