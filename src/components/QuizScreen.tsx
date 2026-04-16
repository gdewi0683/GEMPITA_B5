import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { REWARDS, BOY_SVG, GIRL_SVG } from '../lib/constants';
import { Gender, Language } from '../types';

import { generateSpeech, dialogs } from '../lib/gemini';

interface QuizScreenProps {
  level: number;
  score: number;
  rewards: string[];
  gender: Gender;
  speak: (text: any) => void;
  onCorrect: (reward: string, isFirstTry: boolean) => void;
  onWrong: () => void;
  onFinish: () => void;
  onExit: () => void;
}

export const QuizScreen: React.FC<QuizScreenProps & { language: Language }> = ({ 
  level, score, rewards, gender, speak, onCorrect, onWrong, onFinish, onExit, language 
}) => {
  const [step, setStep] = useState(0);
  const [question, setQuestion] = useState({ a: 0, b: 0, options: [] as number[] });
  const [wrongAnswer, setWrongAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [wasWrong, setWasWrong] = useState(false);
  const [lives, setLives] = useState(3);
  const totalSteps = 5;

  const t = {
    id: {
      question: "Pertanyaan",
      wrong: "Jawaban kurang tepat! ❌",
      hint: "Ingat",
      groups: "kelompok",
      content: "isinya",
      count: "Ayo hitung",
      gameOver: "Yah, nyawa kamu sudah habis. Ayo belajar lagi dan coba lagi nanti!",
      exit: "KELUAR"
    },
    en: {
      question: "Question",
      wrong: "Incorrect answer! ❌",
      hint: "Remember",
      groups: "groups",
      content: "each contains",
      count: "Let's count",
      gameOver: "Oh no, you ran out of lives. Let's study and try again later!",
      exit: "EXIT"
    }
  }[language];

  const generateQuestion = () => {
    setWrongAnswer(null);
    setIsCorrect(false);
    setWasWrong(false);
    let a, b;
    switch(level) {
      case 1: // Mudah: 1-5 x 1-5
        a = Math.floor(Math.random() * 5) + 1; 
        b = Math.floor(Math.random() * 5) + 1; 
        break;
      case 2: // Sedang: 6-10 x 2-5
        a = Math.floor(Math.random() * 5) + 6; 
        b = Math.floor(Math.random() * 4) + 2; 
        break;
      case 3: // Sulit: 6-10 x 6-10
        a = Math.floor(Math.random() * 5) + 6; 
        b = Math.floor(Math.random() * 5) + 6; 
        break;
      case 4: // Max: 11-12 x 11-12
        a = Math.floor(Math.random() * 2) + 11; 
        b = Math.floor(Math.random() * 2) + 11; 
        break;
      default: a = 2; b = 2;
    }
    
    const correct = a * b;
    let options = [correct];
    while(options.length < 3) {
      let offset = Math.floor(Math.random() * 10) + 1;
      let alt = Math.random() > 0.5 ? correct + offset : correct - offset;
      if(alt > 0 && !options.includes(alt)) options.push(alt);
    }
    options.sort(() => Math.random() - 0.5);
    
    setQuestion({ a, b, options });
  };

  useEffect(() => {
    generateQuestion();
  }, [step]);

  const handleAnswer = (val: number) => {
    if (isCorrect) return; // Prevent clicking after correct answer

    const correct = question.a * question.b;
    
    if (val === correct) {
      setIsCorrect(true);
      setWrongAnswer(null); 
      const reward = REWARDS[Math.floor(Math.random() * REWARDS.length)];
      onCorrect(reward, !wasWrong);
      speak(dialogs.correct_answer);
      
      setTimeout(() => {
        if (step + 1 >= totalSteps) {
          onFinish();
        } else {
          setStep(s => s + 1);
        }
      }, 1500);
    } else {
      setWrongAnswer(val);
      setWasWrong(true);
      speak(dialogs.wrong_answer);
      setLives(prev => {
        const newLives = prev - 1;
        if (newLives <= 0) {
          speak(t.gameOver);
          setTimeout(() => {
            onExit(); 
          }, 3000);
        }
        return newLives;
      });
      onWrong();
    }
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-sky-400 via-blue-300 to-indigo-400 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Simplified Confetti Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div 
            key={i}
            animate={{ 
              y: [0, -20, 0], 
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ 
              duration: 5 + Math.random() * 5, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 5
            }}
            className="absolute w-4 h-4 rounded-full"
            style={{ 
              top: `${Math.random() * 100}%`, 
              left: `${Math.random() * 100}%`,
              backgroundColor: ['#fbbf24', '#f472b6', '#38bdf8'][i % 3]
            }}
          />
        ))}
      </div>

      <div className="absolute top-0 w-full px-4 py-3 flex justify-between items-center bg-white/20 backdrop-blur-md border-b border-white/30 z-50">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onExit}
          className="bg-red-500 text-white px-4 py-1.5 rounded-xl font-black border-2 border-white shadow-[0_3px_0_#991b1b] text-[14px] tracking-wide uppercase"
        >
          {t.exit}
        </motion.button>
        
        <div className="flex gap-2">
          {/* Lives Display */}
          <div className="bg-white/90 border-2 border-red-400 text-red-600 rounded-xl px-3 py-1 font-black flex items-center gap-1 shadow-md">
            <span className="text-lg">❤️</span>
            <span className="text-lg">{lives}</span>
          </div>

          <div className="bg-white/90 border-2 border-pink-400 text-pink-600 rounded-xl px-2 py-1 font-black flex items-center gap-1 shadow-md">
            <span className="text-lg">🎒</span>
            <div className="flex gap-0.5 overflow-x-auto no-scrollbar max-w-[50px]">
              {rewards.map((r, i) => <span key={i} className="text-base">{r}</span>)}
            </div>
          </div>
          
          <div className="bg-white/90 border-2 border-sky-400 text-sky-600 rounded-xl px-3 py-1 font-black text-lg flex items-center shadow-md min-w-[50px] justify-center">
            {score}
          </div>
        </div>
      </div>

      {/* Visual Concept Removed as per user request */}

      {/* Quiz Card */}
      <motion.div 
        key={step}
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="bg-white p-6 rounded-[32px] border-6 border-sky-200 shadow-2xl flex flex-col items-center w-[90%] max-w-[340px] mt-6 relative z-10"
      >
        <div className="text-sm font-black text-sky-500 uppercase mb-2 tracking-widest opacity-60">{t.question} {step + 1} / {totalSteps}</div>
        <div className="text-7xl font-black text-slate-800 mb-8 tracking-tighter drop-shadow-sm">
          {question.a} x {question.b}
        </div>
        
        <div className="grid grid-cols-1 gap-3 w-full">
          {question.options.map((opt, i) => (
            <motion.button 
              key={i}
              whileHover={!isCorrect ? { scale: 1.02 } : {}}
              whileTap={!isCorrect ? { scale: 0.98 } : {}}
              onClick={() => handleAnswer(opt)}
              disabled={isCorrect}
              className={`h-16 rounded-2xl text-4xl font-black transition-all shadow-[0_6px_0_#e2e8f0] border-2
                ${!isCorrect && wrongAnswer === null 
                  ? 'bg-white border-slate-100 text-sky-600 hover:border-sky-400 hover:text-sky-700 hover:shadow-[0_6px_0_#bae6fd]' 
                  : isCorrect && opt === question.a * question.b
                    ? 'bg-emerald-500 border-emerald-600 text-white shadow-[0_6px_0_#059669]'
                    : opt === wrongAnswer
                      ? 'bg-red-500 border-red-600 text-white shadow-[0_6px_0_#dc2626]'
                      : 'bg-white border-slate-100 text-sky-600'
                }`}
            >
              {opt}
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {wrongAnswer !== null && !isCorrect && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 p-4 bg-red-50 border-2 border-red-200 rounded-2xl w-full text-center shadow-inner"
            >
              <p className="text-red-600 font-black text-base uppercase mb-2">{t.wrong}</p>
              <p className="text-slate-700 font-bold text-sm leading-relaxed">
                {t.hint}: {question.a} x {question.b} {language === 'id' ? 'artinya ada' : 'means there are'} <span className="text-blue-600">{question.a} {t.groups}</span> {language === 'id' ? 'yang masing-masing' : 'where each'} {t.content} <span className="text-emerald-600">{question.b}</span>.
                <br />
                {t.count}: <span className="text-emerald-600 italic">
                  {Array(question.a).fill(question.b).join(' + ')} = ...?
                </span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Character */}
      <motion.div 
        animate={{ 
          y: [0, -10, 0],
          rotate: [-1, 1, -1]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-40px] right-2 w-32 h-[180px] z-0 opacity-60 drop-shadow-2xl"
      >
        {gender === 'boy' ? BOY_SVG : GIRL_SVG}
      </motion.div>
    </div>
  );
};
