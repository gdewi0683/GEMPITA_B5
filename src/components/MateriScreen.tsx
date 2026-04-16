import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { dialogs } from '../lib/gemini';
import { Language } from '../types';

interface MateriScreenProps {
  onBack: () => void;
  onTrySim: () => void;
  speak: (text: string) => void;
}

export const MateriScreen: React.FC<MateriScreenProps & { language: Language }> = ({ onBack, onTrySim, speak, language }) => {
  useEffect(() => {
    speak(dialogs.learn_concept);
  }, []);

  const t = {
    id: {
      back: "KEMBALI",
      title: "Belajar Konsep 📖",
      question: "Apa itu Perkalian? 🤔",
      example: "Ada 3 piring. Isinya 2 apel tiap piring.",
      meaning: "Berarti:",
      definition: "Perkalian adalah penjumlahan berulang angka yang sama!",
      groups: "jumlah kelompok",
      items: "isi per kelompok",
      btn: "COBA SIMULASI 🚀"
    },
    en: {
      back: "BACK",
      title: "Learn Concept 📖",
      question: "What is Multiplication? 🤔",
      example: "There are 3 plates. Each plate has 2 apples.",
      meaning: "Means:",
      definition: "Multiplication is repeated addition of the same number!",
      groups: "number of groups",
      items: "items per group",
      btn: "TRY SIMULATION 🚀"
    }
  }[language];

  return (
    <div className="w-full h-full bg-amber-50 flex flex-col p-0 relative overflow-hidden">
      {/* Decorative Shapes */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-pink-200 rounded-full blur-3xl opacity-50" />
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-sky-200 rounded-full blur-3xl opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:20px_20px] opacity-10" />

      <div className="w-full bg-amber-600 p-1 flex justify-between items-center text-white z-20 shrink-0">
        <button 
          onClick={onBack}
          className="bg-white text-amber-600 px-2 py-0.5 rounded-md font-bold ml-2 border border-amber-800 shadow-sm active:scale-95 text-[12px]"
        >
          {t.back}
        </button>
        <span className="font-black text-[14px] mr-2 uppercase">{t.title}</span>
      </div>
      
      <div className="flex-1 flex items-start justify-center p-4 overflow-y-auto pt-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl border-6 border-amber-400 p-5 w-full max-w-[340px] shadow-[0_8px_0_#d97706] flex flex-col gap-4 z-10 my-auto"
        >
          <div className="flex flex-col items-center text-center">
            <h2 className="text-2xl font-black text-amber-600 mb-3 uppercase leading-tight">{t.question}</h2>
            <div className="space-y-3 text-slate-700 font-bold leading-snug text-base">
              <p>{t.example}</p>
              <div className="bg-amber-50 p-3 rounded-2xl border-2 border-amber-200 text-center shadow-inner">
                <p className="text-2xl mb-1">🍎🍎 + 🍎🍎 + 🍎🍎</p>
                <p className="text-xl">{t.meaning} <span className="text-emerald-600">2 + 2 + 2 = 6</span></p>
              </div>
              <p className="text-base">{t.definition}</p>
            </div>
          </div>
          
          <div className="flex flex-col items-center justify-center border-t-2 border-amber-100 pt-4 relative">
            <div className="bg-emerald-500 text-white p-2 px-6 rounded-2xl text-2xl font-black shadow-lg mb-3 border-2 border-white">3 x 2 = 6</div>
            <div className="text-sm text-slate-600 font-bold mb-4 leading-relaxed text-center">
              <span className="text-blue-600">3</span> = {t.groups}<br />
              <span className="text-emerald-600">2</span> = {t.items}
            </div>
            <button 
              onClick={onTrySim}
              className="bg-orange-500 text-white w-full py-3 rounded-2xl font-black text-lg shadow-[0_6px_0_#c2410c] active:translate-y-1 transition-transform uppercase border-2 border-white"
            >
              {t.btn}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
