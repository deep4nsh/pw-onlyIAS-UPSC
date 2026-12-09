import { Link } from 'react-router-dom';

export function BrandLogo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 group ${className}`}>
      <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-black shadow-[0_0_20px_rgba(90,75,218,0.28)] transition-transform duration-300 group-hover:scale-105">
        <span className="font-display text-sm font-bold tracking-tight text-white leading-none">
          PW
        </span>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-base font-bold tracking-tight text-white">
          ONLYIAS
        </span>
        <span className="font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#D2CCFF]">
          UPSC CSE
        </span>
      </div>
    </Link>
  );
}
