import { useState } from 'react';
import { motion } from 'motion/react';
import { Player } from '../App';
import { Flame, Shield } from 'lucide-react';

interface TruthOrDareChoiceProps {
  player: Player;
  onSelect: (choice: 'truth' | 'dare') => void;
}

export function TruthOrDareChoice({ player, onSelect }: TruthOrDareChoiceProps) {
  const [hoveredChoice, setHoveredChoice] = useState<'truth' | 'dare' | null>(null);
  const [chaosLevel] = useState(Math.floor(Math.random() * 3) + 1); // 1-3

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Dynamic background based on hover */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background:
            hoveredChoice === 'truth'
              ? 'radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 70%)'
              : hoveredChoice === 'dare'
              ? 'radial-gradient(circle at 50% 50%, rgba(239, 68, 68, 0.3) 0%, transparent 70%)'
              : 'radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.2) 0%, transparent 70%)',
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 text-center mb-12"
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="text-7xl mb-4"
        >
          {player.avatar}
        </motion.div>
        <h2 className="text-4xl font-black text-white mb-2">{player.name}</h2>
        <p className="text-xl text-pink-300 font-medium">Make your choice...</p>
      </motion.div>

      {/* Chaos Meter */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 mb-8 bg-white/10 backdrop-blur-xl rounded-full px-6 py-3 border border-white/20"
      >
        <div className="flex items-center gap-3">
          <span className="text-white/80 text-sm font-medium">Chaos Level</span>
          <div className="flex gap-1">
            {Array.from({ length: 3 }).map((_, i) => (
              <Flame
                key={i}
                className={`w-5 h-5 ${
                  i < chaosLevel ? 'text-orange-500 fill-orange-500' : 'text-white/20'
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Choice Buttons */}
      <div className="relative z-10 w-full max-w-md space-y-4">
        <motion.button
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.05, rotateZ: -2 }}
          whileTap={{ scale: 0.95 }}
          onHoverStart={() => setHoveredChoice('truth')}
          onHoverEnd={() => setHoveredChoice(null)}
          onClick={() => onSelect('truth')}
          className="w-full bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 text-white py-8 px-8 rounded-3xl shadow-2xl hover:shadow-blue-500/50 transition-shadow group relative overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-white/20"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.6 }}
          />
          <div className="relative z-10 flex items-center justify-between">
            <div className="text-left flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Shield className="w-8 h-8" />
                <h3 className="text-3xl font-black">Truth</h3>
              </div>
              <p className="text-blue-100 text-sm">Answer honestly... if you dare</p>
            </div>
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="text-4xl"
            >
              🛡️
            </motion.div>
          </div>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.05, rotateZ: 2 }}
          whileTap={{ scale: 0.95 }}
          onHoverStart={() => setHoveredChoice('dare')}
          onHoverEnd={() => setHoveredChoice(null)}
          onClick={() => onSelect('dare')}
          className="w-full bg-gradient-to-br from-red-500 via-pink-600 to-purple-600 text-white py-8 px-8 rounded-3xl shadow-2xl hover:shadow-pink-500/50 transition-shadow group relative overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 bg-white/20"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.6 }}
          />
          <div className="relative z-10 flex items-center justify-between">
            <div className="text-left flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Flame className="w-8 h-8" />
                <h3 className="text-3xl font-black">Dare</h3>
              </div>
              <p className="text-pink-100 text-sm">Do something wild</p>
            </div>
            <motion.div
              animate={{
                rotate: [0, -10, 10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="text-4xl"
            >
              🔥
            </motion.div>
          </div>
        </motion.button>
      </div>

      {/* Skip tokens indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative z-10 mt-8 flex items-center gap-2 text-white/60"
      >
        <span className="text-sm font-medium">Skips remaining:</span>
        <div className="flex gap-1">
          {Array.from({ length: 2 }).map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-white/40"
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
