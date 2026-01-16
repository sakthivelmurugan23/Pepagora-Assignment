import type { SVGProps } from "react";

interface LogoIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

const LogoIcon = ({
  size = 34,
  ...props
}: LogoIconProps) => {
  return (
    <svg
      width={size}
      height={(size * 35) / 34}
      viewBox="0 0 34 35"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect
        x="22.8705"
        y="1.94374"
        width="13"
        height="31"
        rx="6.5"
        transform="rotate(45 22.8705 1.94374)"
        fill="#858585"
      />
      <rect
        x="16.2768"
        y="7.08437"
        width="13"
        height="10.0188"
        rx="5.00941"
        transform="rotate(135 16.2768 7.08437)"
        fill="#858585"
      />
      <rect
        x="33.2768"
        y="25.0844"
        width="13"
        height="10.0188"
        rx="5.00941"
        transform="rotate(135 33.2768 25.0844)"
        fill="#D9D9D9"
      />
    </svg>
  );
};

export default LogoIcon;
