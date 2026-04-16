import { GoogleGenAI, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateSpeech(text: string, gender: 'boy' | 'girl'): Promise<string | null> {
  const voiceName = gender === 'boy' ? 'Puck' : 'Kore'; 
  const characterName = gender === 'boy' ? "Budi" : "Siti";
  const personality = gender === 'boy' 
    ? "anak laki-laki kecil yang sangat lincah, pemberani, ceria, dan suka tertawa" 
    : "anak perempuan kecil yang lembut, pintar, sangat ramah, dan ceria";
  
  const prompt = `Kamu adalah ${characterName}, seorang ${personality}. 
  PENTING: Gunakan suara ANAK-ANAK ${gender === 'boy' ? 'laki-laki yang lincah' : 'perempuan yang lembut'}.
  Pastikan suaranya terdengar SANGAT BERSEMANGAT, CERIA, dan BICARA DENGAN TEMPO YANG CEPAT, LINCAH, DAN TIDAK LAMBAT SAMA SEKALI (ANTI SLOMO).
  Suara harus sangat ekspresif, gembira, and penuh energi anak-anak yang sedang bersemangat tinggi.
  Katakan kalimat ini dengan nada yang ${gender === 'boy' ? 'penuh tawa, sangat cepat, lincah, dan sangat bersemangat' : 'ceria, sangat cepat, lincah, manis, dan sangat bersemangat'}: ${text}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      return `data:audio/wav;base64,${base64Audio}`;
    }
  } catch (error: any) {
    if (error?.message?.includes("quota") || error?.status === "RESOURCE_EXHAUSTED") {
      console.warn("Gemini TTS Quota Exceeded. Falling back to browser speech synthesis.");
    } else {
      console.error("TTS Error:", error);
    }
  }
  return null;
}

export const dialogs = {
  welcome_boy: {
    id: "Halo! Aku Budi. Ayo kita belajar perkalian bareng-bareng! Seru lho!",
    en: "Hi! I'm Budi. Let's learn multiplication together! It's fun!"
  },
  welcome_girl: {
    id: "Halo! Aku Siti. Ayo kita belajar perkalian bareng-bareng! Seru lho!",
    en: "Hi! I'm Siti. Let's learn multiplication together! It's fun!"
  },
  start_adventure: {
    id: "Yey! Ayo kita mulai petualangan matematika kita! Pilih menu yang kamu mau ya!",
    en: "Yay! Let's start our math adventure! Choose the menu you want!"
  },
  learn_concept: {
    id: "Di sini kita akan belajar kalau perkalian itu sebenarnya cuma penjumlahan yang diulang-ulang. Gampang kok!",
    en: "Here we'll learn that multiplication is just repeated addition. It's easy!"
  },
  quiz_challenge: {
    id: "Waktunya tantangan! Pilih level yang ingin kamu taklukkan! Semangat ya!",
    en: "Challenge time! Choose the level you want to conquer! Good luck!"
  },
  correct_answer: {
    id: "Horeee! Jawabanmu benar sekali! Kamu pintar!",
    en: "Hooray! Your answer is absolutely correct! You're smart!"
  },
  wrong_answer: {
    id: "Yah, sepertinya kurang tepat. Coba lagi ya, jangan menyerah! Kamu pasti bisa!",
    en: "Oh, it seems incorrect. Try again, don't give up! You can do it!"
  },
  level_complete: {
    id: "Selamat! Kamu berhasil menyelesaikan semua tantangan di level ini! Hebat!",
    en: "Congratulations! You've successfully completed all challenges in this level! Great!"
  },
  learning_goal: {
    id: "Tujuan kita kali ini adalah memahami perkalian melalui penjumlahan yang diulang-ulang. Ayo semangat!",
    en: "Our goal this time is to understand multiplication through repeated addition. Let's go!"
  },
  profile_info: {
    id: "Ini adalah profil dari kakak pembuat game keren ini!",
    en: "This is the profile of the creator of this cool game!"
  },
  perfect_result: {
    id: "Yey! Kamu benar-benar hebat! Semua jawabanmu benar! Kamu juara!",
    en: "Yay! You're truly amazing! All your answers are correct! You're a champion!"
  },
  fun_game: {
    id: "Ayo kita main game seru! Tekan buah atau makanan untuk melihat angkanya ya!",
    en: "Let's play a fun game! Tap the fruit or food to see the numbers!"
  },
  back_to_menu: {
    id: "Oke, kita kembali ke menu utama ya!",
    en: "Okay, let's go back to the main menu!"
  },
  try_simulation: {
    id: "Ayo kita coba simulasinya! Pasti seru!",
    en: "Let's try the simulation! It'll be fun!"
  },
  level_start: {
    id: "Ayo kita mulai tantangannya! Kamu pasti bisa!",
    en: "Let's start the challenge! You can do it!"
  },
  farm_game: {
    id: "Ayo kita ke peternakan! Panggil hewan-hewannya ya!",
    en: "Let's go to the farm! Call the animals!"
  },
  home_click: {
    id: "Siap! Kita kembali ke halaman depan!",
    en: "Ready! We're going back to the front page!"
  },
  close_click: {
    id: "Oke! Sampai jumpa lagi!",
    en: "Okay! See you later!"
  }
};
