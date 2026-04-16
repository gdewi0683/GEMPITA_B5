import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';
import { BOY_SVG, GIRL_SVG } from '../lib/constants';

interface ModalProps {
  isOpen: boolean;
  onClose?: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/85 backdrop-blur-sm z-[100] flex justify-center items-center"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={e => e.stopPropagation()}
        >
          {children}
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export const PlayOptionsModal: React.FC<{ 
  isOpen: boolean; 
  isQuizLocked: boolean;
  onMateri: () => void; 
  onQuiz: () => void; 
  onLockedQuiz?: () => void;
  onFunGame: () => void; 
  onFarmGame: () => void; 
  onHome: () => void;
  language: Language;
}> = ({ isOpen, isQuizLocked, onMateri, onQuiz, onLockedQuiz, onFunGame, onFarmGame, onHome, language }) => {
  const t = {
    id: {
      materi: "MATERI",
      materiSub: "Konsep Dasar",
      quiz: "KUIZ",
      quizSub: "Uji Pintar",
      quizLocked: "Kunci!",
      funGame: "GAME SERU!",
      funGameSub: "Angka & Makanan",
      farm: "PETERNAKAN",
      farmSub: "Hewan Lucu",
      home: "KEMBALI KE MENU"
    },
    en: {
      materi: "LESSON",
      materiSub: "Basic Concept",
      quiz: "QUIZ",
      quizSub: "Smart Test",
      quizLocked: "Locked!",
      funGame: "FUN GAME!",
      funGameSub: "Numbers & Food",
      farm: "FARM GAME",
      farmSub: "Cute Animals",
      home: "BACK TO MENU"
    }
  }[language];

  return (
    <Modal isOpen={isOpen}>
      <div className="flex flex-col items-center gap-2 w-full max-w-[300px]">
        <div className="grid grid-cols-2 gap-2 w-full">
          <div 
            onClick={onMateri}
            className="bg-white p-3 rounded-[25px] border-4 border-amber-400 text-center cursor-pointer hover:scale-105 active:scale-95 transition-all shadow-lg flex flex-col items-center justify-center"
          >
            <div className="text-3xl mb-1">📖</div>
            <h3 className="text-base font-black text-amber-600">{t.materi}</h3>
            <p className="text-slate-400 font-bold text-[10px]">{t.materiSub}</p>
          </div>
          <div 
            onClick={() => isQuizLocked ? onLockedQuiz?.() : onQuiz()}
            className={`bg-white p-3 rounded-[25px] border-4 w-full text-center transition-all shadow-lg relative overflow-hidden flex flex-col items-center justify-center ${
              isQuizLocked 
                ? 'border-slate-300 opacity-60 grayscale cursor-not-allowed' 
                : 'border-emerald-400 cursor-pointer hover:scale-105 active:scale-95'
            }`}
          >
            <div className="text-3xl mb-1">{isQuizLocked ? '🔒' : '🎮'}</div>
            <h3 className={`text-base font-black ${isQuizLocked ? 'text-slate-400' : 'text-emerald-600'}`}>{t.quiz}</h3>
            <p className="text-slate-400 font-bold text-[10px]">
              {isQuizLocked ? t.quizLocked : t.quizSub}
            </p>
          </div>
        </div>

        <div 
          onClick={onFunGame}
          className="bg-white p-3 rounded-[25px] border-4 border-pink-400 w-full text-center cursor-pointer hover:scale-105 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-3"
        >
          <div className="text-2xl">🍎🍦</div>
          <div className="text-left">
            <h3 className="text-base font-black text-pink-600 leading-tight">{t.funGame}</h3>
            <p className="text-slate-400 font-bold text-[10px]">{t.funGameSub}</p>
          </div>
        </div>

        <div 
          onClick={onFarmGame}
          className="bg-white p-3 rounded-[25px] border-4 border-lime-400 w-full text-center cursor-pointer hover:scale-105 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-3"
        >
          <div className="text-2xl">🚜🐮</div>
          <div className="text-left">
            <h3 className="text-base font-black text-lime-600 leading-tight">{t.farm}</h3>
            <p className="text-slate-400 font-bold text-[10px]">{t.farmSub}</p>
          </div>
        </div>

        <button 
          onClick={onHome}
          className="bg-blue-600 text-white w-full py-2.5 rounded-2xl font-black text-base shadow-[0_4px_0_#1e3a8a] border-2 border-white flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <span className="text-lg">🏠</span>
          <span>{t.home}</span>
        </button>
      </div>
    </Modal>
  );
};

export const LevelSelectModal: React.FC<{ 
  isOpen: boolean; 
  unlockedLevel: number;
  onSelect: (lvl: number) => void; 
  onBack: () => void;
  language: Language;
}> = ({ isOpen, unlockedLevel, onSelect, onBack, language }) => {
  const t = {
    id: {
      title: "Pilih Level! 🎈",
      easy: "Mudah",
      medium: "Sedang",
      hard: "Sulit",
      max: "Max",
      level: "Level",
      back: "KEMBALI"
    },
    en: {
      title: "Select Level! 🎈",
      easy: "Easy",
      medium: "Medium",
      hard: "Hard",
      max: "Max",
      level: "Level",
      back: "BACK"
    }
  }[language];

  return (
    <Modal isOpen={isOpen}>
      <div className="bg-gradient-to-br from-emerald-50 to-sky-50 p-6 rounded-[40px] border-6 border-white shadow-2xl flex flex-col items-center w-[320px] relative overflow-hidden">
        <h2 className="text-3xl font-black text-emerald-600 mb-4 uppercase relative z-10 drop-shadow-sm text-center">
          {t.title}
        </h2>
        
        <div className="grid grid-cols-1 gap-3 mb-6 w-full relative z-10">
          {[
            { lvl: 1, icon: '🐣', color: 'yellow', label: t.easy },
            { lvl: 2, icon: '🐰', color: 'emerald', label: t.medium },
            { lvl: 3, icon: '🐯', color: 'sky', label: t.hard },
            { lvl: 4, icon: '🐉', color: 'purple', label: t.max }
          ].map(item => {
            const isLocked = item.lvl > unlockedLevel;
            return (
              <div 
                key={item.lvl}
                onClick={() => !isLocked && onSelect(item.lvl)}
                className={`w-full h-[60px] bg-white rounded-2xl border-4 flex items-center justify-start px-4 gap-3 cursor-pointer transition-all relative overflow-hidden ${
                  isLocked ? 'opacity-60 grayscale cursor-not-allowed border-slate-300' : 
                  'hover:scale-105 active:scale-95'
                } ${
                  !isLocked && (
                    item.color === 'yellow' ? 'border-yellow-400 shadow-[0_4px_0_#ca8a04]' :
                    item.color === 'emerald' ? 'border-emerald-400 shadow-[0_4px_0_#059669]' :
                    item.color === 'sky' ? 'border-sky-400 shadow-[0_4px_0_#0284c7]' :
                    'border-purple-400 shadow-[0_4px_0_#7c3aed]'
                  )
                }`}
              >
                <span className="text-2xl">{isLocked ? '🔒' : item.icon}</span>
                <div className="flex flex-col items-start leading-tight">
                  <span className={`text-sm font-black uppercase ${
                    isLocked ? 'text-slate-400' :
                    item.color === 'yellow' ? 'text-yellow-600' :
                    item.color === 'emerald' ? 'text-emerald-600' :
                    item.color === 'sky' ? 'text-sky-600' :
                    'text-purple-600'
                  }`}>{item.label}</span>
                  <span className="text-[10px] font-bold text-slate-400">{t.level} {item.lvl}</span>
                </div>
              </div>
            );
          })}
        </div>
        
        <button 
          onClick={onBack} 
          className="bg-slate-700 text-white w-full py-3 rounded-xl font-bold active:scale-95 transition-transform relative z-10 shadow-lg"
        >
          {t.back}
        </button>
      </div>
    </Modal>
  );
};

export const ProfileModal: React.FC<{ isOpen: boolean; onClose: () => void; language: Language }> = ({ isOpen, onClose, language }) => {
  const t = {
    id: {
      title: "PROFIL PENGEMBANG",
      close: "Tutup"
    },
    en: {
      title: "DEVELOPER PROFILE",
      close: "Close"
    }
  }[language];

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="bg-white p-4 rounded-3xl w-[300px] border-4 border-pink-400 text-center">
        <h2 className="text-xl font-black text-pink-600 mb-3 uppercase">{t.title}</h2>
        <div className="mb-3 overflow-hidden border-2 border-pink-100 rounded-xl bg-pink-50 flex items-center justify-center p-2 h-[160px]">
          <img 
            src="https://lh3.googleusercontent.com/d/1TcaJBT7euoB3UGxRwdSFZ7MEDVjmCk-t" 
            alt="Profil" 
            className="w-full h-full object-contain rounded-lg"
            referrerPolicy="no-referrer"
          />
        </div>
        <button onClick={onClose} className="bg-slate-800 text-white w-full py-2.5 rounded-xl font-bold active:scale-95 transition-transform uppercase text-base">{t.close}</button>
      </div>
    </Modal>
  );
};

