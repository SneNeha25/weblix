import { cn } from "@/lib/utils";

export default function GlowBackground({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0 -z-10 overflow-hidden", className)}>
      <div className="blob w-[420px] h-[420px] bg-primary top-[-120px] left-[-100px] animate-float-slow" />
      <div className="blob w-[380px] h-[380px] bg-secondary top-[30%] right-[-140px] animate-float" />
      <div className="blob w-[320px] h-[320px] bg-accent bottom-[-100px] left-[20%] animate-float-slow" />
    </div>
  );
}
