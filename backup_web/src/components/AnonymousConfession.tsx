import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Player } from '../App';
import { Send, Eye, EyeOff, ArrowLeft } from 'lucide-react';

interface AnonymousConfessionProps {
  players: Player[];
  onComplete: () => void;
  onBack: () => void;
}

interface Confession {
  id: string;
  text: string;
  revealed: boolean;
}

export function AnonymousConfession({ players, onComplete, onBack }: AnonymousConfessionProps) {
  const [step, setStep] = useState<'input' | 'collecting' | 'reveal'>('input');
  const [myConfession, setMyConfession] = useState('');
  const [confessions, setConfessions] = useState<Confession[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const maxLength = 140;

  // Generate mock confessions from other players
  useEffect(() => {
    if (step === 'collecting') {
      const mockConfessions: Confession[] = [
        { id: '1', text: "I've had a crush on someone in this room for months 👀", revealed: false },
        { id: '2', text: "I definitely stalked my ex's Instagram last night...", revealed: false },
        { id: '3', text: "I lied about being sick to skip that party last weekend", revealed: false },
      ];

      if (myConfession.trim()) {
        mockConfessions.push({
          id: 'mine',
          text: myConfession,
          revealed: false,
        });
      }

      // Shuffle
      const shuffled = mockConfessions.sort(() => Math.random() - 0.5);
      setConfessions(shuffled);

      setTimeout(() => {
        setStep('reveal');
      }, 3000);
    }
  }, [step, myConfession]);

  const handleSubmit = () => {
    if (!myConfession.trim() || submitted) return;
    setSubmitted(true);
    setTimeout(() => {
      setStep('collecting');
    }, 500);
  };

  const handleRevealNext = () => {
    if (currentIndex < confessions.length - 1) {
      const newConfessions = [...confessions];
      newConfessions[currentIndex].revealed = true;
      setConfessions(newConfessions);
      setCurrentIndex(currentIndex + 1);
    } else {
      // Last one
      const newConfessions = [...confessions];
      newConfessions[currentIndex].revealed = true;
      setConfessions(newConfessions);
      setTimeout(() => {
        onComplete();
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Mysterious background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      />

      <AnimatePresence mode="wait">
        {step === 'input' && (
          <motion.div
            key="input"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative z-10 w-full max-w-md"
          >
            <div className="text-center mb-8">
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
                🤫
              </motion.div>
              <h1 className="text-4xl font-black text-white mb-3">
                Anonymous Confession
              </h1>
              <p className="text-pink-300 text-lg">
                Share something you've never told anyone
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 mb-6">
              <div className="flex items-center gap-2 mb-4 text-green-400">
                <EyeOff className="w-5 h-5" />
                <span className="text-sm font-medium">100% Anonymous</span>
              </div>

              <textarea
                value={myConfession}
                onChange={(e) => setMyConfession(e.target.value.slice(0, maxLength))}
                placeholder="I've never told anyone that..."
                className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-4 text-white placeholder-white/40 focus:outline-none focus:border-pink-400 transition-colors resize-none text-lg mb-3"
                rows={5}
                autoFocus
              />

              <div className="flex items-center justify-between">
                <span className="text-white/60 text-sm">
                  No one will know it's you
                </span>
                <span className="text-white/60 text-sm">
                  {myConfession.length}/{maxLength}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: myConfession.trim() ? 1.02 : 1 }}
                whileTap={{ scale: myConfession.trim() ? 0.98 : 1 }}
                onClick={handleSubmit}
                disabled={!myConfession.trim() || submitted}
                className={`w-full py-5 px-6 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-2 ${
                  submitted
                    ? 'bg-green-500 text-white shadow-xl'
                    : 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-xl disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                {submitted ? (
                  <>
                    <Eye className="w-5 h-5" />
                    <span>Submitted Anonymously ✓</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Submit Confession</span>
                  </>
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onBack}
                className="w-full bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white py-4 px-6 rounded-xl font-bold hover:bg-white/20 transition-colors"
              >
                Skip This Round
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === 'collecting' && (
          <motion.div
            key="collecting"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="relative z-10 text-center"
          >
            <motion.div
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="text-8xl mb-6"
            >
              🔮
            </motion.div>
            <h2 className="text-3xl font-black text-white mb-3">
              Collecting Confessions...
            </h2>
            <p className="text-pink-300">
              Shuffling for anonymity
            </p>
          </motion.div>
        )}

        {step === 'reveal' && (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative z-10 w-full max-w-md"
          >
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">👀</div>
              <h2 className="text-3xl font-black text-white mb-2">
                Anonymous Confessions
              </h2>
              <p className="text-pink-300">
                {currentIndex + 1} of {confessions.length}
              </p>
            </div>

            {/* Current Confession */}
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, rotateY: -90, scale: 0.8 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              transition={{ type: 'spring', damping: 15 }}
              className="bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 rounded-3xl p-8 shadow-2xl mb-6 relative overflow-hidden"
            >
              <motion.div
                animate={{
                  backgroundPosition: ['0% 0%', '100% 100%'],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
                className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"
              />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <EyeOff className="w-5 h-5 text-white/80" />
                  <span className="text-white/80 text-sm font-medium">
                    Anonymous
                  </span>
                </div>
                <p className="text-white text-2xl font-bold leading-tight">
                  "{confessions[currentIndex]?.text}"
                </p>
              </div>
            </motion.div>

            {/* Previous Confessions */}
            <div className="space-y-2 mb-6 max-h-40 overflow-y-auto">
              {confessions.slice(0, currentIndex).reverse().map((confession, i) => (
                <motion.div
                  key={confession.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 0.5, y: 0 }}
                  className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10"
                >
                  <p className="text-white/60 text-sm line-clamp-2">
                    "{confession.text}"
                  </p>
                </motion.div>
              ))}
            </div>

            {currentIndex < confessions.length - 1 ? (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleRevealNext}
                className="w-full bg-white text-purple-900 py-5 px-6 rounded-2xl shadow-xl font-black text-lg"
              >
                Next Confession →
              </motion.button>
            ) : (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleRevealNext}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-5 px-6 rounded-2xl shadow-xl font-black text-lg"
              >
                Complete Round ✓
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}