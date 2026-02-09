import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { AgeMode } from '../App';
import { Camera, CheckCircle } from 'lucide-react';

interface PromptDisplayProps {
  type: 'truth' | 'dare';
  ageMode: AgeMode;
  onComplete: () => void;
}

const TRUTH_PROMPTS_U18 = [
  "What's the most embarrassing thing you've ever done?",
  "Who was your first crush?",
  "What's a secret you've never told anyone?",
  "What's the worst grade you ever got?",
  "Have you ever cheated on a test?",
];

const TRUTH_PROMPTS_19PLUS = [
  "What's your biggest regret?",
  "Have you ever lied to your best friend?",
  "What's something you did that you're ashamed of?",
  "Who here would you date if you had to choose?",
  "What's the wildest thing you've done at a party?",
];

const DARE_PROMPTS_U18 = [
  "Do your best impression of someone in the room",
  "Dance with no music for 30 seconds",
  "Let someone else post anything on your story",
  "Speak in an accent for the next 3 rounds",
  "Do 20 pushups right now",
];

const DARE_PROMPTS_19PLUS = [
  "Text your crush something flirty",
  "Post an embarrassing photo on your story",
  "Let someone go through your camera roll for 30 seconds",
  "Call your ex (just kidding... unless?)",
  "Do a dramatic reading of your last text conversation",
];

export function PromptDisplay({ type, ageMode, onComplete }: PromptDisplayProps) {
  const [timeLeft, setTimeLeft] = useState(60);
  const [completed, setCompleted] = useState(false);

  const prompts =
    type === 'truth'
      ? ageMode === 'under18'
        ? TRUTH_PROMPTS_U18
        : TRUTH_PROMPTS_19PLUS
      : ageMode === 'under18'
      ? DARE_PROMPTS_U18
      : DARE_PROMPTS_19PLUS;

  const [currentPrompt] = useState(prompts[Math.floor(Math.random() * prompts.length)]);

  useEffect(() => {
    if (timeLeft > 0 && !completed) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, completed]);

  const handleComplete = () => {
    setCompleted(true);
    setTimeout(() => {
      onComplete();
    }, 1500);
  };

  const chaosLevel = Math.floor(Math.random() * 3) + 1;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background based on type */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background:
            type === 'truth'
              ? [
                  'radial-gradient(circle at 0% 0%, rgba(59, 130, 246, 0.4) 0%, transparent 50%)',
                  'radial-gradient(circle at 100% 100%, rgba(59, 130, 246, 0.4) 0%, transparent 50%)',
                  'radial-gradient(circle at 0% 0%, rgba(59, 130, 246, 0.4) 0%, transparent 50%)',
                ]
              : [
                  'radial-gradient(circle at 0% 0%, rgba(239, 68, 68, 0.4) 0%, transparent 50%)',
                  'radial-gradient(circle at 100% 100%, rgba(239, 68, 68, 0.4) 0%, transparent 50%)',
                  'radial-gradient(circle at 0% 0%, rgba(239, 68, 68, 0.4) 0%, transparent 50%)',
                ],
        }}
        transition={{
          duration: chaosLevel * 2,
          repeat: Infinity,
        }}
      />

      {/* Pulsing elements based on chaos level */}
      {Array.from({ length: chaosLevel }).map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-64 h-64 rounded-full blur-3xl ${
            type === 'truth' ? 'bg-blue-500/20' : 'bg-red-500/20'
          }`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Timer */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="relative z-10 mb-8"
      >
        <div className="relative w-24 h-24">
          <svg className="transform -rotate-90 w-24 h-24">
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="6"
              fill="none"
            />
            <motion.circle
              cx="48"
              cy="48"
              r="40"
              stroke={type === 'truth' ? '#3b82f6' : '#ef4444'}
              strokeWidth="6"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 40}`}
              strokeDashoffset={`${2 * Math.PI * 40 * (1 - timeLeft / 60)}`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-black text-2xl">{timeLeft}</span>
          </div>
        </div>
      </motion.div>

      {/* Prompt Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ type: 'spring', damping: 15 }}
        className={`relative z-10 w-full max-w-md bg-gradient-to-br ${
          type === 'truth'
            ? 'from-blue-500 via-blue-600 to-indigo-600'
            : 'from-red-500 via-pink-600 to-purple-600'
        } rounded-3xl p-8 shadow-2xl mb-8`}
      >
        <motion.div
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute -top-4 -right-4 text-5xl"
        >
          {type === 'truth' ? '🛡️' : '🔥'}
        </motion.div>

        <div className="mb-4">
          <span
            className={`inline-block ${
              type === 'truth' ? 'bg-blue-400' : 'bg-red-400'
            } text-white px-4 py-1 rounded-full text-sm font-bold uppercase`}
          >
            {type}
          </span>
        </div>

        <h2 className="text-white text-2xl font-black leading-tight mb-4">
          {currentPrompt}
        </h2>

        <div className="flex items-center gap-2 text-white/80 text-sm">
          <span>Chaos Level:</span>
          <div className="flex gap-1">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i < chaosLevel ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <div className="relative z-10 w-full max-w-md space-y-3">
        {type === 'dare' && !completed && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white py-4 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
          >
            <Camera className="w-5 h-5" />
            <span>Take Proof Photo 📸</span>
          </motion.button>
        )}

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: completed ? 1 : 1.02 }}
          whileTap={{ scale: completed ? 1 : 0.98 }}
          onClick={handleComplete}
          disabled={completed}
          className={`w-full py-5 px-6 rounded-2xl font-black text-lg transition-all ${
            completed
              ? 'bg-green-500 text-white shadow-2xl shadow-green-500/50'
              : 'bg-white text-purple-900 hover:shadow-xl'
          }`}
        >
          {completed ? (
            <span className="flex items-center justify-center gap-2">
              <CheckCircle className="w-6 h-6" />
              Completed! 🎉
            </span>
          ) : (
            `I Did It! ✓`
          )}
        </motion.button>
      </div>

      {/* Skip option */}
      {!completed && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative z-10 mt-4 text-white/60 hover:text-white text-sm font-medium"
        >
          Skip (2 remaining) →
        </motion.button>
      )}
    </div>
  );
}
