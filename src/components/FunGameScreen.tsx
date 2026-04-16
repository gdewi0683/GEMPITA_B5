import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../types';

interface FunGameScreenProps {
  onBack: () => void;
  speak: (text: string) => void;
  playSfx: (type: 'click' | 'tring') => void;
}

const ITEMS_LIST = [
  { emoji: '🍎', name: 'Apel' },
  { emoji: '🍦', name: 'Es Krim' },
  { emoji: '🍌', name: 'Pisang' },
  { emoji: '🧁', name: 'Kue' },
  { emoji: '🍕', name: 'Pizza' },
  { emoji: '🍩', name: 'Donat' },
];

const NUMBER_WORDS = [
  "Nol", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh"
];

interface BeltItem {
  id: number;
  emoji: string;
  name: string;
  speed: number;
}

export const FunGameScreen: React.FC<FunGameScreenProps & { language: Language }> = ({ onBack, speak, playSfx, language }) => {
  const [selectedItem, setSelectedItem] = useState(ITEMS_LIST[0]);
  const [currentBagItems, setCurrentBagItems] = useState<{ id: number; x: number; y: number }[]>([]);
  const [completedBags, setCompletedBags] = useState<number[]>([]);
  const [preparedBagsCount, setPreparedBagsCount] = useState(0);
  const [isBagInPlace, setIsBagInPlace] = useState(false);
  const [beltItems, setBeltItems] = useState<BeltItem[]>([]);
  const [task, setTask] = useState({ groups: 3, perGroup: 2, price: 1000 });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const t = {
    id: {
      back: "KEMBALI",
      title: "Kasir Cilik Kelas 3",
      subtitle: "Hitung Jumlah & Total Harga!",
      unitPrice: "Harga Satuan",
      taskTitle: "Tugas",
      task1: (n: number) => `Siapkan ${n} Kantong`,
      task2: (n: number, item: string) => `Isi ${n} ${item}`,
      dragBag: "Tarik Kantong",
      remaining: "Sisa",
      dropHere: "Letakkan Di Sini",
      totalPay: "Total Bayar:",
      great: "🌟 HEBAT! 🌟",
      concept: "Konsep Perkalian:",
      conceptText: (g: number, p: number, item: string) => `Ada ${g} kantong, tiap kantong isi ${p} ${item}.`,
      repeatedAdd: "Penjumlahan Berulang:",
      quote: '"Perkalian mempermudah kita menghitung banyak benda!"',
      numbers: ["Nol", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh"],
      speakInit: (g: string, item: string, p: string, price: string) => `Halo Kasir Cilik! Ada pesanan ${g} kantong ${item}. Setiap kantong isinya ${p}. Harga satuannya Rp ${price}. Ayo kita hitung totalnya!`,
      speakWrong: (item: string) => `Bukan itu! Kita cari ${item}!`,
      speakSuccess: (g: number, p: number, total: number, price: string) => `Horeee! ${g} kantong berisi ${p} totalnya adalah ${total} barang. Total harganya Rp ${price}!`,
      speakFull: (n: string) => `Kantong ke ${n} penuh!`,
      speakReady: "Kantong siap! Ayo isi!"
    },
    en: {
      back: "BACK",
      title: "Little Cashier Grade 3",
      subtitle: "Count Amount & Total Price!",
      unitPrice: "Unit Price",
      taskTitle: "Task",
      task1: (n: number) => `Prepare ${n} Bags`,
      task2: (n: number, item: string) => `Fill ${n} ${item}`,
      dragBag: "Drag Bag",
      remaining: "Left",
      dropHere: "Drop Here",
      totalPay: "Total Pay:",
      great: "🌟 GREAT! 🌟",
      concept: "Multiplication Concept:",
      conceptText: (g: number, p: number, item: string) => `There are ${g} bags, each bag contains ${p} ${item}.`,
      repeatedAdd: "Repeated Addition:",
      quote: '"Multiplication makes it easier to count many objects!"',
      numbers: ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"],
      speakInit: (g: string, item: string, p: string, price: string) => `Hello Little Cashier! There's an order for ${g} bags of ${item}. Each bag contains ${p}. The unit price is Rp ${price}. Let's calculate the total!`,
      speakWrong: (item: string) => `Not that one! We're looking for ${item}!`,
      speakSuccess: (g: number, p: number, total: number, price: string) => `Hooray! ${g} bags containing ${p} is ${total} items in total. The total price is Rp ${price}!`,
      speakFull: (n: string) => `Bag number ${n} is full!`,
      speakReady: "Bag ready! Let's fill it!"
    }
  }[language];

  const generateNewGoal = () => {
    const newGroups = Math.floor(Math.random() * 4) + 2; // 2-5 groups
    const newPerGroup = Math.floor(Math.random() * 4) + 2; // 2-5 per group
    const newPrice = (Math.floor(Math.random() * 5) + 1) * 1000; // Rp 1.000 - 5.000
    const newItem = ITEMS_LIST[Math.floor(Math.random() * ITEMS_LIST.length)];
    
    setTask({ groups: newGroups, perGroup: newPerGroup, price: newPrice });
    setSelectedItem(newItem);
    setBeltItems([]); 
    setCurrentBagItems([]);
    setCompletedBags([]);
    setPreparedBagsCount(0);
    setIsBagInPlace(false);
    setIsSuccess(false);
    setIsPaused(false);
    
    speak(t.speakInit(t.numbers[newGroups], newItem.name, t.numbers[newPerGroup], newPrice.toLocaleString('id-ID')));
  };

  useEffect(() => {
    generateNewGoal();
  }, []);

  // Spawn items on belt
  useEffect(() => {
    if (isPaused || isSuccess) return;

    const interval = setInterval(() => {
      // Always spawn the selected item to strictly match the order
      const randomItem = selectedItem;
        
      const newItem: BeltItem = {
        id: Date.now() + Math.random(), // Add random to ID to prevent collisions at high speed
        emoji: randomItem.emoji,
        name: randomItem.name,
        speed: 12 + Math.random() * 4, // Medium speed (12-16 seconds)
      };
      setBeltItems(prev => [...prev, newItem]);
    }, 1200); // Spawn even more frequently (1.2s) for a very busy belt

    return () => clearInterval(interval);
  }, [isPaused, isSuccess, selectedItem]);

  // Clean up items
  useEffect(() => {
    const interval = setInterval(() => {
      // Items take max 16s to cross, so 20s cleanup is safe.
      setBeltItems(prev => prev.filter(item => Date.now() - item.id < 20000));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const handleScan = (item: BeltItem) => {
    if (isSuccess || !isBagInPlace) return;

    // Check if item has passed the scanner line (midpoint)
    // Items take 'item.speed' to go from -20vw to 120vw (total 140vw)
    // Scanner is at 50vw. Distance from start (-20vw) to scanner (50vw) is 70vw.
    // 70vw is exactly half of 140vw.
    // So scannable time is speed / 2.
    const elapsed = (Date.now() - item.id) / 1000;
    if (elapsed > item.speed * 0.5) {
      // Item passed the red line
      return;
    }

    if (item.name !== selectedItem.name) {
      playSfx('click');
      speak(t.speakWrong(selectedItem.name));
      const scanner = document.getElementById('scanner-line');
      if (scanner) {
        scanner.classList.add('bg-red-800', 'translate-x-1');
        setTimeout(() => scanner.classList.remove('bg-red-800', 'translate-x-1'), 300);
      }
      return;
    }

    setIsScanning(true);
    playSfx('tring');
    setTimeout(() => setIsScanning(false), 500);
    
    const scanner = document.getElementById('scanner-line');
    if (scanner) {
      scanner.classList.add('bg-white', 'scale-x-150');
      const beep = document.createElement('div');
      beep.innerText = 'BEEP!';
      beep.className = 'absolute left-1/2 -translate-x-1/2 top-10 text-red-500 font-black text-2xl z-50 animate-bounce';
      scanner.parentElement?.appendChild(beep);
      setTimeout(() => {
        scanner.classList.remove('bg-white', 'scale-x-150');
        beep.remove();
      }, 300);
    }

    setBeltItems(prev => prev.filter(i => i.id !== item.id));

    const newItems = [...currentBagItems, { 
      id: Date.now(), 
      x: Math.random() * 40 - 20, 
      y: Math.random() * 20 - 10 
    }];
    
    if (newItems.length >= task.perGroup) {
      const updatedCompleted = [...completedBags, task.perGroup];
      setCompletedBags(updatedCompleted);
      setCurrentBagItems([]);
      setIsBagInPlace(false); // Bag is full, need to pull a new one
      
      if (updatedCompleted.length >= task.groups) {
        setIsSuccess(true);
        setIsPaused(true);
        const totalItems = task.groups * task.perGroup;
        const totalPrice = totalItems * task.price;
        speak(t.speakSuccess(task.groups, task.perGroup, totalItems, totalPrice.toLocaleString('id-ID')));
        setTimeout(generateNewGoal, 8000);
      } else {
        speak(t.speakFull(t.numbers[updatedCompleted.length]));
      }
    } else {
      setCurrentBagItems(newItems);
      speak(`${t.numbers[newItems.length]}!`);
    }
  };

  const handleBagDragEnd = (event: any, info: any) => {
    if (!dropZoneRef.current || isBagInPlace || preparedBagsCount >= task.groups) return;

    const dropZone = dropZoneRef.current.getBoundingClientRect();
    const bagX = info.point.x;
    const bagY = info.point.y;

    if (
      bagX >= dropZone.left &&
      bagX <= dropZone.right &&
      bagY >= dropZone.top &&
      bagY <= dropZone.bottom
    ) {
      playSfx('tring');
      setIsBagInPlace(true);
      setPreparedBagsCount(prev => prev + 1);
      speak(t.speakReady);
    }
  };

  return (
    <div className="w-full h-full bg-[#f0f9ff] flex flex-col relative overflow-hidden font-sans max-h-screen">
      {/* Header UI */}
      <div className="w-full bg-white/90 backdrop-blur-md p-1 flex justify-between items-center z-30 shadow-sm border-b border-sky-100 shrink-0">
        <button 
          onClick={onBack}
          className="bg-red-500 text-white px-2 py-0.5 rounded-md font-black shadow-[0_1.5px_0_#b91c1c] active:translate-y-0.5 transition-all text-[12px] uppercase"
        >
          {t.back}
        </button>
        
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1.5">
            <span className="text-lg">🛍️</span>
            <h1 className="text-xl font-black text-sky-600 uppercase tracking-tighter">{t.title}</h1>
          </div>
          <p className="text-[12px] font-bold text-slate-400 uppercase tracking-[0.1em] leading-none">{t.subtitle}</p>
        </div>

        <div className="bg-sky-50 px-3 py-1 rounded-xl border-2 border-sky-200 flex items-center gap-2 shadow-inner">
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-black text-sky-700 uppercase leading-none">{t.unitPrice}</span>
            <span className="text-lg font-black text-sky-600 leading-none">Rp {task.price.toLocaleString('id-ID')}</span>
          </div>
          <span className="text-xl">{selectedItem.emoji}</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col relative overflow-hidden min-h-0">
        {/* Order Card - Moved to Top Right and made more compact */}
        <div className="absolute top-2 right-2 z-40 bg-white/95 p-2 rounded-xl border-2 border-amber-400 shadow-lg w-36 rotate-[1deg] backdrop-blur-sm">
          <h4 className="text-[12px] font-black text-amber-600 uppercase mb-1 border-b border-amber-100 pb-0.5 flex items-center gap-1">
            <span>📝</span> {t.taskTitle}
          </h4>
          <div className="text-[10px] font-bold text-slate-700 leading-tight space-y-1">
            <p className="flex items-start gap-1">
              <span className="text-amber-500">1.</span>
              <span>{t.task1(task.groups)}</span>
            </p>
            <p className="flex items-start gap-1">
              <span className="text-amber-500">2.</span>
              <span>{t.task2(task.perGroup, selectedItem.name)}</span>
            </p>
          </div>
        </div>

        {/* Conveyor Belt Area */}
        <div className="h-20 w-full bg-slate-200 relative mt-1 border-y-4 border-slate-300 overflow-hidden shadow-inner shrink-0">
          <div className="absolute inset-0 opacity-10 bg-[repeating-linear-gradient(90deg,transparent,transparent_40px,#000_40px,#000_80px)] animate-[moveBelt_10s_linear_infinite]" />
          
          <style>{`
            @keyframes moveBelt {
              from { transform: translateX(0); }
              to { transform: translateX(80px); }
            }
          `}</style>

          <AnimatePresence>
            {beltItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ x: -100, top: '50%', y: '-50%' }}
                animate={{ x: ['-20vw', '40vw', '60vw', '120vw'], top: '50%', y: '-50%' }}
                transition={{ 
                  times: [0, 0.3, 0.7, 1],
                  duration: item.speed, 
                  ease: "linear" 
                }}
                exit={{ scale: 0, opacity: 0 }}
                onClick={() => handleScan(item)}
                className="absolute cursor-pointer hover:scale-110 transition-transform z-20"
              >
                <div className="bg-white p-2 rounded-xl shadow-lg border-2 border-slate-100 flex items-center justify-center">
                  <span className="text-3xl drop-shadow-sm">{item.emoji}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-red-500/20 blur-sm z-10" />
          <div id="scanner-line" className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-red-500 z-10 transition-all duration-75" />
        </div>

        <div className="flex-1 flex flex-col p-1 gap-1 relative min-h-0">
          {/* Main Interaction Area */}
          <div className="flex-1 flex flex-row items-center justify-between relative min-h-0 px-2">
            
            {/* Left: Bag Dispenser (Interactive) */}
            <div className="flex flex-col items-center gap-1 z-20">
              <span className="text-[9px] font-black text-amber-600 uppercase tracking-widest">{t.dragBag}</span>
              <div className="relative w-16 h-20">
                {Array(Math.max(0, task.groups - preparedBagsCount)).fill(0).map((_, i) => (
                  <motion.div
                    key={i}
                    drag={i === 0 && !isBagInPlace}
                    dragSnapToOrigin
                    onDragEnd={handleBagDragEnd}
                    className={`absolute inset-0 bg-amber-100 border-2 border-amber-600 rounded-b-xl shadow-md cursor-grab active:cursor-grabbing transition-opacity ${i === 0 && !isBagInPlace ? 'opacity-100' : 'opacity-40'}`}
                    style={{ top: i * -3, left: i * 1.5, zIndex: 10 - i }}
                  >
                    <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-6 h-5 border-2 border-amber-700 rounded-t-full" />
                  </motion.div>
                ))}
                {preparedBagsCount >= task.groups && (
                  <div className="absolute inset-0 flex items-center justify-center text-emerald-500 text-2xl">✅</div>
                )}
              </div>
              <span className="text-[10px] font-black text-slate-400">{task.groups - preparedBagsCount} {t.remaining}</span>
            </div>

            {/* Center: Active Bag Drop Zone */}
            <div 
              ref={dropZoneRef}
              className={`relative w-32 h-36 flex items-center justify-center transition-all duration-300 ${!isBagInPlace ? 'border-4 border-dashed border-sky-200 rounded-3xl bg-sky-50/50' : ''}`}
            >
              {!isBagInPlace && !isSuccess && (
                <div className="text-center p-1">
                  <span className="text-xl animate-bounce block">⬇️</span>
                  <span className="text-[9px] font-black text-sky-400 uppercase">{t.dropHere}</span>
                </div>
              )}

              {isBagInPlace && (
                <motion.div 
                  initial={{ scale: 0.8, y: 20 }}
                  animate={{ 
                    scale: isScanning ? [1, 1.05, 1] : 1,
                    rotate: isScanning ? [-2, 2, 0] : 0
                  }}
                  className="w-28 h-32 bg-amber-200 border-x-4 border-b-4 border-amber-600 rounded-b-2xl relative shadow-xl"
                >
                  {/* Bag Handle */}
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-12 h-8 border-4 border-amber-700 rounded-t-full" />
                  
                  {/* Items inside current bag */}
                  <div className="absolute inset-0 flex flex-wrap items-center justify-center p-1.5 gap-0.5">
                    <AnimatePresence>
                      {currentBagItems.map((item) => (
                        <motion.div
                          key={item.id}
                          initial={{ scale: 0, y: -50 }}
                          animate={{ scale: 1, x: item.x * 0.7, y: item.y * 0.7 }}
                          className="text-xl drop-shadow-md"
                        >
                          {selectedItem.emoji}
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  {/* Bag Label */}
                  <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 bg-white/90 px-1.5 py-0.5 rounded-full border-2 border-amber-600 shadow-sm whitespace-nowrap">
                    <span className="text-[9px] font-black text-amber-800 uppercase">
                      {currentBagItems.length} dari {task.perGroup}
                    </span>
                  </div>
                </motion.div>
              )}
            </div>

            <div className="w-12" /> {/* Spacer for balance */}
          </div>

          {/* Bottom: Math Board & Completed Bags */}
          <div className="flex flex-col gap-1 shrink-0 pb-2">
            {/* Math Board */}
            <div className="bg-white rounded-2xl border-2 border-sky-300 p-1.5 shadow-md flex flex-col items-center gap-0.5 w-full mx-auto max-w-[260px]">
              <div className="flex items-center gap-1 flex-wrap justify-center">
                {Array(task.groups).fill(0).map((_, i) => (
                  <React.Fragment key={i}>
                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center font-black text-xs ${i < completedBags.length ? 'bg-sky-500 border-sky-600 text-white shadow-sm' : i === completedBags.length && isBagInPlace ? 'bg-amber-400 border-amber-500 text-white animate-pulse shadow-md' : 'bg-slate-50 border-slate-200 text-slate-300'}`}>
                      {task.perGroup}
                    </div>
                    {i < task.groups - 1 && <span className="text-sky-600 font-black text-xs">+</span>}
                  </React.Fragment>
                ))}
                <span className="text-sky-600 font-black text-xs">=</span>
                <div className={`px-1.5 h-6 rounded-lg border-2 flex items-center justify-center font-black text-sm ${isSuccess ? 'bg-emerald-500 border-emerald-600 text-white shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-300'}`}>
                  {isSuccess ? task.groups * task.perGroup : '?'}
                </div>
              </div>
              
              <div className="w-full border-t border-sky-50 pt-0.5 flex flex-col items-center">
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{t.totalPay}</span>
                <span className="text-xs font-black text-emerald-600 leading-none">
                  {isSuccess 
                    ? `Rp ${(task.groups * task.perGroup * task.price).toLocaleString('id-ID')}` 
                    : 'Rp ...'}
                </span>
              </div>
            </div>

            {/* Completed Bags Checkout */}
            <div className="h-16 flex flex-col bg-white/40 rounded-2xl border-2 border-sky-100 p-1 overflow-x-auto no-scrollbar">
              <div className="flex gap-1.5 justify-center px-2">
                <AnimatePresence>
                  {completedBags.map((count, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, x: -20 }}
                      animate={{ scale: 1, x: 0 }}
                      className="w-8 h-12 bg-amber-100 border-2 border-amber-600 rounded-xl flex flex-col items-center justify-center relative shadow-md shrink-0"
                    >
                      <span className="text-lg">🛍️</span>
                      <span className="text-[9px] font-black text-amber-800">{count}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Success Overlay */}
          <AnimatePresence>
            {isSuccess && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center z-[100] bg-sky-900/80 backdrop-blur-md p-4"
              >
                <motion.div 
                  initial={{ scale: 0.8, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  className="bg-white p-5 rounded-[32px] border-8 border-emerald-400 shadow-2xl flex flex-col items-center text-center w-full max-w-[320px] relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-2 bg-emerald-400" />
                  <span className="text-4xl mb-3">{t.great}</span>
                  
                  <div className="bg-emerald-50 p-3 rounded-2xl border-2 border-emerald-100 mb-3 w-full">
                    <p className="text-emerald-700 font-black text-[12px] uppercase mb-1 tracking-wider">{t.concept}</p>
                    <p className="text-slate-700 font-bold text-sm leading-tight">
                      {t.conceptText(task.groups, task.perGroup, selectedItem.name)}
                    </p>
                  </div>

                  <div className="flex flex-col items-center gap-2 mb-3 w-full bg-slate-50 p-3 rounded-2xl border-2 border-slate-100">
                    <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest">{t.repeatedAdd}</p>
                    <div className="flex items-center gap-1.5 flex-wrap justify-center">
                      {Array(task.groups).fill(0).map((_, i) => (
                        <React.Fragment key={i}>
                          <span className="text-xl font-black text-emerald-600">{task.perGroup}</span>
                          {i < task.groups - 1 && <span className="text-slate-400 font-black">+</span>}
                        </React.Fragment>
                      ))}
                      <span className="text-slate-400 font-black">=</span>
                      <span className="text-2xl font-black text-emerald-600 underline decoration-emerald-200 underline-offset-4">
                        {task.groups * task.perGroup}
                      </span>
                    </div>
                    <div className="w-full border-t border-slate-200 pt-1 mt-1">
                      <p className="text-[12px] font-black text-sky-600">
                        {task.groups} x {task.perGroup} = {task.groups * task.perGroup}
                      </p>
                    </div>
                  </div>

                  <div className="bg-amber-50 p-3 rounded-2xl border-2 border-amber-100 w-full mb-3">
                    <p className="text-amber-700 font-black text-[10px] uppercase mb-1">{t.unitPrice}:</p>
                    <p className="text-lg font-black text-amber-600">
                      {task.groups * task.perGroup} x Rp {task.price.toLocaleString('id-ID')}
                    </p>
                    <p className="text-xl font-black text-orange-600">
                      = Rp {(task.groups * task.perGroup * task.price).toLocaleString('id-ID')}
                    </p>
                  </div>

                  <p className="text-[11px] font-bold text-slate-400 italic">
                    {t.quote}
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
