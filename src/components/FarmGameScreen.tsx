import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gender, Language } from '../types';
import { BOY_SVG, GIRL_SVG } from '../lib/constants';

interface FarmGameScreenProps {
  onBack: () => void;
  gender: Gender;
  speak: (text: string) => void;
  playSfx: (type: 'click' | 'tring') => void;
}

const ANIMALS = [
  { emoji: '🐮', name: 'Sapi', sound: 'Mooo!' },
  { emoji: '🐑', name: 'Domba', sound: 'Mbeee!' },
  { emoji: '🐔', name: 'Ayam', sound: 'Petok petok!' },
  { emoji: '🦆', name: 'Bebek', sound: 'Kwek kwek!' },
  { emoji: '🐷', name: 'Babi', sound: 'Oink oink!' },
];

const NUMBER_WORDS = [
  "Nol", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh"
];

export const FarmGameScreen: React.FC<FarmGameScreenProps & { language: Language }> = ({ onBack, gender, speak, playSfx, language }) => {
  const [selectedAnimal, setSelectedAnimal] = useState(ANIMALS[0]);
  const [pens, setPens] = useState<{ id: number; animals: number }[]>([]);
  const [task, setTask] = useState({ groups: 3, perGroup: 2 });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isBouncing, setIsBouncing] = useState(false);

  const t = {
    id: {
      back: "KEMBALI",
      title: "Peternakan Perkalian",
      subtitle: "Belajar Penjumlahan Berulang",
      activeAnimal: "Hewan Aktif",
      taskTitle: "Tugas",
      task1: (n: number) => `Siapkan ${n} Pagar`,
      task2: (n: number, item: string) => `Isi ${n} ${item}`,
      dragAnimal: "Tarik Hewan",
      penLabel: (idx: number, n: number, total: number) => `Pagar ${idx}: ${n} dari ${total}`,
      dropHere: "Tarik Ke Sini",
      repeatedAdd: "Penjumlahan Berulang",
      great: "🌟 HEBAT! 🌟",
      successBubble: "Hebat! Peternakan Penuh!",
      dragBubble: "Tarik hewan ke pagar!",
      playAgain: "Main Lagi! 🚀",
      congrats: "Hebat, Peternak!",
      summary: "Kamu telah mengelompokkan hewan:",
      pen: "Pagar",
      meaning: (g: number, p: number, res: number) => `Artinya, ${g} kelompok yang masing-masing berisi ${p} totalnya adalah ${res}!`,
      numbers: ["Nol", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh"],
      speakInit: (g: string, p: string, item: string) => `Halo! Ayo bantu Pak Tani. Kita butuh ${g} pagar. Setiap pagar harus berisi ${p} ${item}. Tarik hewan ke dalam pagar ya!`,
      speakFull: "Pagar ini sudah penuh!",
      speakSuccess: (g: number, p: number, total: number) => `Luar biasa! Semua pagar sudah terisi. ${g} kelompok dikali ${p} totalnya adalah ${total}!`,
      speakCall: (item: string) => `Ayo panggil ${item}!`
    },
    en: {
      back: "BACK",
      title: "Multiplication Farm",
      subtitle: "Learn Repeated Addition",
      activeAnimal: "Active Animal",
      taskTitle: "Task",
      task1: (n: number) => `Prepare ${n} Pens`,
      task2: (n: number, item: string) => `Fill ${n} ${item}`,
      dragAnimal: "Drag Animal",
      penLabel: (idx: number, n: number, total: number) => `Pen ${idx}: ${n} of ${total}`,
      dropHere: "Drag Here",
      repeatedAdd: "Repeated Addition",
      great: "🌟 GREAT! 🌟",
      successBubble: "Great! Farm is Full!",
      dragBubble: "Drag animal to pen!",
      playAgain: "Play Again! 🚀",
      congrats: "Great Job, Farmer!",
      summary: "You have grouped the animals:",
      pen: "Pen",
      meaning: (g: number, p: number, res: number) => `It means, ${g} groups each containing ${p} equals ${res} in total!`,
      numbers: ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"],
      speakInit: (g: string, p: string, item: string) => `Hello! Let's help the Farmer. We need ${g} pens. Each pen must contain ${p} ${item}. Drag the animals into the pens!`,
      speakFull: "This pen is full!",
      speakSuccess: (g: number, p: number, total: number) => `Amazing! All pens are filled. ${g} groups times ${p} equals ${total}!`,
      speakCall: (item: string) => `Let's call the ${item}!`
    }
  }[language];

  const generateNewGoal = () => {
    playSfx('tring');
    const newGroups = Math.floor(Math.random() * 2) + 2; // 2-3 groups for better layout
    const newPerGroup = Math.floor(Math.random() * 3) + 2; // 2-4 per group
    const newAnimal = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
    
    setTask({ groups: newGroups, perGroup: newPerGroup });
    setSelectedAnimal(newAnimal);
    setPens(Array(newGroups).fill(0).map((_, i) => ({ id: i, animals: 0 })));
    setIsSuccess(false);
    
    speak(t.speakInit(t.numbers[newGroups], t.numbers[newPerGroup], selectedAnimal.name));
  };

  useEffect(() => {
    generateNewGoal();
  }, []);

  const handleAnimalDrop = (penId: number) => {
    if (isSuccess) return;

    const targetPen = pens.find(p => p.id === penId);
    if (!targetPen || targetPen.animals >= task.perGroup) {
      if (targetPen && targetPen.animals >= task.perGroup) {
        speak(t.speakFull);
      }
      return;
    }

    playSfx('click');
    const newPens = pens.map(p => 
      p.id === penId ? { ...p, animals: p.animals + 1 } : p
    );
    setPens(newPens);
    
    setIsBouncing(true);
    setTimeout(() => setIsBouncing(false), 300);

    // Check if all pens are full
    const allFull = newPens.every(p => p.animals === task.perGroup);
    if (allFull) {
      setIsSuccess(true);
      const total = task.groups * task.perGroup;
      speak(t.speakSuccess(task.groups, task.perGroup, total));
      // Removed auto-reset to allow reading explanation
    }
  };

  const onAnimalDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData("type", "animal");
  };

  return (
    <div className="w-full h-full bg-[#ecfccb] flex flex-col relative overflow-hidden font-sans">
      {/* Sky */}
      <div className="absolute top-0 left-0 w-full h-[25%] bg-sky-300" />
      
      {/* Sun */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-4 right-8 w-14 h-14 bg-yellow-300 rounded-full shadow-lg"
      />

      {/* Header */}
      <div className="w-full bg-white/90 backdrop-blur-md p-1 flex justify-between items-center z-30 shadow-sm border-b border-lime-200 shrink-0">
        <button 
          onClick={onBack}
          className="bg-red-500 text-white px-2 py-0.5 rounded-md font-black shadow-[0_1.5px_0_#b91c1c] active:translate-y-0.5 transition-all text-[12px] uppercase"
        >
          {t.back}
        </button>
        
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1">
            <span className="text-sm">🚜</span>
            <h1 className="text-sm font-black text-lime-700 uppercase tracking-tighter">{t.title}</h1>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]">{t.subtitle}</p>
        </div>

        <div className="bg-lime-50 px-2 py-1 rounded-xl border-2 border-lime-300 flex items-center gap-2 shadow-md">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-black text-lime-700 uppercase leading-none">{t.activeAnimal}</span>
            <span className="text-sm font-black text-lime-600">{selectedAnimal.name}</span>
          </div>
          <span className="text-2xl">{selectedAnimal.emoji}</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col relative">
        {/* Order Card - Top Right */}
        <div className="absolute top-2 right-2 z-40 bg-white/95 p-2 rounded-xl border-2 border-lime-400 shadow-lg w-36 rotate-[1deg] backdrop-blur-sm">
          <h4 className="text-[11px] font-black text-lime-600 uppercase mb-1 border-b border-lime-100 pb-0.5 flex items-center gap-1">
            <span>📋</span> {t.taskTitle}
          </h4>
          <div className="text-[10px] font-bold text-slate-700 leading-tight space-y-1">
            <p className="flex items-start gap-1">
              <span className="text-lime-500">1.</span>
              <span>{t.task1(task.groups)}</span>
            </p>
            <p className="flex items-start gap-1">
              <span className="text-lime-500">2.</span>
              <span>{t.task2(task.perGroup, selectedAnimal.name)}</span>
            </p>
          </div>
        </div>

        {/* Farm Field */}
        <div className="flex-1 relative overflow-hidden bg-[#ecfccb] p-2 flex flex-wrap items-center justify-center gap-4">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#4d7c0f_1px,transparent_1px)] [background-size:20px_20px]" />
          
          {/* Barn (Dispenser) */}
          <div className="absolute top-0 left-2 w-24 h-20 bg-red-600 rounded-t-xl border-x-2 border-t-2 border-red-700 shadow-md z-0 opacity-90 flex flex-col items-center justify-end pb-1.5">
            <div 
              draggable
              onDragStart={onAnimalDragStart}
              className="w-10 h-10 bg-white rounded-lg border-2 border-red-800 flex items-center justify-center text-2xl cursor-grab active:cursor-grabbing shadow-sm hover:scale-105 transition-transform"
            >
              {selectedAnimal.emoji}
            </div>
            <span className="text-[8px] font-black text-white uppercase mt-0.5 tracking-tighter">{t.dragAnimal}</span>
          </div>

          {/* Pens (Groups) */}
          <div className="flex flex-wrap justify-center gap-4 mt-12 w-full max-w-[400px]">
            {pens.map((pen, idx) => (
              <div
                key={pen.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleAnimalDrop(pen.id)}
                className={`relative w-24 h-24 bg-amber-100/40 border-2 border-dashed rounded-2xl flex flex-wrap items-center justify-center gap-0.5 p-1 transition-all ${
                  pen.animals >= task.perGroup 
                    ? 'border-emerald-500 bg-emerald-50/30' 
                    : 'border-amber-700/50 hover:bg-amber-100/60'
                }`}
              >
                <div className={`absolute -top-2.5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 rounded-full text-[8px] font-black text-white shadow-sm whitespace-nowrap ${
                  pen.animals >= task.perGroup ? 'bg-emerald-500' : 'bg-amber-700'
                }`}>
                  {t.penLabel(idx + 1, pen.animals, task.perGroup)}
                </div>
                
                <AnimatePresence>
                  {Array(pen.animals).fill(0).map((_, i) => (
                    <motion.span 
                      key={i}
                      initial={{ scale: 0, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="text-2xl drop-shadow-sm"
                    >
                      {selectedAnimal.emoji}
                    </motion.span>
                  ))}
                </AnimatePresence>

                {pen.animals === 0 && !isSuccess && (
                  <span className="text-[8px] font-bold text-amber-700/40 uppercase text-center leading-tight">{t.dropHere}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

        {/* Bottom UI Area */}
        <div className="h-[200px] bg-white/60 backdrop-blur-md border-t-2 border-lime-200 flex flex-col items-center p-2 z-20 shrink-0">
          {/* Calculation Display */}
          <div className="w-full bg-white rounded-xl border-2 border-lime-300 p-1.5 shadow-sm mb-2 max-w-[280px]">
            <h4 className="text-[9px] font-black text-slate-400 uppercase text-center mb-1 tracking-widest leading-none">{t.repeatedAdd}</h4>
            <div className="flex items-center justify-center gap-1 flex-wrap">
              {Array(task.groups).fill(0).map((_, i) => (
                <React.Fragment key={i}>
                  <div className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center font-black text-sm transition-all ${pens[i]?.animals === task.perGroup ? 'bg-lime-500 border-lime-600 text-white shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-300'}`}>
                    {task.perGroup}
                  </div>
                  {i < task.groups - 1 && <span className="text-lime-600 font-black text-sm">+</span>}
                </React.Fragment>
              ))}
              <span className="text-lime-600 font-black text-sm">=</span>
              <div className={`px-2 h-7 rounded-lg border-2 flex items-center justify-center font-black text-base transition-all ${isSuccess ? 'bg-emerald-500 border-emerald-600 text-white shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-300'}`}>
                {isSuccess ? task.groups * task.perGroup : '?'}
              </div>
            </div>
          </div>

          {/* Character & Speech Bubble Area */}
          <div className="flex flex-row items-end w-full gap-4">
            <div className="flex-1 flex flex-col items-center">
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ scale: 0, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    className="bg-white p-3 rounded-[24px] border-4 border-emerald-400 shadow-xl flex flex-col items-center text-center mb-2 w-full"
                  >
                    <span className="text-2xl mb-1">{t.great}</span>
                    <p className="text-emerald-600 font-black uppercase leading-tight text-[14px]">
                      {task.groups} x {task.perGroup} = {task.groups * task.perGroup}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Speech Bubble */}
              <motion.div 
                animate={{ 
                  y: isBouncing ? [0, -10, 0] : [0, -5, 0],
                  scale: isBouncing ? [1, 1.05, 1] : 1
                }}
                transition={{ duration: isBouncing ? 0.3 : 3, repeat: isBouncing ? 0 : Infinity }}
                className="bg-white p-2 rounded-[20px] border-4 border-lime-300 shadow-lg text-center relative w-full mb-1"
              >
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-r-4 border-b-4 border-lime-300 rotate-45" />
                <p className="text-lime-800 font-black text-[12px] leading-tight uppercase">
                  {isSuccess 
                    ? t.successBubble 
                    : t.dragBubble}
                </p>
              </motion.div>
              
              {/* Animal Selector */}
              <div className="flex gap-1 justify-center mt-1">
                {ANIMALS.map(animal => (
                  <button
                    key={animal.name}
                    onClick={() => {
                      playSfx('click');
                      setSelectedAnimal(animal);
                      setPens(pens.map(p => ({ ...p, animals: 0 })));
                      setIsSuccess(false);
                      speak(t.speakCall(animal.name));
                    }}
                    className={`w-9 h-9 rounded-xl border-2 flex items-center justify-center text-lg transition-all shadow-sm ${
                      selectedAnimal.name === animal.name ? 'bg-white border-lime-400 scale-110 shadow-md' : 'bg-white/50 border-transparent opacity-60'
                    }`}
                  >
                    {animal.emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Character */}
            <motion.div 
              animate={{ 
                y: isBouncing ? [0, -10, 0] : [0, -3, 0],
                rotate: isBouncing ? [-3, 3, 0] : [0, 0, 0]
              }}
              transition={{ duration: isBouncing ? 0.3 : 4, repeat: isBouncing ? 0 : Infinity }}
              className="w-20 h-[100px] drop-shadow-xl shrink-0"
            >
              {gender === 'boy' ? BOY_SVG : GIRL_SVG}
            </motion.div>
          </div>
        </div>
      
      {/* Removed redundant animal selector at bottom */}

      {/* Success Explanation Overlay */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[100] bg-lime-900/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-[32px] border-8 border-lime-400 shadow-2xl w-full max-w-sm p-6 flex flex-col items-center relative overflow-hidden"
            >
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-lime-100 rounded-full opacity-50" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-amber-100 rounded-full opacity-50" />

              <span className="text-5xl mb-4 animate-bounce">🌟</span>
              <h2 className="text-2xl font-black text-lime-700 uppercase tracking-tight mb-2">{t.congrats}</h2>
              
              <div className="bg-lime-50 rounded-2xl p-4 border-2 border-lime-200 w-full mb-4">
                <p className="text-sm font-bold text-slate-600 text-center mb-3">
                  {t.summary}
                </p>
                
                <div className="flex flex-col gap-3 items-center">
                  <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border-2 border-lime-300 shadow-sm">
                    <span className="text-xl font-black text-lime-600">{task.groups}</span>
                    <span className="text-xs font-bold text-slate-400 uppercase">{t.pen}</span>
                    <span className="text-lg">×</span>
                    <span className="text-xl font-black text-lime-600">{task.perGroup}</span>
                    <span className="text-xs font-bold text-slate-400 uppercase">{selectedAnimal.name}</span>
                  </div>

                  <div className="text-center space-y-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t.repeatedAdd}:</p>
                    <p className="text-xl font-black text-lime-600 tracking-tighter">
                      {Array(task.groups).fill(task.perGroup).join(' + ')} = {task.groups * task.perGroup}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 rounded-xl p-3 border-2 border-amber-200 w-full mb-6">
                <p className="text-[11px] font-bold text-amber-800 leading-relaxed text-center">
                  {t.meaning(task.groups, task.perGroup, task.groups * task.perGroup)}
                </p>
              </div>

              <button
                onClick={generateNewGoal}
                className="w-full bg-lime-500 hover:bg-lime-600 text-white font-black py-4 rounded-2xl shadow-[0_6px_0_#3f6212] active:shadow-none active:translate-y-1 transition-all text-lg uppercase tracking-wider"
              >
                {t.playAgain}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
