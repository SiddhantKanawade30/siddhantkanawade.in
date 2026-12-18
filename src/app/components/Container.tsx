import { cn } from "@/lib/utils";

export const Container = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-10", className)}>
      {children}
    </div>
  );
};
