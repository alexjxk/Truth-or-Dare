import { motion } from 'motion/react';
import { AgeMode } from '../App';

interface WelcomeScreenProps {
  onAgeSelect: (mode: AgeMode) => void;
}

export function WelcomeScreen({ onAgeSelect }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background shapes */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 bg-pink-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 relative z-10"
      >
        <motion.div
          animate={{
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-8xl mb-4"
        >
          🎭
        </motion.div>
        <h1 className="text-5xl font-black text-white mb-2 tracking-tight">
          Truth or Dare
        </h1>
        <p className="text-xl text-pink-300 font-medium">
          Nominate. Vote. Reveal. 🔥
        </p>
      </motion.div>

      {/* Age selection buttons */}
      <div className="w-full max-w-sm space-y-4 relative z-10">
        <motion.button
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onAgeSelect('under18')}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-6 px-8 rounded-3xl shadow-2xl font-bold text-xl flex items-center justify-center gap-3 hover:shadow-green-500/50 transition-shadow"
        >
          <span className="text-3xl">🟢</span>
          <span>Under 18</span>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onAgeSelect('19plus')}
          className="w-full bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 text-white py-6 px-8 rounded-3xl shadow-2xl font-bold text-xl flex items-center justify-center gap-3 hover:shadow-pink-500/50 transition-shadow"
        >
          <span className="text-3xl">🔞</span>
          <span>19+ Mode</span>
        </motion.button>
      </div>

      {/* Warning text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-pink-200/60 text-sm mt-8 text-center max-w-xs relative z-10"
      >
        Choose your vibe. The game adapts to your group's energy level.
      </motion.p>
    </div>
  );
}
