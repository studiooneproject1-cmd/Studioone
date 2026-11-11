import React, { ReactNode, MouseEventHandler } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons';

interface ArrowButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

const ArrowButton: React.FC<ArrowButtonProps> = ({ children, className = "", onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-3 group py-2 cursor-pointer transition-all duration-300 ${className}`}
    >
      <span className="transition-colors duration-300 group-hover:text-[#e1b261] text-base sm:text-lg md:text-xl font-medium tracking-wide">
        {children}
      </span>

      <span className="border border-[#e1b261] w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#e1b261] group-hover:shadow-[0_0_15px_rgba(225,178,97,0.4)]">
        <span className="flex items-center justify-center transition-transform duration-300 ltr:rotate-45 rtl:-rotate-45 group-hover:scale-110">
          <FontAwesomeIcon
            icon={faArrowUp}
            className="text-white w-5 h-5 md:w-6 md:h-6 no-flip"
          />
        </span>
      </span>
    </button>
  );
};

export default ArrowButton;
