import React, { PropsWithChildren, HTMLAttributes } from "react";

interface CustomContainerProps extends HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
  margin?: boolean;
}

const CustomContainer = ({
  children,
  className = "",
  margin = true,
  ...props
}: CustomContainerProps) => {
  return (
    <div {...props} className={`${className}`}>
      <div className="max-w-[1440px] mx-auto">
        <div className={`${margin ? "mx-3 lg:mx-8 2xl:mx-2" : ""}`}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default CustomContainer;
