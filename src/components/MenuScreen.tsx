import React from 'react';
import { motion } from 'motion/react';
import { BOY_SVG, GIRL_SVG } from '../lib/constants';
import { Gender, Language } from '../types';

interface MenuScreenProps {
  onPlay: () => void;
  onShowTarget: () => void;
  onShowProfile: () => void;
  onShowSettings: () => void;
  selectedGender: Gender;
  onSelectGender: (gender: Gender) => void;
  playSfx: (type: 'click' | 'tring') => void;
  boyName: string;
  girlName: string;
}

export const MenuScreen: React.FC<MenuScreenProps & { language: Language }> = ({ 
  onPlay, 
  onShowTarget, 
  onShowProfile, 
  onShowSettings,
  selectedGender, 
  onSelectGender,
  playSfx,
  language,
  boyName,
  girlName
}) => {
  const t = {
    id: {
      play: "MAIN!",
      target: "TUJUAN 🎯",
      profile: "PROFIL 👤",
      settings: "PENGATURAN ⚙️",
      title: "GEMPITA"
    },
    en: {
      play: "PLAY!",
      target: "GOAL 🎯",
      profile: "PROFILE 👤",
      settings: "SETTINGS ⚙️",
      title: "GEMPITA"
    }
  }[language];

  return (
    <div className="w-full h-full bg-gradient-to-b from-sky-400 to-sky-200 flex flex-col items-center justify-start pt-12 px-6 relative overflow-hidden">
      {/* Sun */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-4 right-4 w-16 h-16 bg-yellow-400 rounded-full shadow-[0_0_40px_#fbbf24] z-0"
      />
      
      {/* Clouds */}
      <motion.div 
        animate={{ x: [-20, 20, -20] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-12 left-8 w-20 h-8 bg-white/80 rounded-full blur-sm z-0"
      />
      <motion.div 
        animate={{ x: [20, -20, 20] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-24 right-12 w-24 h-10 bg-white/60 rounded-full blur-md z-0"
      />

      {/* Floor */}
      <div className="absolute bottom-0 left-0 w-full h-[120px] bg-gradient-to-b from-amber-500 to-amber-600 border-t-6 border-amber-700 z-1" />
      
      {/* Blackboard */}
      <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[92%] min-h-[220px] bg-emerald-900 border-[8px] border-amber-900 rounded-2xl shadow-[inset_0_0_50px_rgba(0,0,0,0.5),5px_10px_20px_rgba(0,0,0,0.2)] z-2" />
      
      <motion.div 
        animate={{ y: [0, -8, 0], rotate: [-1, 1, -1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="z-10 flex flex-col items-center w-full relative"
      >
        <h1 className="text-6xl font-black italic tracking-tighter relative mb-2 mt-2">
          <span className="absolute inset-0 text-amber-900" style={{ WebkitTextStroke: '8px #92400e' }}>{t.title}</span>
          <span className="relative bg-gradient-to-b from-amber-400 via-amber-500 to-orange-600 bg-clip-text text-transparent">{t.title}</span>
        </h1>
        
        <div className="flex flex-col gap-3 w-full max-w-[260px] mt-8">
          <button 
            onClick={onPlay}
            className="bg-emerald-500 text-white px-6 py-3 rounded-2xl text-2xl font-black shadow-[0_6px_0_#064e3b] border-2 border-white flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <span>{t.play}</span>
            <span>🏃‍♂️</span>
          </button>
          
          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={onShowTarget}
              className="bg-sky-500 text-white px-3 py-2 rounded-xl text-[14px] font-black shadow-[0_4px_0_#0369a1] border-2 border-white active:scale-95 transition-transform"
            >
              {t.target}
            </button>
            <button 
              onClick={onShowProfile}
              className="bg-pink-500 text-white px-3 py-2 rounded-xl text-[14px] font-black shadow-[0_4px_0_#9d174d] border-2 border-white active:scale-95 transition-transform"
            >
              {t.profile}
            </button>
          </div>

          <button 
            onClick={onShowSettings}
            className="bg-slate-700 text-white px-3 py-2 rounded-xl text-[14px] font-black shadow-[0_4px_0_#334155] border-2 border-white active:scale-95 transition-transform w-full flex items-center justify-center gap-2"
          >
            <span>{t.settings}</span>
          </button>
        </div>
      </motion.div>
      
      {/* Characters */}
      <div className="absolute bottom-4 left-0 w-full h-0 z-20">
        <motion.div 
          onClick={() => onSelectGender('boy')}
          whileHover={{ scale: 1.05, y: -5 }}
          whileTap={{ scale: 0.95 }}
          animate={{ 
            y: selectedGender === 'boy' ? [0, -15, 0] : [0, -5, 0],
            rotate: selectedGender === 'boy' ? [-2, 2, -2] : [0, 0, 0]
          }}
          transition={{ 
            duration: selectedGender === 'boy' ? 2 : 4, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className={`absolute bottom-0 left-4 flex flex-col items-center cursor-pointer p-2 rounded-2xl transition-all border-4 ${selectedGender === 'boy' ? 'border-blue-500 bg-blue-500/10 shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'border-transparent'}`}
        >
          <div className="w-24 h-[130px] drop-shadow-2xl">
            {BOY_SVG}
          </div>
          <div className="bg-white text-slate-800 font-black px-3 py-1 rounded-full border-2 border-slate-800 text-[14px] mt-1 z-30 shadow-md uppercase">{boyName}</div>
        </motion.div>
        
        <motion.div 
          onClick={() => onSelectGender('girl')}
          whileHover={{ scale: 1.05, y: -5 }}
          whileTap={{ scale: 0.95 }}
          animate={{ 
            y: selectedGender === 'girl' ? [0, -15, 0] : [0, -5, 0],
            rotate: selectedGender === 'girl' ? [2, -2, 2] : [0, 0, 0]
          }}
          transition={{ 
            duration: selectedGender === 'girl' ? 2.2 : 4.5, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className={`absolute bottom-0 right-4 flex flex-col items-center cursor-pointer p-2 rounded-2xl transition-all border-4 ${selectedGender === 'girl' ? 'border-pink-500 bg-pink-500/10 shadow-[0_0_20px_rgba(236,72,153,0.3)]' : 'border-transparent'}`}
        >
          <div className="w-24 h-[130px] drop-shadow-2xl">
            {GIRL_SVG}
          </div>
          <div className="bg-white text-slate-800 font-black px-3 py-1 rounded-full border-2 border-slate-800 text-[14px] mt-1 z-30 shadow-md uppercase">{girlName}</div>
        </motion.div>
      </div>
    </div>
  );
};
