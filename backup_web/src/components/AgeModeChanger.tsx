import { motion, AnimatePresence } from 'motion/react';
import { AgeMode } from '../App';
import { X } from 'lucide-react';

interface AgeModeChangerProps {
  currentMode: AgeMode;
  onModeChange: (mode: AgeMode) => void;
  onClose: () => void;
}

export function AgeModeChanger({ currentMode, onModeChange, onClose }: AgeModeChangerProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-br from-purple-900 to-pink-900 rounded-3xl p-8 max-w-md w-full border border-white/20 shadow-2xl relative"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-8">
          <div className="text-6xl mb-4">⚙️</div>
          <h2 className="text-3xl font-black text-white mb-2">
            Change Game Mode
          </h2>
          <p className="text-pink-300">
            Switch between fun and spicy
          </p>
        </div>

        <div className="space-y-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onModeChange('under18')}
            className={`w-full rounded-2xl p-6 border-2 transition-all ${
              currentMode === 'under18'
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 border-green-400 shadow-xl shadow-green-500/30'
                : 'bg-white/5 border-white/20 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="text-5xl">🟢</div>
              <div className="flex-1 text-left">
                <h3 className="text-white font-black text-xl mb-1">
                  Under 18 Mode
                </h3>
                <p className="text-white/80 text-sm">
                  Fun, safe content for everyone
                </p>
              </div>
              {currentMode === 'under18' && (
                <div className="text-white text-2xl">✓</div>
              )}
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onModeChange('19plus')}
            className={`w-full rounded-2xl p-6 border-2 transition-all ${
              currentMode === '19plus'
                ? 'bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 border-pink-400 shadow-xl shadow-pink-500/30'
                : 'bg-white/5 border-white/20 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="text-5xl">🔞</div>
              <div className="flex-1 text-left">
                <h3 className="text-white font-black text-xl mb-1">
                  19+ Spicy Mode
                </h3>
                <p className="text-white/80 text-sm">
                  Adult content & wild challenges
                </p>
              </div>
              {currentMode === '19plus' && (
                <div className="text-white text-2xl">✓</div>
              )}
            </div>
          </motion.button>
        </div>

        <div className="mt-6 bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
          <p className="text-blue-200 text-sm text-center">
            💡 This will change the content for the entire room
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
