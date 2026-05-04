import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
};

export function Container({ children, className, size = "default" }: Props) {
  const sizeClass =
    size === "narrow"
      ? "max-w-3xl"
      : size === "wide"
        ? "max-w-[88rem]"
        : "max-w-7xl";
  return (
    <div className={`mx-auto w-full ${sizeClass} px-5 md:px-8 ${className ?? ""}`}>
      {children}
    </div>
  );
}
