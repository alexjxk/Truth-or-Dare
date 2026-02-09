import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Player } from '../App';
import { Timer, ArrowLeft } from 'lucide-react';

interface NominationScreenProps {
  players: Player[];
  onComplete: (player: Player) => void;
  onBack: () => void;
  onEndGame: () => void;
}

const PROMPTS = [
  "Who is most likely to start drama? 🎭",
  "Who would survive a zombie apocalypse? 🧟",
  "Who is the biggest flirt? 💘",
  "Who talks the most? 🗣️",
  "Who is most likely to get famous? ⭐",
  "Who is the worst liar? 🤥",
  "Who would you trust with a secret? 🤫",
  "Who is the class clown? 🤡",
  "Who is most likely to go viral? 📱",
  "Who is the biggest risk-taker? 🎲",
];

export function NominationScreen({ players, onComplete, onBack, onEndGame }: NominationScreenProps) {
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const [currentPrompt] = useState(PROMPTS[Math.floor(Math.random() * PROMPTS.length)]);
  const [hasVoted, setHasVoted] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (timeLeft > 0 && !hasVoted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !hasVoted) {
      handleSubmit();
    }
  }, [timeLeft, hasVoted]);

  const handlePlayerSelect = (player: Player) => {
    if (!hasVoted) {
      setSelectedPlayer(player);
      setShowConfirm(true);
    }
  };

  const handleChangeSelection = () => {
    setSelectedPlayer(null);
    setShowConfirm(false);
  };

  const handleSubmit = () => {
    if (!hasVoted) {
      setHasVoted(true);
      const playerToNominate = selectedPlayer || players[Math.floor(Math.random() * players.length)];
      setTimeout(() => {
        onComplete(playerToNominate);
      }, 500);
    }
  };

  const progress = (timeLeft / 15) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-900 to-red-900"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      />

      {/* Timer Ring */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="absolute top-8 right-8 relative z-10"
      >
        <div className="relative w-16 h-16">
          <svg className="transform -rotate-90 w-16 h-16">
            <circle
              cx="32"
              cy="32"
              r="28"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="4"
              fill="none"
            />
            <motion.circle
              cx="32"
              cy="32"
              r="28"
              stroke="url(#gradient)"
              strokeWidth="4"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 28}`}
              strokeDashoffset={`${2 * Math.PI * 28 * (1 - progress / 100)}`}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-black text-lg">{timeLeft}</span>
          </div>
        </div>
      </motion.div>

      {/* Round indicator */}
      <div className="absolute top-8 left-6 right-6 flex items-center justify-between z-10">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </button>
        <button
          onClick={onEndGame}
          className="text-white/60 hover:text-white text-sm font-medium transition-colors"
        >
          ✕ End Game
        </button>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-md">
        {/* Prompt Card */}
        <motion.div
          initial={{ opacity: 0, y: -50, rotateX: 45 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          className="bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 rounded-3xl p-8 shadow-2xl mb-8 text-center relative overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-white/10"
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
          <div className="relative z-10">
            <p className="text-white/80 text-sm font-medium mb-2">
              🎯 Nominate Someone
            </p>
            <h2 className="text-white text-3xl font-black leading-tight">
              {currentPrompt}
            </h2>
          </div>
        </motion.div>

        {/* Anonymous voting indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center gap-2 mb-6 text-pink-300"
        >
          <span className="text-xl">🕵️</span>
          <span className="text-sm font-medium">Your vote is anonymous</span>
        </motion.div>

        {/* Player Selection */}
        <div className="grid grid-cols-2 gap-3">
          <AnimatePresence>
            {players.map((player, index) => (
              <motion.button
                key={player.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handlePlayerSelect(player)}
                disabled={hasVoted}
                className={`relative p-6 rounded-2xl transition-all ${
                  selectedPlayer?.id === player.id
                    ? 'bg-gradient-to-br from-pink-500 to-purple-500 shadow-2xl shadow-pink-500/50'
                    : 'bg-white/10 backdrop-blur-sm border-2 border-white/20 hover:bg-white/20'
                }`}
              >
                <motion.div
                  animate={
                    selectedPlayer?.id === player.id
                      ? {
                          rotate: [0, 10, -10, 10, 0],
                          scale: [1, 1.2, 1],
                        }
                      : {}
                  }
                  transition={{ duration: 0.5 }}
                  className="text-5xl mb-3"
                >
                  {player.avatar}
                </motion.div>
                <p className="text-white font-bold text-lg">{player.name}</p>
                {selectedPlayer?.id === player.id && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-green-500 rounded-full p-2 shadow-lg"
                  >
                    <span className="text-white text-xl">✓</span>
                  </motion.div>
                )}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        {/* Submit Button */}
        {showConfirm && selectedPlayer && !hasVoted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 space-y-3"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              className="w-full bg-white text-purple-900 py-5 px-6 rounded-2xl shadow-xl font-black text-lg"
            >
              Lock In Vote 🔒
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleChangeSelection}
              className="w-full bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white py-3 px-6 rounded-xl font-bold hover:bg-white/20 transition-colors"
            >
              Change Selection
            </motion.button>
          </motion.div>
        )}

        {hasVoted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <div className="w-full bg-green-500 text-white py-5 px-6 rounded-2xl shadow-xl font-black text-lg text-center">
              Vote Submitted! 🎉
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}