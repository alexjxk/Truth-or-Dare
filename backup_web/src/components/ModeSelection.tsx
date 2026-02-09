import { motion } from 'motion/react';
import { GameMode } from '../App';
import { Users, Layers, Target, Globe, ArrowLeft, MessageSquare } from 'lucide-react';

interface ModeSelectionProps {
  onModeSelect: (mode: GameMode) => void;
  onBack: () => void;
  ageMode?: 'under18' | '19plus';
  adultCategory?: string | null;
}

const BASE_MODES = [
  {
    id: 'nomination' as GameMode,
    title: 'Nomination Mode',
    icon: Users,
    emoji: '🎯',
    description: 'Vote on who fits the prompt',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'customDeck' as GameMode,
    title: 'Custom Deck',
    icon: Layers,
    emoji: '🃏',
    description: 'Create your own truths & dares',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'directChallenge' as GameMode,
    title: 'Direct Challenge',
    icon: Target,
    emoji: '🎲',
    description: 'Challenge specific or random players',
    color: 'from-orange-500 to-red-500',
  },
];

const ADULT_MODE = {
  id: 'confession' as GameMode,
  title: 'Anonymous Confession',
  icon: MessageSquare,
  emoji: '🤫',
  description: 'Share secrets anonymously',
  color: 'from-indigo-500 via-purple-500 to-pink-500',
  adult: true,
};

const ONLINE_MODE = {
  id: 'online' as GameMode,
  title: 'Online Mode',
  icon: Globe,
  emoji: '🌐',
  description: 'Coming Soon',
  color: 'from-green-500 to-emerald-500',
  disabled: true,
};

export function ModeSelection({ onModeSelect, onBack, ageMode, adultCategory }: ModeSelectionProps) {
  const modes = [...BASE_MODES];
  
  // Add adult-only mode for 19+
  if (ageMode === '19plus') {
    modes.push(ADULT_MODE);
  }
  
  modes.push(ONLINE_MODE);

  return (
    <div className="min-h-screen flex flex-col p-6 py-12">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back to Lobby</span>
      </button>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <motion.div
          animate={{
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="text-6xl mb-4"
        >
          🎮
        </motion.div>
        <h1 className="text-4xl font-black text-white mb-3">
          Choose Your Game Mode
        </h1>
        <p className="text-pink-300 text-lg">
          Pick how you want to play
        </p>
        {ageMode === '19plus' && adultCategory && (
          <div className="mt-4 inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 px-4 py-2 rounded-full">
            <span className="text-white font-bold text-sm">
              {adultCategory === 'flirt' && '💘 Flirt Energy'}
              {adultCategory === 'redflags' && '🚩 Red Flags'}
              {adultCategory === 'afterhours' && '🌙 After Hours'}
              {adultCategory === 'chaos' && '⚡ Chaos+'}
            </span>
          </div>
        )}
      </motion.div>

      {/* Mode Cards */}
      <div className="flex-1 max-w-md mx-auto w-full space-y-4">
        {modes.map((mode, index) => (
          <motion.button
            key={mode.id}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={mode.disabled ? {} : { scale: 1.02, rotateZ: index % 2 === 0 ? -1 : 1 }}
            whileTap={mode.disabled ? {} : { scale: 0.98 }}
            onClick={() => !mode.disabled && onModeSelect(mode.id)}
            disabled={mode.disabled}
            className={`w-full bg-gradient-to-br ${mode.color} ${
              mode.disabled ? 'opacity-50 cursor-not-allowed' : ''
            } rounded-3xl p-6 shadow-2xl relative overflow-hidden group`}
          >
            {/* Animated background */}
            {!mode.disabled && (
              <motion.div
                className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors"
                initial={false}
              />
            )}

            {/* Content */}
            <div className="relative z-10 flex items-center gap-4">
              <motion.div
                animate={
                  mode.disabled
                    ? {}
                    : {
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1],
                      }
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3,
                }}
                className="text-5xl"
              >
                {mode.emoji}
              </motion.div>

              <div className="flex-1 text-left">
                <h3 className="text-white font-black text-xl mb-1 flex items-center gap-2">
                  {mode.title}
                  {mode.disabled && (
                    <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                      Soon
                    </span>
                  )}
                  {mode.adult && ageMode === '19plus' && (
                    <span className="text-xs bg-red-500 px-2 py-1 rounded-full">
                      🔞 19+
                    </span>
                  )}
                </h3>
                <p className="text-white/90 text-sm">{mode.description}</p>
              </div>

              <motion.div
                className="text-white/80"
                whileHover={{ x: 5 }}
              >
                →
              </motion.div>
            </div>

            {mode.disabled && (
              <div className="absolute inset-0 backdrop-blur-[2px] bg-black/20" />
            )}
          </motion.button>
        ))}
      </div>

      {/* Info text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-pink-200/60 text-sm mt-8 max-w-md mx-auto mb-20"
      >
        💡 Tip: You can switch modes anytime during the game
      </motion.p>
    </div>
  );
}