"use client";

import Link from "next/link";
import React from "react";

interface iButton {
  href?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  children: string;
  className?: string;
  element?: string;
  loading?: boolean;
}

const MiniLoader = () => (
  <span
    className="
      w-4 h-4 border-2 border-white/30
      border-t-white rounded-full
      animate-spin
    "
  />
);


const Button = ({
  children,
  onClick = () => {},
  className = "",
  href,
  element,
  loading = false,
}: iButton) => {
  const baseStyles = `
    group relative inline-flex items-center justify-center
    px-8 py-3 font-semibold tracking-wide
    rounded-xl overflow-hidden
    transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]
    
    bg-(--color-secondary) text-white border border-slate-800
    shadow-[0_4px_10px_rgba(0,0,0,0.3)]
    text-lg max-sm:text-sm

    ${
      loading
        ? "cursor-not-allowed opacity-80"
        : "cursor-pointer hover:-translate-y-1 hover:border-slate-600 hover:shadow-[0_10px_25px_-5px_rgba(0,0,0,0.4),0_8px_10px_-6px_rgba(0,0,0,0.4)] active:scale-95"
    }

    ${className}
  `;

  const ButtonInner = () => (
    <>
      {/* Shimmer (disabled while loading) */}
      {!loading && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
        </div>
      )}

      {/* Content */}
      <span className="relative z-10 flex items-center gap-2">
        {loading && <MiniLoader />}
        <span className={loading ? "opacity-70" : ""}>{children}</span>
      </span>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={baseStyles}>
        <ButtonInner />
      </Link>
    );
  }

  if (element) {
    return (
      <a href={element}>
        <button className={baseStyles} disabled={loading}>
          <ButtonInner />
        </button>
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseStyles} disabled={loading}>
      <ButtonInner />
    </button>
  );
};

export default Button;
