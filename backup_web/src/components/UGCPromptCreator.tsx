import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle, Sparkles } from 'lucide-react';
import { AgeMode } from '../App';

interface UGCPromptCreatorProps {
  ageMode: AgeMode;
  onSubmit: (prompt: UGCPrompt) => void;
  onBack: () => void;
}

export interface UGCPrompt {
  id: string;
  type: 'nomination' | 'truth' | 'dare';
  text: string;
  ageGroup: AgeMode;
  intensity: 1 | 2 | 3;
  isPrivate: boolean;
}

export function UGCPromptCreator({ ageMode, onSubmit, onBack }: UGCPromptCreatorProps) {
  const [step, setStep] = useState<'type' | 'intensity' | 'text' | 'privacy' | 'success'>('type');
  const [promptType, setPromptType] = useState<'nomination' | 'truth' | 'dare' | null>(null);
  const [intensity, setIntensity] = useState<1 | 2 | 3>(2);
  const [text, setText] = useState('');
  const [isPrivate, setIsPrivate] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const maxLength = 120;

  const handleTypeSelect = (type: 'nomination' | 'truth' | 'dare') => {
    setPromptType(type);
    setStep('intensity');
  };

  const handleIntensitySelect = (level: 1 | 2 | 3) => {
    setIntensity(level);
    setStep('text');
  };

  const handleTextNext = () => {
    if (text.trim().length < 10) return;
    setStep('privacy');
  };

  const handleSubmit = () => {
    if (!promptType || !text.trim()) return;

    const newPrompt: UGCPrompt = {
      id: String(Date.now()),
      type: promptType,
      text: text.trim(),
      ageGroup: ageMode,
      intensity,
      isPrivate,
    };

    onSubmit(newPrompt);
    setSubmitted(true);
    setStep('success');
    setTimeout(() => {
      onBack();
    }, 2000);
  };

  const handleBackStep = () => {
    if (step === 'intensity') setStep('type');
    else if (step === 'text') setStep('intensity');
    else if (step === 'privacy') setStep('text');
  };

  return (
    <div className="min-h-screen flex flex-col p-6 py-12 relative z-[60]">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={step === 'type' || step === 'success' ? onBack : handleBackStep}
          className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
          disabled={submitted}
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </button>
      </div>

      {/* Progress */}
      {step !== 'success' && (
        <div className="flex gap-2 mb-8 max-w-md mx-auto w-full">
          {['type', 'intensity', 'text', 'privacy'].map((s, i) => (
            <div
              key={s}
              className={`flex-1 h-1 rounded-full transition-all ${
                ['type', 'intensity', 'text', 'privacy'].indexOf(step) >= i
                  ? 'bg-pink-500'
                  : 'bg-white/20'
              }`}
            />
          ))}
        </div>
      )}

      <div className="flex-1 max-w-md mx-auto w-full">
        <AnimatePresence mode="wait">
          {step === 'type' && (
            <motion.div
              key="type"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">✨</div>
                <h2 className="text-3xl font-black text-white mb-2">
                  Create Your Prompt
                </h2>
                <p className="text-pink-300">What type of prompt?</p>
              </div>

              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTypeSelect('nomination')}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 shadow-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">🎯</div>
                    <div className="flex-1 text-left">
                      <h3 className="text-white font-black text-xl mb-1">
                        Nomination
                      </h3>
                      <p className="text-white/80 text-sm">
                        "Who is most likely to..."
                      </p>
                    </div>
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTypeSelect('truth')}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 shadow-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">🛡️</div>
                    <div className="flex-1 text-left">
                      <h3 className="text-white font-black text-xl mb-1">
                        Truth
                      </h3>
                      <p className="text-white/80 text-sm">
                        A question to answer honestly
                      </p>
                    </div>
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTypeSelect('dare')}
                  className="w-full bg-gradient-to-r from-red-500 to-pink-600 rounded-2xl p-6 shadow-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">🔥</div>
                    <div className="flex-1 text-left">
                      <h3 className="text-white font-black text-xl mb-1">
                        Dare
                      </h3>
                      <p className="text-white/80 text-sm">
                        A challenge to complete
                      </p>
                    </div>
                  </div>
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 'intensity' && (
            <motion.div
              key="intensity"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">🌶️</div>
                <h2 className="text-3xl font-black text-white mb-2">
                  Intensity Level
                </h2>
                <p className="text-pink-300">How spicy should it be?</p>
              </div>

              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleIntensitySelect(1)}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-6 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">😊</div>
                    <div className="flex-1 text-left">
                      <h3 className="text-white font-black text-xl">Mild</h3>
                      <p className="text-white/80 text-sm">Safe for everyone</p>
                    </div>
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleIntensitySelect(2)}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">🔥</div>
                    <div className="flex-1 text-left">
                      <h3 className="text-white font-black text-xl">Spicy</h3>
                      <p className="text-white/80 text-sm">Getting interesting</p>
                    </div>
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleIntensitySelect(3)}
                  className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-2xl p-6 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">💀</div>
                    <div className="flex-1 text-left">
                      <h3 className="text-white font-black text-xl">Extreme</h3>
                      <p className="text-white/80 text-sm">No holding back</p>
                    </div>
                  </div>
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 'text' && (
            <motion.div
              key="text"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">✍️</div>
                <h2 className="text-3xl font-black text-white mb-2">
                  Write Your Prompt
                </h2>
                <p className="text-pink-300">Make it fun and memorable</p>
              </div>

              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 mb-6">
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value.slice(0, maxLength))}
                  placeholder={
                    promptType === 'nomination'
                      ? 'Who is most likely to...'
                      : promptType === 'truth'
                      ? 'What is...'
                      : 'Do something...'
                  }
                  className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-4 text-white placeholder-white/40 focus:outline-none focus:border-pink-400 transition-colors resize-none text-lg"
                  rows={5}
                  autoFocus
                />
                <div className="flex items-center justify-between mt-3">
                  <span className="text-white/60 text-sm">
                    Min 10 characters
                  </span>
                  <span
                    className={`text-sm font-bold ${
                      text.length > maxLength * 0.9
                        ? 'text-orange-400'
                        : 'text-white/60'
                    }`}
                  >
                    {text.length}/{maxLength}
                  </span>
                </div>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 mb-6">
                <p className="text-blue-200 text-sm">
                  💡 Keep it fun, respectful, and party-appropriate
                </p>
              </div>

              <motion.button
                whileHover={{ scale: text.trim().length >= 10 ? 1.02 : 1 }}
                whileTap={{ scale: text.trim().length >= 10 ? 0.98 : 1 }}
                onClick={handleTextNext}
                disabled={text.trim().length < 10}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-5 px-6 rounded-2xl shadow-xl font-black text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next →
              </motion.button>
            </motion.div>
          )}

          {step === 'privacy' && (
            <motion.div
              key="privacy"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">🔒</div>
                <h2 className="text-3xl font-black text-white mb-2">
                  Privacy Setting
                </h2>
                <p className="text-pink-300">Who can use this prompt?</p>
              </div>

              <div className="space-y-3 mb-8">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsPrivate(true)}
                  className={`w-full rounded-2xl p-6 border-2 transition-all ${
                    isPrivate
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-pink-500 shadow-xl'
                      : 'bg-white/5 border-white/20 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">🔐</div>
                    <div className="flex-1 text-left">
                      <h3 className="text-white font-black text-xl mb-1">
                        Private
                      </h3>
                      <p className="text-white/80 text-sm">
                        Only for this game session
                      </p>
                    </div>
                    {isPrivate && (
                      <div className="text-white text-2xl">✓</div>
                    )}
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsPrivate(false)}
                  className={`w-full rounded-2xl p-6 border-2 transition-all ${
                    !isPrivate
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 border-cyan-500 shadow-xl'
                      : 'bg-white/5 border-white/20 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">🌍</div>
                    <div className="flex-1 text-left">
                      <h3 className="text-white font-black text-xl mb-1">
                        Community
                      </h3>
                      <p className="text-white/80 text-sm">
                        Share with all players
                      </p>
                    </div>
                    {!isPrivate && (
                      <div className="text-white text-2xl">✓</div>
                    )}
                  </div>
                </motion.button>
              </div>

              {/* Preview */}
              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 mb-6">
                <p className="text-white/60 text-sm mb-3">Preview:</p>
                <div
                  className={`bg-gradient-to-br ${
                    promptType === 'nomination'
                      ? 'from-purple-500/20 to-pink-500/20 border-pink-500/30'
                      : promptType === 'truth'
                      ? 'from-blue-500/20 to-indigo-600/20 border-blue-500/30'
                      : 'from-red-500/20 to-pink-600/20 border-pink-500/30'
                  } border-2 rounded-xl p-5`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">
                      {promptType === 'nomination'
                        ? '🎯'
                        : promptType === 'truth'
                        ? '🛡️'
                        : '🔥'}
                    </span>
                    <span className="bg-white/20 text-white px-3 py-1 rounded-full text-xs font-bold uppercase">
                      {promptType}
                    </span>
                    <div className="flex gap-1">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${
                            i < intensity ? 'bg-orange-400' : 'bg-white/20'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-white font-medium">{text}</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 text-white py-5 px-6 rounded-2xl shadow-2xl font-black text-lg flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>Create Prompt ✨</span>
              </motion.button>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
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
                ✨
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-full font-black text-lg mb-4">
                  <CheckCircle className="w-6 h-6" />
                  <span>Prompt Created!</span>
                </div>
                <p className="text-pink-300">
                  {isPrivate ? 'Added to your game' : 'Added to community'}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}