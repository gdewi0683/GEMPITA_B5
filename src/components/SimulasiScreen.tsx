import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BOY_SVG, GIRL_SVG } from '../lib/constants';
import { Gender, Language } from '../types';

interface SimulasiScreenProps {
  onBack: () => void;
  gender: Gender;
  speak: (text: string, overrideGender?: Gender) => void;
  playSfx: (type: 'click' | 'tring') => void;
}

export const SimulasiScreen: React.FC<SimulasiScreenProps & { language: Language }> = ({ onBack, gender, speak, playSfx, language }) => {
  const [task, setTask] = useState({ a: 3, b: 2 });
  const [slots, setSlots] = useState<boolean[][]>([]);
  const [filledCount, setFilledCount] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const t = {
    id: {
      back: "KEMBALI",
      title: "Simulasi Perkalian",
      task: "Tugas",
      drag: "Seret apel ke kotak!",
      bubbleInit: "Ayo isi kotak-kotak ini!",
      bubbleTask: (a: number, b: number) => `Ayo buat ${a} x ${b}!`,
      bubbleSuccess: "Luar biasa! Kamu benar-benar hebat!",
      speakTask: (a: number, b: number) => `Ayo buat ${a} dikali ${b}!`,
      speakSuccess: "Yey! Kamu benar-benar hebat! Hasilnya tepat sekali!",
      explanation: "Penjelasan:",
      reason: (a: number, b: number, res: number) => `Karena ada ${a} kotak yang masing-masing berisi ${b} apel, maka jumlah semuanya adalah ${res}!`,
      other: "SIMULASI LAIN ➡️"
    },
    en: {
      back: "BACK",
      title: "Multiplication Sim",
      task: "Task",
      drag: "Drag apples to boxes!",
      bubbleInit: "Let's fill these boxes!",
      bubbleTask: (a: number, b: number) => `Let's make ${a} x ${b}!`,
      bubbleSuccess: "Amazing! You're really great!",
      speakTask: (a: number, b: number) => `Let's make ${a} times ${b}!`,
      speakSuccess: "Yay! You're truly amazing! The result is exactly right!",
      explanation: "Explanation:",
      reason: (a: number, b: number, res: number) => `Because there are ${a} boxes where each contains ${b} apples, the total is ${res}!`,
      other: "OTHER SIMULATION ➡️"
    }
  }[language];

  const [bubbleText, setBubbleText] = useState(t.bubbleInit);

  const initSim = () => {
    playSfx('tring');
    const tasks = [{ a: 2, b: 2 }, { a: 3, b: 1 }, { a: 2, b: 3 }, { a: 3, b: 2 }];
    const newTask = tasks[Math.floor(Math.random() * tasks.length)];
    setTask(newTask);
    setSlots(Array(newTask.a).fill(0).map(() => Array(newTask.b).fill(false)));
    setFilledCount(0);
    setShowResult(false);
    setBubbleText(t.bubbleTask(newTask.a, newTask.b));
    speak(t.speakTask(newTask.a, newTask.b));
  };

  useEffect(() => {
    initSim();
  }, []);

  const handleDrop = (groupIndex: number, slotIndex: number) => {
    if (slots[groupIndex][slotIndex]) return;

    playSfx('click');
    const newSlots = [...slots];
    newSlots[groupIndex] = [...newSlots[groupIndex]];
    newSlots[groupIndex][slotIndex] = true;
    setSlots(newSlots);
    
    const newCount = filledCount + 1;
    setFilledCount(newCount);

    if (newCount === task.a * task.b) {
      setShowResult(true);
      setBubbleText(t.bubbleSuccess);
      speak(t.speakSuccess);
    }
  };

  const onDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData("text", "apple");
  };

  return (
    <div className="w-full h-full bg-amber-50 flex flex-col relative overflow-hidden">
      {/* Floating Shapes */}
      <motion.div 
        animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-10 w-12 h-12 bg-pink-100 rounded-lg rotate-12 opacity-40"
      />
      <motion.div 
        animate={{ y: [0, 10, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-20 w-16 h-16 bg-sky-100 rounded-full opacity-40"
      />
      <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:30px_30px] opacity-5" />

      <div className="w-full bg-slate-800 p-1 flex justify-between items-center text-white z-10 shrink-0">
        <button 
          onClick={onBack}
          className="bg-red-500 px-2 py-0.5 rounded-md font-bold ml-2 text-[12px] active:scale-95 shadow-[0_1.5px_0_#b91c1c]"
        >
          {t.back}
        </button>
        <span className="font-black text-[14px] mr-2 uppercase">{t.title}</span>
      </div>
      
      <div className="flex-1 flex flex-col overflow-hidden p-3 gap-2 relative">
        <div className="flex-1 flex flex-col relative z-20 h-full">
          <div className="bg-white rounded-xl py-3 px-4 border-4 border-orange-400 shadow-sm mb-4 flex flex-col items-center shrink-0 mt-2">
            <h3 className="font-black text-orange-600 text-[20px] uppercase leading-none mb-2">
              {t.task}: {task.a} x {task.b}
            </h3>
            <div className="flex items-center gap-4 w-full justify-center">
              <p className="text-slate-600 font-bold text-sm">{t.drag}</p>
              <div 
                draggable 
                onDragStart={onDragStart}
                className="w-[50px] h-[50px] bg-white border-4 border-red-500 rounded-xl flex items-center justify-center text-3xl cursor-grab active:cursor-grabbing shadow-[0_4px_0_#b91c1c]"
              >
                🍎
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col items-center justify-start bg-white/60 rounded-xl border-4 border-dashed border-orange-200 p-4 overflow-y-auto gap-4 no-scrollbar pb-32">
            {slots.map((group, gIdx) => (
              <React.Fragment key={gIdx}>
                <div className="flex flex-wrap justify-center gap-2 p-3 bg-white/70 border-3 border-amber-300 rounded-2xl shadow-sm w-full max-w-[200px]">
                  {group.map((filled, sIdx) => (
                    <div 
                      key={sIdx}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDrop(gIdx, sIdx)}
                      className={`w-[45px] h-[45px] rounded-lg flex items-center justify-center text-2xl transition-all ${
                        filled 
                          ? 'border-2 border-emerald-500 bg-emerald-50 scale-100' 
                          : 'border-2 border-dashed border-slate-300 bg-white'
                      }`}
                    >
                      {filled && <motion.span initial={{ scale: 0.8 }} animate={{ scale: 1 }}>🍎</motion.span>}
                    </div>
                  ))}
                </div>
                {gIdx < task.a - 1 && (
                  <span className="text-2xl font-black text-amber-500 my-1">+</span>
                )}
              </React.Fragment>
            ))}

            {showResult && (
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-emerald-500 text-white p-3 px-4 rounded-2xl mt-3 text-center font-black flex flex-col gap-3 items-center border-4 border-white shadow-md shrink-0 w-full max-w-[280px]"
              >
                <div className="flex flex-col items-center gap-1">
                  <p className="text-[12px] text-emerald-100 uppercase tracking-wider mb-1">{t.explanation}</p>
                  <span className="text-sm opacity-90">{Array(task.a).fill(task.b).join(" + ")}</span>
                  <span className="text-xl text-yellow-300 leading-none">= {task.a} x {task.b} = {task.a * task.b}</span>
                  <p className="text-[10px] mt-2 font-bold text-emerald-50 leading-tight">
                    {t.reason(task.a, task.b, task.a * task.b)}
                  </p>
                </div>
                <button 
                  onClick={initSim}
                  className="w-full bg-yellow-400 text-emerald-800 py-2 rounded-xl text-base font-black shadow-[0_4px_0_#a16207] active:translate-y-0.5 border-2 border-white"
                >
                  {t.other}
                </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Character & Speech Bubble (Positioned at corners) */}
        <div className={`absolute bottom-0 ${gender === 'boy' ? 'left-0' : 'right-0'} z-30 pointer-events-none`}>
          <div className="relative">
            {/* Speech Bubble */}
            <motion.div 
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className={`bg-white p-2 px-3 rounded-2xl border-3 border-slate-700 text-[12px] font-bold absolute -top-16 ${gender === 'boy' ? 'left-4' : 'right-4'} w-[140px] shadow-lg text-center leading-tight z-40`}
            >
              {bubbleText}
              <div className={`absolute -bottom-2 ${gender === 'boy' ? 'left-4' : 'right-4'} w-3 h-3 bg-white border-r-3 border-b-3 border-slate-700 rotate-45`} />
            </motion.div>

            {/* Character */}
            <motion.div 
              animate={{ 
                y: [0, -5, 0],
                rotate: gender === 'boy' ? [0, 1, 0] : [0, -1, 0]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-28 h-[140px] drop-shadow-2xl"
            >
              {gender === 'boy' ? BOY_SVG : GIRL_SVG}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
