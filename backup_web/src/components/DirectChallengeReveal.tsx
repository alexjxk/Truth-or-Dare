import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { DirectChallenge, CustomPrompt } from '../App';
import { CheckCircle, SkipForward } from 'lucide-react';

interface DirectChallengeRevealProps {
  challenge: DirectChallenge | null;
  customPrompt?: CustomPrompt;
  onComplete: () => void;
}

export function DirectChallengeReveal({
  challenge,
  customPrompt,
  onComplete,
}: DirectChallengeRevealProps) {
  const [stage, setStage] = useState<'incoming' | 'reveal' | 'action'>('incoming');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setStage('reveal'), 2000);
    const timer2 = setTimeout(() => setStage('action'), 3500);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const handleComplete = () => {
    setCompleted(true);
    setTimeout(() => {
      onComplete();
    }, 1500);
  };

  const handleSkip = () => {
    onComplete();
  };

  const promptText = customPrompt?.text || challenge?.prompt || '';
  const type = customPrompt?.type || challenge?.type || 'dare';
  const targetPlayer = challenge?.to;
  const fromPlayer = challenge?.from;
  const isRandom = challenge?.isRandom;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background:
            type === 'truth'
              ? [
                  'radial-gradient(circle at 30% 50%, rgba(59, 130, 246, 0.4) 0%, transparent 60%)',
                  'radial-gradient(circle at 70% 50%, rgba(59, 130, 246, 0.4) 0%, transparent 60%)',
                  'radial-gradient(circle at 30% 50%, rgba(59, 130, 246, 0.4) 0%, transparent 60%)',
                ]
              : [
                  'radial-gradient(circle at 30% 50%, rgba(239, 68, 68, 0.4) 0%, transparent 60%)',
                  'radial-gradient(circle at 70% 50%, rgba(239, 68, 68, 0.4) 0%, transparent 60%)',
                  'radial-gradient(circle at 30% 50%, rgba(239, 68, 68, 0.4) 0%, transparent 60%)',
                ],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />

      {stage === 'incoming' && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 10 }}
          className="relative z-10 text-center"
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
            className="text-9xl mb-6"
          >
            📨
          </motion.div>
          <h2 className="text-4xl font-black text-white">
            Incoming Challenge!
          </h2>
        </motion.div>
      )}

      {stage === 'reveal' && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 10 }}
          className="relative z-10 text-center max-w-md"
        >
          {/* Confetti */}
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{
                y: 0,
                x: 0,
                opacity: 1,
                rotate: 0,
              }}
              animate={{
                y: Math.random() * 400 - 200,
                x: Math.random() * 400 - 200,
                opacity: 0,
                rotate: Math.random() * 720,
              }}
              transition={{
                duration: 1.5,
                ease: 'easeOut',
              }}
              className="absolute text-2xl"
              style={{
                left: '50%',
                top: '50%',
              }}
            >
              {['😈', '👀', '🎯', '⚡'][Math.floor(Math.random() * 4)]}
            </motion.div>
          ))}

          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
            className="text-8xl mb-6"
          >
            {targetPlayer?.avatar}
          </motion.div>

          <h2 className="text-4xl font-black text-white mb-4">
            {targetPlayer?.name}
          </h2>

          <p className="text-2xl text-pink-300 font-bold mb-2">
            You've Been Challenged!
          </p>

          {isRandom && (
            <p className="text-pink-200/60 text-sm">
              🎲 Randomly selected
            </p>
          )}

          {fromPlayer && !isRandom && (
            <p className="text-pink-200/60 text-sm">
              Challenged by {fromPlayer.name} {fromPlayer.avatar}
            </p>
          )}
        </motion.div>
      )}

      {stage === 'action' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 10 }}
          className="relative z-10 max-w-md w-full"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-6"
          >
            <div className="text-6xl mb-4">{targetPlayer?.avatar}</div>
            <h2 className="text-3xl font-black text-white">
              {targetPlayer?.name}
            </h2>
          </motion.div>

          {/* Challenge Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, rotateY: -90 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ delay: 0.2, type: 'spring', damping: 15 }}
            className={`bg-gradient-to-br ${
              type === 'truth'
                ? 'from-blue-500 via-blue-600 to-indigo-600'
                : 'from-red-500 via-pink-600 to-purple-600'
            } rounded-3xl p-8 shadow-2xl mb-6 relative overflow-hidden`}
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

            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <span
                  className={`inline-block ${
                    type === 'truth' ? 'bg-blue-400' : 'bg-red-400'
                  } text-white px-4 py-2 rounded-full text-sm font-bold uppercase`}
                >
                  {type}
                </span>
                {isRandom && (
                  <span className="inline-block bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    🎲 RANDOM
                  </span>
                )}
              </div>

              <p className="text-white text-2xl font-black leading-tight">
                {promptText}
              </p>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: completed ? 1 : 1.02 }}
              whileTap={{ scale: completed ? 1 : 0.98 }}
              onClick={handleComplete}
              disabled={completed}
              className={`w-full py-5 px-6 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-2 ${
                completed
                  ? 'bg-green-500 text-white shadow-2xl shadow-green-500/50'
                  : 'bg-white text-purple-900 hover:shadow-xl'
              }`}
            >
              {completed ? (
                <>
                  <CheckCircle className="w-6 h-6" />
                  <span>Completed! 🎉</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-6 h-6" />
                  <span>I Accept! ✓</span>
                </>
              )}
            </motion.button>

            {!completed && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSkip}
                className="w-full bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white py-4 px-6 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
              >
                <SkipForward className="w-5 h-5" />
                <span>Skip (2 left)</span>
              </motion.button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
