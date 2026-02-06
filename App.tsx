import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Difficulty, Subject } from './types';
import { FALLBACK_WORDS_BY_SUBJECT, WordData } from './constants';
import { WordDisplay } from './components/WordDisplay';
import { DifficultySelector } from './components/DifficultySelector';
import { GuessForm } from './components/GuessForm';
import { Feedback } from './components/Feedback';
import { NextWordButton } from './components/NextWordButton';
import { SubjectSelector } from './components/SubjectSelector';
import { successSoundData, failureSoundData } from './sounds';
import { TimerBar } from './components/TimerBar';
import { GameTimerDisplay } from './components/GameTimerDisplay';
import { VictoryAnimation } from './components/VictoryAnimation';
import { GoogleGenAI, Type } from "@google/genai";

const TIME_LIMIT_PER_WORD = 30; // 30 seconds per word
const GAME_DURATION_SECONDS = 10 * 60; // 10 minutes for the whole game

const App: React.FC = () => {
  const [subject, setSubject] = useState<Subject>(Subject.IPA);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.EASY);
  
  // Game Data State
  const [gameWords, setGameWords] = useState<WordData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Gameplay State
  const [currentWord, setCurrentWord] = useState<string>('');
  const [currentClue, setCurrentClue] = useState<string>('');
  const [displayedWord, setDisplayedWord] = useState<string>('');
  const [userGuess, setUserGuess] = useState<string>('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [gameState, setGameState] = useState<'start' | 'playing'>('start');
  const [wordTimeLeft, setWordTimeLeft] = useState<number>(TIME_LIMIT_PER_WORD);
  const [gameTimeLeft, setGameTimeLeft] = useState<number>(GAME_DURATION_SECONDS);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [solvedWords, setSolvedWords] = useState<string[]>([]);
  const [madeMistake, setMadeMistake] = useState<boolean>(false);
  const [allWordsCompleted, setAllWordsCompleted] = useState<boolean>(false);

  const successAudio = useMemo(() => new Audio(successSoundData), []);
  const failureAudio = useMemo(() => new Audio(failureSoundData), []);

  const generateMaskedWord = useCallback((word: string, level: Difficulty): string => {
    const chars = word.split('');
    let indicesToRemove: number[] = [];

    switch (level) {
      case Difficulty.EASY:
        const vowels = 'aiueoAIUEO';
        return chars.map(char => vowels.includes(char) ? '_' : char).join('');

      case Difficulty.MEDIUM:
      case Difficulty.HARD:
        const percent = level === Difficulty.MEDIUM ? 0.5 : 0.7;
        const numToRemove = Math.max(1, Math.floor(word.length * percent));
        
        const allIndices = chars.map((_, i) => i);
        // Shuffle indices
        for (let i = allIndices.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [allIndices[i], allIndices[j]] = [allIndices[j], allIndices[i]];
        }
        indicesToRemove = allIndices.slice(0, numToRemove);
        
        return chars.map((char, i) => indicesToRemove.includes(i) ? '_' : char).join('');
      
      default:
        return word;
    }
  }, []);

  const fetchQuestionsFromAI = useCallback(async (selectedSubject: Subject) => {
    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Buatkan 25 kata (word) dan petunjuk (clue) unik untuk anak SD mata pelajaran ${selectedSubject}. 
      Kata harus satu kata saja (tidak boleh frasa). 
      Untuk Bahasa Inggris, clue harus dalam Bahasa Inggris. Untuk pelajaran lain, clue dalam Bahasa Indonesia.
      Pastikan kata-kata bervariasi dan mendidik.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                word: { type: Type.STRING },
                clue: { type: Type.STRING }
              },
              required: ["word", "clue"]
            }
          }
        }
      });

      const generatedData = JSON.parse(response.text || '[]');
      
      if (generatedData && generatedData.length > 0) {
        setGameWords(generatedData);
      } else {
        // Fallback if AI returns empty
        console.warn("AI returned empty, using fallback");
        setGameWords(FALLBACK_WORDS_BY_SUBJECT[selectedSubject]);
      }

    } catch (error) {
      console.error("Error fetching from AI:", error);
      // Fallback on error
      setGameWords(FALLBACK_WORDS_BY_SUBJECT[selectedSubject]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch words when subject changes or game resets
  useEffect(() => {
    // Only fetch if we haven't already fetched for this session context
    // or if we are restarting.
    fetchQuestionsFromAI(subject);
  }, [subject, fetchQuestionsFromAI]);


  const startNewRound = useCallback(() => {
    if (isLoading || gameWords.length === 0) return;

    const unplayedWords = gameWords.filter(data => !solvedWords.includes(data.word));
    
    if (unplayedWords.length === 0) {
      setAllWordsCompleted(true);
      return;
    }

    const newWordData = unplayedWords[Math.floor(Math.random() * unplayedWords.length)];

    setCurrentWord(newWordData.word);
    setCurrentClue(newWordData.clue);
    setDisplayedWord(generateMaskedWord(newWordData.word, difficulty));
    setUserGuess('');
    setIsCorrect(null);
    setShowHint(false);
    setWordTimeLeft(TIME_LIMIT_PER_WORD);
  }, [gameWords, solvedWords, isLoading, difficulty, generateMaskedWord]);

  // Trigger startNewRound when gameWords are ready or after a round
  useEffect(() => {
    if (gameState === 'playing' && !isGameOver && !isLoading && currentWord === '' && gameWords.length > 0) {
      startNewRound();
    }
  }, [gameState, isGameOver, isLoading, currentWord, gameWords, startNewRound]);
  
  // Word Timer (30s)
  useEffect(() => {
    if (gameState !== 'playing' || isCorrect !== null || isGameOver || allWordsCompleted || isLoading) {
      return;
    }
  
    if (wordTimeLeft <= 0) {
      setIsCorrect(false);
      setMadeMistake(true);
      failureAudio.play().catch(error => console.error("Audio play failed:", error));
      return;
    }
  
    const timerId = setInterval(() => {
      setWordTimeLeft(prevTime => prevTime - 1);
    }, 1000);
  
    return () => clearInterval(timerId);
  }, [wordTimeLeft, isCorrect, gameState, failureAudio, isGameOver, allWordsCompleted, isLoading]);

  // Game Timer (10 minutes)
  useEffect(() => {
    if (gameState !== 'playing' || isGameOver || isLoading) {
      return;
    }

    if (gameTimeLeft <= 0) {
      setIsGameOver(true);
      failureAudio.play().catch(error => console.error("Audio play failed:", error));
      return;
    }

    const gameTimerId = setInterval(() => {
      setGameTimeLeft(prevTime => prevTime - 1);
    }, 1000);

    return () => clearInterval(gameTimerId);
  }, [gameTimeLeft, gameState, isGameOver, failureAudio, isLoading]);


  const handleGuessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isGameOver || allWordsCompleted) return;
    if (userGuess.trim().toLowerCase() === currentWord.toLowerCase()) {
      setIsCorrect(true);
      setScore(prevScore => prevScore + 10 + wordTimeLeft); // Add remaining time to score
      setDisplayedWord(currentWord); 
      setSolvedWords(prev => [...new Set([...prev, currentWord])]);
      successAudio.play().catch(error => console.error("Audio play failed:", error));
    } else {
      setIsCorrect(false);
      setMadeMistake(true);
      failureAudio.play().catch(error => console.error("Audio play failed:", error));
    }
  };
  
  const resetGameSession = () => {
    setScore(0);
    setGameTimeLeft(GAME_DURATION_SECONDS);
    setIsGameOver(false);
    setSolvedWords([]);
    setMadeMistake(false);
    setAllWordsCompleted(false);
    setCurrentWord(''); // Clear current word to trigger useEffect hook for new round
    // Note: We don't clear gameWords here because we might want to replay with same batch or fetch new one.
    // If we want new words on every reset, we call fetchQuestionsFromAI again.
  }

  const handleReloadGame = () => {
    resetGameSession();
    fetchQuestionsFromAI(subject); // Re-fetch for a fresh batch
  };

  const handleDifficultyChange = (newDifficulty: Difficulty) => {
    setDifficulty(newDifficulty);
    // Recalculate display word for current word if game is in progress and not correct yet
    if (currentWord && isCorrect === null) {
         setDisplayedWord(generateMaskedWord(currentWord, newDifficulty));
    }
  };
  
  const handleSubjectChange = (newSubject: Subject) => {
    setSubject(newSubject);
    resetGameSession();
    // Fetching will happen automatically via useEffect when subject changes
  };

  const handleStartGame = () => {
    setGameState('playing');
    resetGameSession();
  };

  const handlePlayAgain = () => {
    setGameState('start');
    resetGameSession();
    fetchQuestionsFromAI(subject);
  }

  const toggleHint = () => {
      setShowHint(!showHint);
  };

  const isPerfectGame = !madeMistake && solvedWords.length > 0 && solvedWords.length === gameWords.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-sky-800 flex flex-col items-center justify-center p-4 font-sans text-slate-200">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-300">
            Tebak Kata Edukatif
          </h1>
          <p className="text-lg text-slate-400 mt-2">Lengkapi huruf yang hilang dan asah kosakatamu!</p>
        </header>

        <main className="bg-slate-800/50 backdrop-blur-lg border border-white/10 rounded-2xl shadow-lg p-6 md:p-8 min-h-[500px] flex flex-col justify-center relative">
            {isLoading ? (
               <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800/80 rounded-2xl z-20 backdrop-blur-sm">
                  <div className="w-16 h-16 border-4 border-sky-400 border-t-transparent rounded-full animate-spin mb-4"></div>
                  <p className="text-xl text-sky-300 font-semibold animate-pulse">Sedang mencari soal menarik...</p>
               </div>
            ) : null}

            {gameState === 'start' ? (
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">Selamat Datang!</h2>
                    <p className="text-slate-300 mb-8">Uji pengetahuanmu dengan menebak kata-kata dari berbagai mata pelajaran.</p>
                    <div className="mb-6">
                       <p className="text-sm text-slate-400 mb-2">Pilih Mata Pelajaran Awal:</p>
                       <SubjectSelector selectedSubject={subject} onSelectSubject={handleSubjectChange} />
                    </div>
                    <button 
                        onClick={handleStartGame}
                        disabled={isLoading}
                        className="w-full max-w-xs mx-auto px-6 py-4 bg-sky-600 text-white text-lg font-bold rounded-lg shadow-lg hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Mulai Permainan
                    </button>
                </div>
            ) : isGameOver ? (
                <div className="text-center">
                    {isPerfectGame ? (
                      <>
                        <VictoryAnimation />
                        <h2 className="text-3xl font-bold text-yellow-300 mb-4">Sempurna!</h2>
                        <p className="text-slate-300 mb-2 text-xl">Kamu menjawab semua kata dengan benar!</p>
                      </>
                    ) : (
                      <>
                        <h2 className="text-3xl font-bold text-red-400 mb-4">Waktu Habis!</h2>
                        <p className="text-slate-300 mb-2 text-xl">Permainan telah berakhir.</p>
                      </>
                    )}
                    <p className="text-slate-100 text-4xl font-bold my-4">Skor Akhir: {score}</p>
                     <button 
                        onClick={handlePlayAgain}
                        className="w-full max-w-xs mx-auto px-6 py-4 bg-sky-600 text-white text-lg font-bold rounded-lg shadow-lg hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 transition-transform transform hover:scale-105"
                    >
                        Main Lagi
                    </button>
                </div>
            ) : allWordsCompleted ? (
                 <div className="text-center">
                    <h2 className="text-3xl font-bold text-green-400 mb-4">Luar Biasa!</h2>
                    <p className="text-slate-300 mb-6">Kamu telah menyelesaikan semua kata di sesi ini!</p>
                     <p className="text-slate-100 text-4xl font-bold my-4">Skor Sementara: {score}</p>
                    <div className="flex flex-col items-center justify-center gap-4">
                        <GameTimerDisplay timeLeftInSeconds={gameTimeLeft} />
                        <button 
                            onClick={handleReloadGame}
                            className="px-6 py-3 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-500 transition-colors"
                        >
                            Ambil Soal Baru
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <SubjectSelector selectedSubject={subject} onSelectSubject={handleSubjectChange} />
                    <div className="flex flex-wrap justify-center items-center gap-4 text-center my-4">
                        <div className="inline-block text-2xl font-bold bg-sky-900/50 border border-sky-700 px-6 py-2 rounded-full">
                           Skor: <span className="text-sky-300 tabular-nums">{score}</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <GameTimerDisplay timeLeftInSeconds={gameTimeLeft} />
                           <button 
                              onClick={handleReloadGame} 
                              disabled={isLoading}
                              className="p-2.5 bg-sky-900/50 border border-sky-700 rounded-full text-sky-400 hover:bg-sky-800/70 hover:text-sky-300 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sky-500 disabled:opacity-50"
                              aria-label="Mulai Ulang Permainan"
                              title="Ambil soal baru dan reset skor"
                           >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5m-5-5a9 9 0 112.55 13.05M20 20v-5h-5m5 5a9 9 0 00-2.55-13.05" />
                              </svg>
                           </button>
                        </div>
                    </div>
                    
                    <DifficultySelector selectedDifficulty={difficulty} onSelectDifficulty={handleDifficultyChange} />

                    <TimerBar timeLeft={wordTimeLeft} maxTime={TIME_LIMIT_PER_WORD} />
                    
                    <div className="mt-4 text-center">
                        <p className="text-lg text-slate-300 mb-4 italic max-w-md mx-auto">"{currentClue}"</p>
                        <WordDisplay word={displayedWord} />
                        
                        <div className="mt-4 h-16">
                            <Feedback isCorrect={isCorrect} />
                        </div>

                        {isCorrect === null ? (
                            <GuessForm
                                guess={userGuess}
                                onGuessChange={(e) => setUserGuess(e.target.value)}
                                onSubmit={handleGuessSubmit}
                                isCorrect={isCorrect}
                            />
                        ) : (
                            <NextWordButton onClick={startNewRound} />
                        )}

                        {isCorrect === false && (
                             <button 
                                onClick={startNewRound}
                                className="mt-4 text-sm font-medium text-slate-400 hover:text-white transition-colors duration-200 underline"
                                aria-label="Lewati kata saat ini"
                            >
                                Lewati Kata Ini
                            </button>
                        )}
                        
                        <div className="mt-6 text-sm">
                            <button 
                                onClick={toggleHint}
                                className="text-sky-400 hover:text-sky-300 transition-colors duration-200"
                            >
                                {showHint ? `Sembunyikan Petunjuk` : `Tampilkan Petunjuk`}
                            </button>
                            {showHint && (
                                <p className="mt-2 p-3 bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 rounded-lg">
                                Kata ini memiliki <span className="font-bold">{currentWord.length}</span> huruf.
                                </p>
                            )}
                        </div>
                    </div>
                </>
            )}
        </main>

        <footer className="text-center mt-8 text-slate-400 text-sm">
          <p>&copy; {new Date().getFullYear()} EduGame Kreasi. Dibuat untuk belajar dengan AI.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;