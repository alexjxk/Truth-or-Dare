import { motion } from 'motion/react';
import { Player, GameMode } from '../App';
import { Trophy, Flame, Crown, Share2 } from 'lucide-react';

interface EndGameStatsProps {
  players: Player[];
  gameMode: GameMode;
  onPlayAgain: () => void;
}

interface Award {
  title: string;
  icon: string;
  player: Player;
  description: string;
}

export function EndGameStats({ players, gameMode, onPlayAgain }: EndGameStatsProps) {
  // Generate fun awards
  const awards: Award[] = [
    {
      title: 'Most Nominated',
      icon: '👑',
      player: players[0],
      description: 'Main Character Energy',
    },
    {
      title: 'Chaos Instigator',
      icon: '🔥',
      player: players[1] || players[0],
      description: 'Started All The Drama',
    },
    {
      title: 'Truth Seeker',
      icon: '🛡️',
      player: players[2] || players[0],
      description: 'Never Picked Dare',
    },
    {
      title: 'Daredevil',
      icon: '⚡',
      player: players[players.length - 1],
      description: 'No Fear, Only Vibes',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col p-6 py-12 overflow-y-auto">
      {/* Confetti background */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{
            y: -100,
            x: Math.random() * window.innerWidth,
            rotate: 0,
            opacity: 1,
          }}
          animate={{
            y: window.innerHeight + 100,
            rotate: 360,
            opacity: 0,
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
          className="absolute text-2xl pointer-events-none"
        >
          {['🎉', '✨', '🎊', '⭐', '💫', '🏆'][Math.floor(Math.random() * 6)]}
        </motion.div>
      ))}

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 relative z-10"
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
          className="text-7xl mb-4"
        >
          🏆
        </motion.div>
        <h1 className="text-5xl font-black text-white mb-2">Game Over!</h1>
        <p className="text-xl text-pink-300">What a wild ride 🎢</p>
      </motion.div>

      {/* Awards */}
      <div className="relative z-10 w-full max-w-md mx-auto space-y-4 mb-8">
        {awards.map((award, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl"
          >
            <div className="flex items-center gap-4">
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3,
                }}
                className="text-5xl"
              >
                {award.icon}
              </motion.div>
              <div className="flex-1">
                <h3 className="text-white font-black text-lg mb-1">
                  {award.title}
                </h3>
                <p className="text-pink-300 text-sm mb-2">{award.description}</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{award.player.avatar}</span>
                  <span className="text-white font-bold">{award.player.name}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="relative z-10 w-full max-w-md mx-auto bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 mb-8"
      >
        <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
          <Trophy className="w-5 h-5" />
          Game Stats
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-white/80">Total Rounds</span>
            <span className="text-white font-bold">8</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/80">Truths Revealed</span>
            <span className="text-white font-bold">5</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/80">Dares Completed</span>
            <span className="text-white font-bold">3</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/80">Peak Chaos</span>
            <span className="text-white font-bold flex items-center gap-1">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
            </span>
          </div>
        </div>
      </motion.div>

      {/* Shareable Card Preview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        className="relative z-10 w-full max-w-md mx-auto mb-6"
      >
        <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-6 text-center relative overflow-hidden">
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"
          />
          <div className="relative z-10">
            <p className="text-white/80 text-sm mb-2">I just survived</p>
            <h3 className="text-white text-2xl font-black mb-2">
              Truth or Dare
            </h3>
            <p className="text-white/80 text-sm">with {players.length} friends 🎭</p>
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <div className="relative z-10 w-full max-w-md mx-auto space-y-3">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white py-4 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
        >
          <Share2 className="w-5 h-5" />
          <span>Share Results</span>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onPlayAgain}
          className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 text-white py-5 px-6 rounded-2xl shadow-2xl font-black text-lg bg-[length:200%_100%]"
        >
          Play Again 🎮
        </motion.button>
      </div>
    </div>
  );
}