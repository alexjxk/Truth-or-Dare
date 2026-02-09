import { motion } from 'motion/react';
import { Flame, Heart, Flag, Moon, Zap } from 'lucide-react';

interface AdultModeSelectorProps {
  selectedCategory: string | null;
  onCategorySelect: (category: string) => void;
  onBack: () => void;
}

const ADULT_CATEGORIES = [
  {
    id: 'flirt',
    title: 'Flirt Energy',
    icon: Heart,
    emoji: '💘',
    description: 'Romance & attraction vibes',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 'redflags',
    title: 'Red Flags',
    icon: Flag,
    emoji: '🚩',
    description: 'Call out the chaos',
    color: 'from-red-500 to-orange-500',
  },
  {
    id: 'afterhours',
    title: 'After Hours',
    icon: Moon,
    emoji: '🌙',
    description: 'Late night confessions',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    id: 'chaos',
    title: 'Chaos+',
    icon: Zap,
    emoji: '⚡',
    description: 'Maximum intensity',
    color: 'from-yellow-500 to-red-500',
  },
];

export function AdultModeSelector({ selectedCategory, onCategorySelect, onBack }: AdultModeSelectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      onClick={onBack}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-br from-purple-900 to-pink-900 rounded-3xl p-6 max-w-md w-full border border-white/20 shadow-2xl"
      >
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">🔞</div>
          <h2 className="text-2xl font-black text-white mb-2">
            Choose Your Vibe
          </h2>
          <p className="text-pink-200 text-sm">
            19+ Mode Categories
          </p>
        </div>

        <div className="space-y-3 mb-6">
          {ADULT_CATEGORIES.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onCategorySelect(category.id)}
              className={`w-full bg-gradient-to-r ${category.color} rounded-xl p-4 flex items-center gap-3 shadow-lg`}
            >
              <div className="text-3xl">{category.emoji}</div>
              <div className="flex-1 text-left">
                <h3 className="text-white font-black text-lg">{category.title}</h3>
                <p className="text-white/80 text-sm">{category.description}</p>
              </div>
            </motion.button>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBack}
          className="w-full bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white py-3 px-6 rounded-xl font-bold hover:bg-white/20 transition-colors"
        >
          Cancel
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
