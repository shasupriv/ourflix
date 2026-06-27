import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Award, HelpCircle, RefreshCw, Trophy, Heart, Sparkles, CheckCircle2, AlertCircle, SkipForward } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

import quizData from '../data/quiz.json';

// Real couple photos from the shuffle folder for Memory Card game
const memoryImages = [
  "/shuffle/IMG-20251026-WA0028.jpg",
  "/shuffle/IMG-20251230-WA0025.jpg",
  "/shuffle/IMG-20260627-WA0016.jpg",
  "/shuffle/IMG_20260104_151133_1.jpg",
  "/shuffle/IMG_20260104_151139.jpg",
  "/shuffle/IMG_20260104_151237.jpg",
  "/shuffle/IMG_20260501_112045_071.jpg",
  "/shuffle/Snapchat-1148874785.jpg"
];

// Puzzle uses the real puzzle.jpg from the folder
const puzzleFullImage = "/puzzle.jpg";

export const Games = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('quiz');

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  // ==================== GAME 1: QUIZ STATE ====================
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const handleQuizAnswer = (option) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);

    const isCorrect = option === quizData[quizIndex].answer;
    if (isCorrect) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuiz = () => {
    setShowHint(false);
    setSelectedOption(null);
    setIsAnswered(false);

    if (quizIndex < quizData.length - 1) {
      setQuizIndex((prev) => prev + 1);
    } else {
      setQuizCompleted(true);
      triggerConfetti();
      localStorage.setItem('quiz_completed', 'true');
    }
  };

  const restartQuiz = () => {
    setQuizIndex(0);
    setQuizScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowHint(false);
    setQuizCompleted(false);
  };

  // ==================== GAME 2: MEMORY MATCH STATE ====================
  const [cards, setCards] = useState([]);
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [moves, setMoves] = useState(0);

  const initMemoryGame = () => {
    // Duplicate and shuffle images
    const duplicated = [...memoryImages, ...memoryImages].map((img, idx) => ({
      id: idx,
      url: img,
      isFlipped: false
    }));

    // Fisher-Yates Shuffle
    for (let i = duplicated.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [duplicated[i], duplicated[j]] = [duplicated[j], duplicated[i]];
    }

    setCards(duplicated);
    setFlippedIndices([]);
    setMatchedPairs([]);
    setMoves(0);
  };

  useEffect(() => {
    if (activeTab === 'memory') initMemoryGame();
  }, [activeTab]);

  const handleCardClick = (idx) => {
    if (flippedIndices.length === 2 || matchedPairs.includes(cards[idx].url) || flippedIndices.includes(idx)) return;

    const newFlipped = [...flippedIndices, idx];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      const [firstIdx, secondIdx] = newFlipped;

      if (cards[firstIdx].url === cards[secondIdx].url) {
        setMatchedPairs((prev) => [...prev, cards[firstIdx].url]);
        setFlippedIndices([]);

        if (matchedPairs.length + 1 === memoryImages.length) {
          setTimeout(() => {
            triggerConfetti();
          }, 500);
        }
      } else {
        setTimeout(() => {
          setFlippedIndices([]);
        }, 1000);
      }
    }
  };

  // ==================== GAME 3: PUZZLE STATE ====================
  const [puzzleBoard, setPuzzleBoard] = useState([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [puzzleSolved, setPuzzleSolved] = useState(false);

  const shufflePuzzle = () => {
    let arr = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    do {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    } while (isPuzzleSolvedCheck(arr));

    setPuzzleBoard(arr);
    setSelectedPiece(null);
    setPuzzleSolved(false);
  };

  const isPuzzleSolvedCheck = (board) => {
    return board.every((val, idx) => val === idx);
  };

  useEffect(() => {
    if (activeTab === 'puzzle') shufflePuzzle();
  }, [activeTab]);

  const handlePieceClick = (index) => {
    if (puzzleSolved) return;

    if (selectedPiece === null) {
      setSelectedPiece(index);
    } else {
      const newBoard = [...puzzleBoard];
      const temp = newBoard[selectedPiece];
      newBoard[selectedPiece] = newBoard[index];
      newBoard[index] = temp;

      setPuzzleBoard(newBoard);
      setSelectedPiece(null);

      if (isPuzzleSolvedCheck(newBoard)) {
        setPuzzleSolved(true);
        triggerConfetti();
      }
    }
  };

  return (
    <div className="bg-[#0b0b0b] min-h-screen text-white pt-24 pb-32">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/home')}
            className="flex items-center space-x-2 text-white/60 hover:text-white transition cursor-pointer mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight font-serif">
            Couple Play Room
          </h1>
          <p className="text-white/50 text-sm mt-1">
            Complete the quiz to unlock the secret page containing my birthday final reward.
          </p>
        </div>

        {/* Tab selectors — only 3 games */}
        <div className="flex border-b border-white/10 overflow-x-auto no-scrollbar scroll-smooth mb-10 pb-1">
          {[
            { id: 'quiz', label: 'Love Quiz 📝' },
            { id: 'memory', label: 'Memory Cards 🃏' },
            { id: 'puzzle', label: 'Photo Puzzle 🧩' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-sm md:text-base font-semibold px-5 py-3 border-b-2 whitespace-nowrap cursor-pointer transition ${
                activeTab === tab.id
                  ? 'border-[#E50914] text-white'
                  : 'border-transparent text-white/50 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Game Panels */}
        <div className="glass-panel p-6 md:p-8 rounded-3xl border-white/5 shadow-2xl min-h-[400px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            
            {/* ==================== PANEL 1: QUIZ GAME ==================== */}
            {activeTab === 'quiz' && (
              <motion.div
                key="quiz"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {!quizCompleted ? (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center text-xs md:text-sm text-white/50">
                      <span className="font-semibold uppercase tracking-wider text-rose-400">Question {quizIndex + 1} of {quizData.length}</span>
                      <span>Score: {quizScore} / {quizData.length}</span>
                    </div>

                    <h3 className="text-lg md:text-xl font-bold text-white leading-snug">
                      {quizData[quizIndex].question}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {quizData[quizIndex].options.map((option, idx) => {
                        const isSelected = selectedOption === option;
                        const isCorrectAnswer = option === quizData[quizIndex].answer;
                        
                        let optionStyle = "bg-white/5 border-white/10 text-white hover:bg-white/10";
                        if (isAnswered) {
                          if (isCorrectAnswer) {
                            optionStyle = "bg-emerald-950/40 border-emerald-500/80 text-emerald-300";
                          } else if (isSelected) {
                            optionStyle = "bg-rose-950/40 border-rose-600/80 text-rose-300";
                          } else {
                            optionStyle = "bg-white/5 border-transparent opacity-40";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            disabled={isAnswered}
                            onClick={() => handleQuizAnswer(option)}
                            className={`p-4 rounded-xl text-left border font-semibold text-sm transition cursor-pointer flex items-center justify-between ${optionStyle}`}
                          >
                            <span>{option}</span>
                            {isAnswered && isCorrectAnswer && (
                              <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                            )}
                            {isAnswered && isSelected && !isCorrectAnswer && (
                              <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-white/5 select-none">
                      <button
                        onClick={() => setShowHint(!showHint)}
                        className="text-xs text-rose-400 hover:text-rose-300 flex items-center space-x-1"
                      >
                        <HelpCircle className="w-4 h-4" />
                        <span>{showHint ? 'Hide Hint' : 'Need a hint?'}</span>
                      </button>

                      {isAnswered && (
                        <button
                          onClick={handleNextQuiz}
                          className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-bold px-6 py-2 rounded-xl text-xs md:text-sm shadow-md transition-all cursor-pointer flex items-center space-x-1"
                        >
                          <span>{quizIndex < quizData.length - 1 ? 'Next Question' : 'Finish Quiz'}</span>
                          <SkipForward className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {showHint && (
                      <motion.div
                        className="bg-rose-950/10 border border-rose-900/20 p-4 rounded-xl text-xs md:text-sm text-pink-400/90 leading-relaxed italic"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        💡 Hint: {quizData[quizIndex].hint}
                      </motion.div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-10 space-y-6">
                    {quizScore >= 5 ? (
                      <>
                        <div className="w-20 h-20 bg-gradient-to-tr from-pink-500 to-rose-600 rounded-full flex items-center justify-center mx-auto text-white shadow-lg shadow-rose-500/20">
                          <Heart className="w-10 h-10 animate-pulse fill-white" />
                        </div>
                        <div className="space-y-2">
                          <h2 className="text-2xl md:text-3xl font-extrabold text-white font-serif">i love you the hariinii</h2>
                          <p className="text-white/60 text-sm max-w-md mx-auto">
                            You scored <strong className="text-rose-400">{quizScore} out of {quizData.length}</strong>! Your love score is perfect! ❤️
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-20 h-20 bg-gradient-to-tr from-gray-600 to-stone-700 rounded-full flex items-center justify-center mx-auto text-white shadow-lg">
                          <AlertCircle className="w-10 h-10" />
                        </div>
                        <div className="space-y-2">
                          <h2 className="text-2xl md:text-3xl font-extrabold text-white font-serif">try again hariniii!!</h2>
                          <p className="text-white/60 text-sm max-w-md mx-auto">
                            You scored <strong className="text-rose-400">{quizScore} out of {quizData.length}</strong>. Let's give it another shot!
                          </p>
                        </div>
                      </>
                    )}

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 select-none">
                      <button
                        onClick={restartQuiz}
                        className="w-full sm:w-auto bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white font-extrabold px-8 py-3 rounded-xl shadow-lg transition-transform hover:scale-105"
                      >
                        <RefreshCw className="w-4 h-4 inline mr-2" />
                        <span>Play Again</span>
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* ==================== PANEL 2: MEMORY MATCH GAME ==================== */}
            {activeTab === 'memory' && (
              <motion.div
                key="memory"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6 flex flex-col items-center"
              >
                <div className="w-full flex justify-between items-center text-xs md:text-sm text-white/50 border-b border-white/5 pb-3 select-none">
                  <span className="font-semibold uppercase tracking-wider text-rose-400">Memory Card Match</span>
                  <div className="flex space-x-4">
                    <span>Moves: {moves}</span>
                    <span>Matched: {matchedPairs.length} / {memoryImages.length}</span>
                  </div>
                  <button onClick={initMemoryGame} className="text-white/65 hover:text-white flex items-center space-x-1 cursor-pointer">
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* 4x4 matching cards grid */}
                <div className="grid grid-cols-4 gap-3 w-full max-w-md">
                  {cards.map((card, idx) => {
                    const isFlipped = flippedIndices.includes(idx) || matchedPairs.includes(card.url);
                    const isMatched = matchedPairs.includes(card.url);

                    return (
                      <div
                        key={card.id}
                        onClick={() => handleCardClick(idx)}
                        className={`w-full cursor-pointer relative select-none rounded-xl overflow-hidden aspect-square ${isMatched ? 'ring-2 ring-emerald-500/60' : ''}`}
                        style={{ perspective: '600px' }}
                      >
                        <div
                          className="w-full h-full relative transition-transform duration-500 ease-out"
                          style={{
                            transformStyle: 'preserve-3d',
                            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                          }}
                        >
                          {/* Card Front (face down) */}
                          <div
                            className="absolute inset-0 bg-gradient-to-br from-[#E50914]/20 to-rose-900/30 border border-[#E50914]/30 rounded-xl flex items-center justify-center"
                            style={{ backfaceVisibility: 'hidden' }}
                          >
                            <Heart className="w-7 h-7 text-[#E50914]/70 animate-pulse" />
                          </div>

                          {/* Card Back (contains real photo) */}
                          <div
                            className="absolute inset-0 rounded-xl overflow-hidden border border-white/10"
                            style={{
                              backfaceVisibility: 'hidden',
                              transform: 'rotateY(180deg)'
                            }}
                          >
                            <img src={card.url} alt="memory-card" className="w-full h-full object-cover" />
                            {isMatched && (
                              <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
                                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {matchedPairs.length === memoryImages.length && cards.length > 0 && (
                  <div className="text-center py-4 bg-emerald-950/20 border border-emerald-500/20 px-6 py-4 rounded-2xl max-w-sm mt-4 select-none animate-bounce">
                    <h4 className="text-emerald-400 font-bold text-lg">Amazing, you won! 🎉</h4>
                    <p className="text-white/60 text-xs mt-1">Matched all our photos in {moves} moves!</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* ==================== PANEL 3: SWAP PUZZLE GAME ==================== */}
            {activeTab === 'puzzle' && (
              <motion.div
                key="puzzle"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6 flex flex-col items-center"
              >
                <div className="w-full flex justify-between items-center text-xs md:text-sm text-white/50 border-b border-white/5 pb-3 select-none">
                  <span className="font-semibold uppercase tracking-wider text-rose-400">Photo Swap Puzzle</span>
                  <button onClick={shufflePuzzle} className="text-white/65 hover:text-white flex items-center space-x-1 cursor-pointer">
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Shuffle</span>
                  </button>
                </div>

                {/* 3x3 Puzzle pieces board */}
                <div className="grid grid-cols-3 gap-1 w-full max-w-xs border-2 border-white/10 rounded-xl overflow-hidden shadow-2xl relative">
                  {puzzleBoard.map((val, index) => {
                    const isSelected = selectedPiece === index;
                    const posX = (val % 3) * 50;
                    const posY = Math.floor(val / 3) * 50;

                    return (
                      <div
                        key={index}
                        onClick={() => handlePieceClick(index)}
                        className={`aspect-square w-full cursor-pointer relative transition-all border ${
                          isSelected 
                            ? 'border-rose-500 opacity-80 scale-95 z-10' 
                            : 'border-white/5 hover:border-white/20'
                        }`}
                        style={{
                          backgroundImage: `url(${puzzleFullImage})`,
                          backgroundSize: '300% 300%',
                          backgroundPosition: `${posX}% ${posY}%`
                        }}
                      >
                        {isSelected && (
                          <div className="absolute inset-0 bg-rose-500/10 flex items-center justify-center text-xs font-bold text-rose-400">
                            Selected
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {puzzleSolved ? (
                  <div className="text-center py-3 bg-emerald-950/20 border border-emerald-500/20 px-6 rounded-2xl mt-4 select-none">
                    <h4 className="text-emerald-400 font-bold text-lg">Masterpiece Restored! 💖</h4>
                    <p className="text-white/60 text-xs mt-1">Our memory photo is perfectly aligned.</p>
                  </div>
                ) : (
                  <p className="text-white/50 text-xs italic select-none">
                    Click one piece, then click another to swap their places.
                  </p>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
