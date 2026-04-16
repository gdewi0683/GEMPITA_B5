import React from 'react';
import { motion } from 'motion/react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex justify-center items-center w-full h-screen bg-slate-900 overflow-hidden font-['Fredoka']">
      <div 
        id="phone-frame"
        className="relative w-full h-full max-w-[430px] max-h-[932px] bg-white sm:border-[12px] border-slate-700 sm:rounded-[45px] overflow-hidden shadow-2xl flex-shrink-0"
      >
        {children}
      </div>
    </div>
  );
};
