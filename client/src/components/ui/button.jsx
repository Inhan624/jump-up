function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}) {
  const variantClass = variant === "outline" ? "border-border bg-background" : "bg-primary text-primary-foreground";
  const sizeClass = size === "sm" ? "h-7 px-2" : "h-8 px-2.5";
  return (
    <button
      className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent ${variantClass} ${sizeClass} ${className ?? ""}`}
      {...props}
    />
  );
}

export { Button };