export const InfoModal: React.FC<{ isOpen: boolean; title: string; content: string; onClose: () => void; color: string; language: Language }> = ({ isOpen, title, content, onClose, color, language }) => {
  const t = {
    id: { close: "Mengerti!" },
    en: { close: "Got it!" }
  }[language];

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={`bg-white p-4 rounded-3xl w-[300px] border-4 ${color} text-center`}>
        <h2 className={`text-xl font-black mb-3 uppercase ${color.replace('border-', 'text-')}`}>{title}</h2>
        <p className="font-bold text-slate-600 text-base">{content}</p>
        <button onClick={onClose} className="mt-4 bg-emerald-500 text-white w-full py-2.5 rounded-xl font-black active:scale-95 transition-transform uppercase text-base">{t.close}</button>
      </div>
    </Modal>
  );
};

export const RewardModal: React.FC<{ isOpen: boolean; reward: string; language: Language }> = ({ isOpen, reward, language }) => {
  const t = {
    id: {
      title: "JAWABAN BENAR! 🎉",
      subtitle: "Kamu mendapat Hadiah!"
    },
    en: {
      title: "CORRECT ANSWER! 🎉",
      subtitle: "You got a Reward!"
    }
  }[language];

  return (
    <Modal isOpen={isOpen}>
      <div className="bg-white p-8 rounded-[40px] border-8 border-pink-200 text-center flex flex-col items-center">
        <h2 className="text-3xl font-black text-pink-600 mb-2">{t.title}</h2>
        <div className="text-8xl mb-4">{reward}</div>
        <p className="text-2xl font-bold text-slate-700 uppercase mb-2">{t.subtitle}</p>
      </div>
    </Modal>
  );
};

