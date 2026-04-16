import React, { useState, useEffect, useCallback } from 'react';
import { Layout } from './components/Layout';
import { MenuScreen } from './components/MenuScreen';
import { MateriScreen } from './components/MateriScreen';
import { SimulasiScreen } from './components/SimulasiScreen';
import { QuizScreen } from './components/QuizScreen';
import { FunGameScreen } from './components/FunGameScreen';
import { FarmGameScreen } from './components/FarmGameScreen';
import { 
  PlayOptionsModal, 
  LevelSelectModal, 
  InfoModal, 
  ProfileModal,
  RewardModal, 
  WrongModal, 
  WinModal,
  SettingsModal
} from './components/Modals';
import { Screen, Gender, Language } from './types';
import { music } from './lib/music';
import { generateSpeech, dialogs } from './lib/gemini';

export default function App() {
  const [screen, setScreen] = useState<Screen>('menu');
  const [gender, setGender] = useState<Gender>('boy');
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'id';
  });
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [unlockedLevel, setUnlockedLevel] = useState(() => {
    const saved = localStorage.getItem('unlockedLevel');
    return saved ? parseInt(saved) : 1;
  });
  const [nextLevelUnlocked, setNextLevelUnlocked] = useState(false);
  const [rewards, setRewards] = useState<string[]>([]);
  
  // Track visited screens to unlock Quiz
  const [visitedMateri, setVisitedMateri] = useState(() => localStorage.getItem('visitedMateri') === 'true');
  const [visitedFunGame, setVisitedFunGame] = useState(() => localStorage.getItem('visitedFunGame') === 'true');
  const [visitedFarmGame, setVisitedFarmGame] = useState(() => localStorage.getItem('visitedFarmGame') === 'true');
  
  const [boyName, setBoyName] = useState(() => localStorage.getItem('boyName') || 'BUDI');
  const [girlName, setGirlName] = useState(() => localStorage.getItem('girlName') || 'SITI');

  useEffect(() => {
    localStorage.setItem('unlockedLevel', unlockedLevel.toString());
  }, [unlockedLevel]);

  useEffect(() => {
    localStorage.setItem('visitedMateri', visitedMateri.toString());
  }, [visitedMateri]);

  useEffect(() => {
    localStorage.setItem('visitedFunGame', visitedFunGame.toString());
  }, [visitedFunGame]);

  useEffect(() => {
    localStorage.setItem('visitedFarmGame', visitedFarmGame.toString());
  }, [visitedFarmGame]);

  useEffect(() => {
    localStorage.setItem('boyName', boyName);
  }, [boyName]);

  useEffect(() => {
    localStorage.setItem('girlName', girlName);
  }, [girlName]);

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [volume, setVolume] = useState(0.3);
  
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // Modal states
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [currentReward, setCurrentReward] = useState('');

  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const latestRequestId = React.useRef<number>(0);

  const playSfx = useCallback((type: 'click' | 'tring') => {
    if (!isSoundEnabled) return;
    const urls = {
      click: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
      tring: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3'
    };
    
    const audio = new Audio(urls[type]);
    audio.volume = 0.4;
    audio.play().catch(() => {});
  }, [isSoundEnabled]);

  const speak = useCallback(async (_text: any, _overrideGender?: Gender) => {
    // Character voices disabled as per user request
    return;
  }, []);

  const toggleMusic = () => {
    if (isMusicPlaying) {
      music.stop();
    } else {
      if (isSoundEnabled) {
        music.start();
        music.setVolume(volume);
      }
    }
    setIsMusicPlaying(!isMusicPlaying);
  };

  const handleVolumeChange = (v: number) => {
    setVolume(v);
    if (isMusicPlaying) {
      music.setVolume(v);
    }
  };

  const toggleSound = () => {
    const newState = !isSoundEnabled;
    setIsSoundEnabled(newState);
    if (!newState) {
      music.stop();
      window.speechSynthesis.cancel();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    } else if (isMusicPlaying) {
      music.start();
      music.setVolume(volume);
    }
  };

  const handlePlay = () => {
    playSfx('tring');
    speak(dialogs.start_adventure);
    setActiveModal('play-options');
    if (!isMusicPlaying) {
      music.start();
      setIsMusicPlaying(true);
    }
  };

  const handleSelectGender = (g: Gender) => {
    playSfx('click');
    setGender(g);
    speak(g === 'boy' ? dialogs.welcome_boy : dialogs.welcome_girl, g);
  };

  const startQuiz = (lvl: number) => {
    playSfx('tring');
    speak(dialogs.level_start);
    setLevel(lvl);
    setScore(0);
    setRewards([]);
    setScreen('quiz');
    setActiveModal(null);
  };

  return (
    <Layout>
      {screen === 'menu' && (
        <MenuScreen 
          onPlay={handlePlay}
          onShowTarget={() => {
            playSfx('click');
            speak(dialogs.learning_goal);
            setActiveModal('target');
          }}
          onShowProfile={() => {
            playSfx('click');
            speak(dialogs.profile_info);
            setActiveModal('profile');
          }}
          onShowSettings={() => {
            playSfx('click');
            setActiveModal('settings');
          }}
          selectedGender={gender}
          onSelectGender={handleSelectGender}
          playSfx={playSfx}
          language={language}
          boyName={boyName}
          girlName={girlName}
        />
      )}

      {screen === 'materi' && (
        <MateriScreen 
          onBack={() => {
            playSfx('click');
            speak(dialogs.back_to_menu);
            setScreen('menu');
            setActiveModal('play-options');
          }}
          onTrySim={() => {
            playSfx('tring');
            speak(dialogs.try_simulation);
            setScreen('simulasi');
          }}
          speak={speak}
          language={language}
        />
      )}

      {screen === 'simulasi' && (
        <SimulasiScreen 
          onBack={() => {
            playSfx('click');
            speak(dialogs.back_to_menu);
            setScreen('menu');
            setActiveModal('play-options');
          }}
          gender={gender}
          speak={speak}
          playSfx={playSfx}
          language={language}
        />
      )}

      {screen === 'quiz' && (
        <QuizScreen 
          key={`quiz-${level}-${score === 0 ? 'new' : 'retry'}`}
          level={level}
          score={score}
          rewards={rewards}
          gender={gender}
          speak={speak}
          onCorrect={(reward, isFirstTry) => {
            if (isFirstTry) {
              playSfx('tring');
              setScore(s => s + 10);
              setRewards(r => [...r, reward]);
              setCurrentReward(reward);
              setActiveModal('reward');
              speak(dialogs.correct_answer);
            } else {
              playSfx('click');
              speak(language === 'id' ? "Hebat! Akhirnya kamu menemukan jawaban yang benar!" : "Great! You finally found the correct answer!");
            }
            setTimeout(() => setActiveModal(null), 1200);
          }}
          onWrong={() => {
            playSfx('click');
            setActiveModal('wrong');
            speak(dialogs.wrong_answer);
            setTimeout(() => setActiveModal(null), 1200);
          }}
          onFinish={() => {
            setActiveModal('win');
            if (level < 4) {
              if (level === unlockedLevel) {
                setUnlockedLevel(prev => prev + 1);
              }
              setNextLevelUnlocked(true);
            } else {
              setNextLevelUnlocked(false);
            }
            if (score === 50) {
              speak(dialogs.perfect_result);
            } else {
              speak(dialogs.level_complete);
            }
          }}
          onExit={() => {
            playSfx('click');
            speak(language === 'id' ? "Oke, kita pilih level lain ya!" : "Okay, let's choose another level!");
            setScreen('menu');
            setActiveModal('level-select');
          }}
          language={language}
        />
      )}

      {screen === 'fun-game' && (
        <FunGameScreen 
          onBack={() => {
            playSfx('click');
            speak(dialogs.back_to_menu);
            setScreen('menu');
            setActiveModal('play-options');
          }}
          speak={speak}
          playSfx={playSfx}
          language={language}
        />
      )}

      {screen === 'farm-game' && (
        <FarmGameScreen 
          onBack={() => {
            playSfx('click');
            speak(dialogs.back_to_menu);
            setScreen('menu');
            setActiveModal('play-options');
          }}
          gender={gender}
          speak={speak}
          playSfx={playSfx}
          language={language}
        />
      )}

      {/* Modals */}
      <PlayOptionsModal 
        isOpen={activeModal === 'play-options'}
        isQuizLocked={!visitedMateri || !visitedFunGame || !visitedFarmGame}
        onMateri={() => {
          playSfx('tring');
          setScreen('materi');
          setVisitedMateri(true);
          setActiveModal(null);
          speak(dialogs.learn_concept);
        }}
        onQuiz={() => {
          playSfx('tring');
          setActiveModal('level-select');
          speak(dialogs.quiz_challenge);
        }}
        onLockedQuiz={() => {
          playSfx('click');
          speak(language === 'id' ? "Ups! Kotak kuiz masih terkunci. Kamu harus belajar materi, main game seru, dan ke peternakan dulu ya!" : "Oops! The quiz box is still locked. You have to study the lesson, play the fun game, and visit the farm first!");
        }}
        onFunGame={() => {
          playSfx('tring');
          setScreen('fun-game');
          setVisitedFunGame(true);
          setActiveModal(null);
          speak(dialogs.fun_game);
        }}
        onFarmGame={() => {
          playSfx('tring');
          setScreen('farm-game');
          setVisitedFarmGame(true);
          setActiveModal(null);
          speak(language === 'id' ? "Ayo kita ke peternakan dan panggil hewan-hewan lucu!" : "Let's go to the farm and call the cute animals!");
        }}
        onHome={() => {
          playSfx('click');
          speak(dialogs.home_click);
          setActiveModal(null);
        }}
        language={language}
      />

      <LevelSelectModal 
        isOpen={activeModal === 'level-select'}
        unlockedLevel={unlockedLevel}
        onSelect={startQuiz}
        onBack={() => {
          playSfx('click');
          speak(dialogs.back_to_menu);
          setActiveModal('play-options');
        }}
        language={language}
      />

      <InfoModal 
        isOpen={activeModal === 'target'}
        title={language === 'id' ? "TUJUAN BELAJAR" : "LEARNING GOAL"}
        content={language === 'id' ? "Belajar memahami konsep dasar perkalian melalui penjumlahan berulang angka yang sama." : "Learn to understand the basic concept of multiplication through repeated addition of the same numbers."}
        onClose={() => {
          playSfx('click');
          speak(dialogs.close_click);
          setActiveModal(null);
        }}
        color="border-sky-400"
        language={language}
      />

      <ProfileModal 
        isOpen={activeModal === 'profile'}
        onClose={() => {
          playSfx('click');
          speak(dialogs.close_click);
          setActiveModal(null);
        }}
        language={language}
      />

      <SettingsModal 
        isOpen={activeModal === 'settings'}
        onClose={() => {
          playSfx('click');
          setActiveModal(null);
        }}
        volume={volume}
        onVolumeChange={handleVolumeChange}
        isSoundEnabled={isSoundEnabled}
        onToggleSound={toggleSound}
        boyName={boyName}
        onBoyNameChange={setBoyName}
        girlName={girlName}
        onGirlNameChange={setGirlName}
        language={language}
        onLanguageChange={setLanguage}
      />

      <RewardModal isOpen={activeModal === 'reward'} reward={currentReward} language={language} />
      <WrongModal isOpen={activeModal === 'wrong'} language={language} />
      
      <WinModal 
        isOpen={activeModal === 'win'}
        score={score}
        level={level}
        nextLevelUnlocked={nextLevelUnlocked}
        onRestart={() => {
          setActiveModal(null);
          playSfx('tring');
          speak(language === 'id' ? "Ayo kita ulangi level ini! Kamu pasti bisa lebih baik!" : "Let's repeat this level! You can definitely do better!");
          startQuiz(level);
        }}
        onLevelSelect={() => {
          setActiveModal(null);
          playSfx('click');
          speak(language === 'id' ? "Oke, kita pilih level lain ya!" : "Okay, let's choose another level!");
          setActiveModal('level-select');
        }}
        onNextLevel={() => {
          setActiveModal(null);
          playSfx('tring');
          speak(language === 'id' ? `Ayo lanjut ke level ${level + 1}! Kamu pasti bisa!` : `Let's continue to level ${level + 1}! You can do it!`);
          startQuiz(level + 1);
        }}
        language={language}
      />
    </Layout>
  );
}
