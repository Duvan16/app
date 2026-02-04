interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

const sizeStyles = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-[1440px]",
};

export function Container({
  children,
  className = "",
  size = "xl",
}: ContainerProps) {
  return (
    <div
      className={`
        mx-auto w-full px-6 sm:px-8 lg:px-12
        ${sizeStyles[size]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
