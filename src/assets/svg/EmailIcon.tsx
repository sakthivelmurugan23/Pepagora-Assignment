import type { SVGProps } from "react";

interface EmailIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

const EmailIcon = ({
  size = 28,
  stroke = "white",
  ...props
}: EmailIconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M3.5 9.33337L12.705 15.47C13.0884 15.7259 13.5391 15.8624 14 15.8624C14.4609 15.8624 14.9116 15.7259 15.295 15.47L24.5 9.33337M5.83333 22.1667H22.1667C22.7855 22.1667 23.379 21.9209 23.8166 21.4833C24.2542 21.0457 24.5 20.4522 24.5 19.8334V8.16671C24.5 7.54787 24.2542 6.95438 23.8166 6.51679C23.379 6.07921 22.7855 5.83337 22.1667 5.83337H5.83333C5.21449 5.83337 4.621 6.07921 4.18342 6.51679C3.74583 6.95438 3.5 7.54787 3.5 8.16671V19.8334C3.5 20.4522 3.74583 21.0457 4.18342 21.4833C4.621 21.9209 5.21449 22.1667 5.83333 22.1667Z"
        stroke={stroke}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default EmailIcon;