export const WrongModal: React.FC<{ isOpen: boolean; language: Language }> = ({ isOpen, language }) => {
  const t = {
    id: {
      title: "ZONK! 🙊",
      subtitle: "Jawaban Kurang Tepat!"
    },
    en: {
      title: "WRONG! 🙊",
      subtitle: "Incorrect Answer!"
    }
  }[language];

  return (
    <Modal isOpen={isOpen}>
      <div className="bg-white p-8 rounded-[40px] border-8 border-slate-200 text-center flex flex-col items-center">
        <h2 className="text-3xl font-black text-slate-600 mb-2">{t.title}</h2>
        <div className="text-8xl mb-4">😢</div>
        <p className="text-2xl font-bold text-slate-700 uppercase mb-2">{t.subtitle}</p>
      </div>
    </Modal>
  );
};

export const SettingsModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  volume: number;
  onVolumeChange: (v: number) => void;
  isSoundEnabled: boolean;
  onToggleSound: () => void;
  boyName: string;
  onBoyNameChange: (name: string) => void;
  girlName: string;
  onGirlNameChange: (name: string) => void;
  language: Language;
  onLanguageChange: (l: Language) => void;
}> = ({ isOpen, onClose, volume, onVolumeChange, isSoundEnabled, onToggleSound, boyName, onBoyNameChange, girlName, onGirlNameChange, language, onLanguageChange }) => {
  const t = {
    id: {
      title: "PENGATURAN ⚙️",
      charName: "Nama Karakter",
      sound: "Suara & Musik",
      soundOn: "SUARA NYALA",
      soundOff: "SUARA MATI",
      volume: "Volume",
      lang: "Bahasa / Language",
      close: "TUTUP"
    },
    en: {
      title: "SETTINGS ⚙️",
      charName: "Character Name",
      sound: "Sound & Music",
      soundOn: "SOUND ON",
      soundOff: "SOUND OFF",
      volume: "Volume",
      lang: "Language / Bahasa",
      close: "CLOSE"
    }
  }[language];

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="bg-white p-5 rounded-[40px] border-6 border-slate-700 w-[340px] max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col items-center gap-4 scrollbar-hide">
        <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight shrink-0">{t.title}</h2>
        
        {/* Character Names */}
        <div className="w-full flex flex-col gap-2 shrink-0">
          <label className="text-[11px] font-black text-slate-500 uppercase">{t.charName}</label>
          
          <div className="flex items-center gap-3 bg-blue-50 p-2 rounded-2xl border-2 border-blue-100">
            <div className="w-8 h-8 shrink-0">
              {BOY_SVG}
            </div>
            <input 
              type="text"
              value={boyName}
              onChange={(e) => onBoyNameChange(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none font-black text-slate-700 text-sm uppercase"
            />
          </div>

          <div className="flex items-center gap-3 bg-pink-50 p-2 rounded-2xl border-2 border-pink-100">
            <div className="w-8 h-8 shrink-0">
              {GIRL_SVG}
            </div>
            <input 
              type="text"
              value={girlName}
              onChange={(e) => onGirlNameChange(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none font-black text-slate-700 text-sm uppercase"
            />
          </div>
        </div>

        {/* Language Selection */}
        <div className="w-full flex flex-col gap-2 shrink-0">
          <label className="text-[11px] font-black text-slate-500 uppercase">{t.lang}</label>
          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={() => onLanguageChange('id')}
              className={`py-2 rounded-xl font-black text-xs border-4 transition-all ${
                language === 'id' 
                  ? 'bg-sky-500 text-white border-sky-600 shadow-[0_4px_0_#0369a1]' 
                  : 'bg-white text-slate-400 border-slate-100'
              }`}
            >
              INDONESIA
            </button>
            <button 
              onClick={() => onLanguageChange('en')}
              className={`py-2 rounded-xl font-black text-xs border-4 transition-all ${
                language === 'en' 
                  ? 'bg-sky-500 text-white border-sky-600 shadow-[0_4px_0_#0369a1]' 
                  : 'bg-white text-slate-400 border-slate-100'
              }`}
            >
              ENGLISH
            </button>
          </div>
        </div>

        {/* Sound Toggle */}
        <div className="w-full flex flex-col gap-2 shrink-0">
          <label className="text-[11px] font-black text-slate-500 uppercase">{t.sound}</label>
          <button 
            onClick={onToggleSound}
            className={`w-full py-2.5 rounded-2xl font-black text-sm flex items-center justify-center gap-3 border-4 transition-all ${
              isSoundEnabled 
                ? 'bg-emerald-500 text-white border-emerald-600 shadow-[0_4px_0_#065f46]' 
                : 'bg-slate-200 text-slate-500 border-slate-300 shadow-[0_4px_0_#94a3b8]'
            }`}
          >
            <span className="text-xl">{isSoundEnabled ? '🔊' : '🔇'}</span>
            <span>{isSoundEnabled ? t.soundOn : t.soundOff}</span>
          </button>
        </div>

        {/* Volume Slider */}
        <div className="w-full flex flex-col gap-2 shrink-0">
          <div className="flex justify-between items-center">
            <label className="text-[11px] font-black text-slate-500 uppercase">{t.volume}</label>
            <span className="text-[10px] font-black text-slate-800 bg-slate-100 px-2 py-0.5 rounded-full">{Math.round(volume * 100)}%</span>
          </div>
          <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-2xl border-2 border-slate-100">
            <span className="text-base">🔈</span>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.1" 
              value={volume}
              disabled={!isSoundEnabled}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              className={`flex-1 h-1.5 rounded-lg appearance-none cursor-pointer accent-emerald-500 ${!isSoundEnabled ? 'opacity-30' : ''}`}
            />
            <span className="text-base">🔊</span>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="w-full bg-slate-800 text-white py-3 rounded-2xl font-black text-base shadow-[0_4px_0_#000] active:translate-y-1 transition-all border-2 border-white uppercase mt-1 shrink-0"
        >
          {t.close}
        </button>
      </div>
    </Modal>
  );
};

export const WinModal: React.FC<{ 
  isOpen: boolean; 
  score: number; 
  level: number; 
  nextLevelUnlocked: boolean;
  onRestart: () => void; 
  onLevelSelect: () => void;
  onNextLevel?: () => void;
  language: Language;
}> = ({ isOpen, score, level, nextLevelUnlocked, onRestart, onLevelSelect, onNextLevel, language }) => {
  const isPerfect = score === 50;
  const t = {
    id: {
      perfect: "LUAR BIASA! ✨",
      great: "KAMU HEBAT!",
      level: "Level",
      score: "Skor",
      points: "Poin",
      unlocked: (l: number) => `🎉 LEVEL ${l} TERBUKA! 🎉`,
      next: "Level Selanjutnya 🚀",
      retry: "Ulangi",
      change: "Ganti Level",
      easy: "Mudah",
      medium: "Sedang",
      hard: "Sulit",
      max: "Max"
    },
    en: {
      perfect: "AMAZING! ✨",
      great: "YOU ARE GREAT!",
      level: "Level",
      score: "Score",
      points: "Points",
      unlocked: (l: number) => `🎉 LEVEL ${l} UNLOCKED! 🎉`,
      next: "Next Level 🚀",
      retry: "Retry",
      change: "Change Level",
      easy: "Easy",
      medium: "Medium",
      hard: "Hard",
      max: "Max"
    }
  }[language];

  const levelLabel = level === 1 ? t.easy : level === 2 ? t.medium : level === 3 ? t.hard : t.max;

  return (
    <Modal isOpen={isOpen}>
      <div className="bg-white p-4 rounded-[40px] border-6 border-emerald-400 relative overflow-hidden w-[300px] shadow-2xl flex flex-col items-center gap-3">
        <div className="relative z-10 flex flex-col items-center">
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 10, stiffness: 100 }}
            className="text-5xl"
          >
            {isPerfect ? '🥇' : '🏆'}
          </motion.div>
        </div>

        <div className="relative z-10 w-full text-center">
          <h2 className="text-xl font-black text-slate-800 mb-1 uppercase tracking-tight">
            {isPerfect ? t.perfect : t.great}
          </h2>
          
          <div className="text-sm text-slate-500 font-bold mb-3 leading-tight">
            {t.level} {level} ({levelLabel})<br/>
            {t.score}: <span className="text-emerald-600 text-lg">{score} {t.points}</span>
            {nextLevelUnlocked && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="block text-[11px] text-emerald-500 mt-1 font-black uppercase bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-200 text-center"
              >
                {t.unlocked(level + 1)}
              </motion.span>
            )}
          </div>

          <div className="flex flex-col gap-2 w-full">
            {nextLevelUnlocked && onNextLevel && (
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onNextLevel} 
                className="bg-emerald-500 text-white w-full py-3 rounded-xl font-black text-base shadow-[0_6px_0_#059669] active:translate-y-1 transition-all border-2 border-white uppercase"
              >
                {t.next}
              </motion.button>
            )}
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onRestart} 
              className="bg-sky-500 text-white w-full py-2.5 rounded-xl font-black text-sm shadow-[0_4px_0_#0284c7] active:translate-y-1 transition-all border-2 border-white uppercase"
            >
              {t.retry}
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onLevelSelect} 
              className="bg-slate-700 text-white w-full py-2.5 rounded-xl font-black text-sm shadow-[0_4px_0_#334155] active:translate-y-1 transition-all border-2 border-white uppercase"
            >
              {t.change}
            </motion.button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
