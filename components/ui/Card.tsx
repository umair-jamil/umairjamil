import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "relative group bg-neutral-900/40 backdrop-blur-sm border border-neutral-800 rounded-none p-6 transition-all duration-500 hover:border-[#fb5513]/30 hover:shadow-[0_0_30px_rgba(212,232,74,0.08)] hover:bg-neutral-900/60",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}