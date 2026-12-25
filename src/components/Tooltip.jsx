import { useId } from "react";

export const Tooltip = ({ label, text }) => {
  const id = useId();

  return (
    <span className="group sm:relative">
      <span
        tabIndex={0}
        aria-describedby={id}
        className="relative cursor-help hover:text-white focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary-400 transition-colors duration-300"
      >
        <span className="relative z-10">{label}</span>
        <span className="absolute -inset-2 bg-gradient-to-r from-primary-600/20 to-purple-600/20 rounded-lg opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300"></span>
      </span>

      {/* Bottom padding bridges the gap so the pointer can reach the bubble */}
      <span
        id={id}
        role="tooltip"
        className="absolute inset-x-0 bottom-full z-20 pb-4 invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-300 sm:right-auto sm:w-64"
      >
        <span className="block bg-gray-800 border border-gray-700 rounded-xl shadow-2xl p-4 text-left text-sm leading-relaxed text-gray-200">
          {text}
        </span>
        <span className="hidden sm:block absolute left-6 bottom-2.5 w-3 h-3 rotate-45 bg-gray-800 border-r border-b border-gray-700"></span>
      </span>
    </span>
  );
};
