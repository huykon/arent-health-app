import React from "react";

export interface ButtonProps
  extends React.DetailedHTMLProps<
      React.ButtonHTMLAttributes<HTMLButtonElement>,
      HTMLButtonElement
    >,
    React.AriaAttributes {
  btnType?: "primary";
}

export function Button(props: ButtonProps) {
  const { children, btnType, className, ...rest } = props;
  const typeClass = btnType === "primary" ? "text-light bg-linear-to-t from-[#FFCC21] to-[#FF963C]" : "";
  return (
    <button
      className={`font-noto_sans text-[18px] leading-[26px] cursor-pointer ${typeClass} ${
        className ?? ""
      }`}
      {...rest}
    >
      {children}
    </button>
  );
};