interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <img
      src="/favicon.png"
      alt="TRACEVOID logo"
      className={`rounded-full object-cover ring-1 ring-purple-300/35 shadow-[0_0_16px_rgba(232,121,249,0.28)] ${className}`}
    />
  );
}
