import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ComponentType<{ size?: number | string; className?: string }>;
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', icon: Icon, label, error, ...props }, ref) => {
    return (
      <div className="relative group w-full min-w-0 flex flex-col gap-1.5">
        {label && (
          <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 pl-1 select-none">
            {label}
          </label>
        )}
        <div className="relative w-full min-w-0">
          {Icon && (
            <div className="absolute inset-y-0 left-0 pl-3.5 sm:pl-4 flex items-center pointer-events-none z-10">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#ee72ae]/12 to-[#7379f0]/15 flex items-center justify-center text-[#7c3aed] group-focus-within:from-[#ee72ae]/25 group-focus-within:to-[#7379f0]/25 group-focus-within:text-[#be2a77] transition-all duration-200">
                <Icon size={17} />
              </div>
            </div>
          )}
          <input
            ref={ref}
            className={`w-full min-w-0 min-h-[52px] ${Icon ? 'pl-14 sm:pl-[60px]' : 'px-4 sm:px-5'} pr-4 py-3.5 rounded-2xl bg-slate-50/80 hover:bg-white focus:bg-white border-[1.5px] border-slate-200/90 hover:border-[#b866d6]/50 focus:border-[#7379f0] focus:ring-4 focus:ring-[#ee72ae]/15 shadow-[inset_0_2px_4px_rgba(15,23,42,0.03),0_2px_10px_rgba(115,121,240,0.08)] focus:shadow-[0_10px_24px_-6px_rgba(115,121,240,0.28)] text-slate-900 font-semibold outline-none transition-all duration-200 text-base leading-snug placeholder-slate-400 ${error ? 'border-red-400 focus:ring-red-500/20 focus:border-red-400' : ''} ${className}`}
            {...props}
          />
        </div>
        {error && (
          <span className="text-red-500 font-bold text-xs pl-2 select-none animate-pulse">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
