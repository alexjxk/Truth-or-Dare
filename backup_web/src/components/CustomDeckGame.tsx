import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Player, CustomPrompt } from '../App';
import { ArrowLeft, Shuffle } from 'lucide-react';

interface CustomDeckGameProps {
  players: Player[];
  deck: CustomPrompt[];
  onRoundComplete: (player: Player, prompt: CustomPrompt) => void;
  onBack: () => void;
  onEndGame: () => void;
}

export function CustomDeckGame({ players, deck, onRoundComplete, onBack, onEndGame }: CustomDeckGameProps) {
  const [isRevealing, setIsRevealing] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [selectedPrompt, setSelectedPrompt] = useState<CustomPrompt | null>(null);
  const [revealStage, setRevealStage] = useState<'player' | 'prompt' | 'complete'>('player');

  const handleShuffle = () => {
    setIsRevealing(true);
    setRevealStage('player');

    // Randomly select player
    setTimeout(() => {
      const randomPlayer = players[Math.floor(Math.random() * players.length)];
      setSelectedPlayer(randomPlayer);
      setRevealStage('prompt');
    }, 1500);

    // Randomly select prompt
    setTimeout(() => {
      const randomPrompt = deck[Math.floor(Math.random() * deck.length)];
      setSelectedPrompt(randomPrompt);
      setRevealStage('complete');
    }, 3000);
  };

  const handleContinue = () => {
    if (selectedPlayer && selectedPrompt) {
      onRoundComplete(selectedPlayer, selectedPrompt);
    }
  };

  const handleReset = () => {
    setIsRevealing(false);
    setSelectedPlayer(null);
    setSelectedPrompt(null);
    setRevealStage('player');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(236, 72, 153, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)',
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
      />

      {/* Header */}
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

      {!isRevealing ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 text-center max-w-md"
        >
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="text-8xl mb-6"
          >
            🃏
          </motion.div>

          <h1 className="text-4xl font-black text-white mb-4">
            Custom Deck Mode
          </h1>
          <p className="text-pink-300 text-lg mb-8">
            Tap to randomly assign a challenge
          </p>

          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 mb-8">
            <div className="flex justify-around">
              <div className="text-center">
                <p className="text-white/60 text-sm mb-1">Deck Size</p>
                <p className="text-white text-3xl font-black">{deck.length}</p>
              </div>
              <div className="text-center">
                <p className="text-white/60 text-sm mb-1">Players</p>
                <p className="text-white text-3xl font-black">{players.length}</p>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleShuffle}
            className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white py-6 px-8 rounded-2xl shadow-2xl font-black text-xl flex items-center justify-center gap-3"
          >
            <Shuffle className="w-6 h-6" />
            <span>Shuffle & Assign</span>
          </motion.button>
        </motion.div>
      ) : (
        <div className="relative z-10 text-center max-w-md w-full">
          {revealStage === 'player' && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 12 }}
            >
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="text-8xl mb-6"
              >
                🎲
              </motion.div>
              <h2 className="text-3xl font-black text-white">
                Choosing a player...
              </h2>
            </motion.div>
          )}

          {revealStage === 'prompt' && selectedPlayer && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 10 }}
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                }}
                className="text-8xl mb-6"
              >
                {selectedPlayer.avatar}
              </motion.div>
              <h2 className="text-4xl font-black text-white mb-4">
                {selectedPlayer.name}
              </h2>
              <p className="text-pink-300 text-xl">
                Picking your challenge...
              </p>
            </motion.div>
          )}

          {revealStage === 'complete' && selectedPlayer && selectedPrompt && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 10 }}
            >
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
                className="text-7xl mb-6"
              >
                {selectedPlayer.avatar}
              </motion.div>

              <h2 className="text-3xl font-black text-white mb-6">
                {selectedPlayer.name}
              </h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className={`bg-gradient-to-br ${
                  selectedPrompt.type === 'truth'
                    ? 'from-blue-500 to-indigo-600'
                    : 'from-red-500 to-pink-600'
                } rounded-3xl p-8 mb-6 shadow-2xl`}
              >
                <div className="text-5xl mb-4">
                  {selectedPrompt.type === 'truth' ? '🛡️' : '🔥'}
                </div>
                <span
                  className={`inline-block ${
                    selectedPrompt.type === 'truth' ? 'bg-blue-400' : 'bg-red-400'
                  } text-white px-4 py-2 rounded-full text-sm font-bold uppercase mb-4`}
                >
                  {selectedPrompt.type}
                </span>
                <p className="text-white text-xl font-bold leading-tight">
                  {selectedPrompt.text}
                </p>
              </motion.div>

              <div className="space-y-3">
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleContinue}
                  className="w-full bg-white text-purple-900 py-5 px-6 rounded-2xl shadow-xl font-black text-lg"
                >
                  Do It! ✓
                </motion.button>

                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleReset}
                  className="w-full bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white py-4 px-6 rounded-2xl font-bold hover:bg-white/20 transition-colors"
                >
                  Next Round →
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
