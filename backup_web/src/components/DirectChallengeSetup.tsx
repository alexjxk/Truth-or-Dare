import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Player, AgeMode, DirectChallenge } from '../App';
import { ArrowLeft, Target, Shuffle, Send } from 'lucide-react';

interface DirectChallengeSetupProps {
  players: Player[];
  ageMode: AgeMode;
  onChallengeCreated: (challenge: DirectChallenge) => void;
  onBack: () => void;
  onEndGame: () => void;
}

const TRUTH_PROMPTS_U18 = [
  "What's the most embarrassing thing you've ever done?",
  "Who was your first crush?",
  "What's a secret you've never told anyone?",
];

const TRUTH_PROMPTS_19PLUS = [
  "What's your biggest regret?",
  "Have you ever lied to your best friend?",
  "Who here would you date if you had to choose?",
];

const DARE_PROMPTS_U18 = [
  "Do your best impression of someone in the room",
  "Dance with no music for 30 seconds",
  "Speak in an accent for the next 3 rounds",
];

const DARE_PROMPTS_19PLUS = [
  "Text your crush something flirty",
  "Post an embarrassing photo on your story",
  "Do a dramatic reading of your last text conversation",
];

export function DirectChallengeSetup({
  players,
  ageMode,
  onChallengeCreated,
  onBack,
  onEndGame,
}: DirectChallengeSetupProps) {
  const [step, setStep] = useState<'mode' | 'player' | 'type' | 'prompt' | 'preview'>('mode');
  const [targetMode, setTargetMode] = useState<'specific' | 'random' | null>(null);
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [challengeType, setChallengeType] = useState<'truth' | 'dare' | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [useCustom, setUseCustom] = useState(false);

  const currentUser = players[0]; // Assume first player is current user

  const handleModeSelect = (mode: 'specific' | 'random') => {
    setTargetMode(mode);
    if (mode === 'random') {
      // Auto-select random player
      const otherPlayers = players.filter((p) => p.id !== currentUser.id);
      const randomPlayer = otherPlayers[Math.floor(Math.random() * otherPlayers.length)];
      setSelectedPlayer(randomPlayer);
      setStep('type');
    } else {
      setStep('player');
    }
  };

  const handlePlayerSelect = (player: Player) => {
    setSelectedPlayer(player);
    setStep('type');
  };

  const handleTypeSelect = (type: 'truth' | 'dare') => {
    setChallengeType(type);
    setStep('prompt');
  };

  const handlePromptSelect = (prompt: string) => {
    setCustomPrompt(prompt);
    setUseCustom(false);
    setStep('preview');
  };

  const handleCustomPrompt = () => {
    if (!customPrompt.trim()) return;
    setUseCustom(true);
    setStep('preview');
  };

  const handleSend = () => {
    if (!selectedPlayer || !challengeType || !customPrompt) return;

    const challenge: DirectChallenge = {
      from: currentUser,
      to: selectedPlayer,
      type: challengeType,
      prompt: customPrompt,
      isRandom: targetMode === 'random',
    };

    onChallengeCreated(challenge);
  };

  const handleBackStep = () => {
    if (step === 'player') setStep('mode');
    else if (step === 'type') setStep(targetMode === 'random' ? 'mode' : 'player');
    else if (step === 'prompt') setStep('type');
    else if (step === 'preview') setStep('prompt');
  };

  const prompts =
    challengeType === 'truth'
      ? ageMode === 'under18'
        ? TRUTH_PROMPTS_U18
        : TRUTH_PROMPTS_19PLUS
      : ageMode === 'under18'
      ? DARE_PROMPTS_U18
      : DARE_PROMPTS_19PLUS;

  return (
    <div className="min-h-screen flex flex-col p-6 py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={step === 'mode' ? onBack : handleBackStep}
          className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </button>
        <button
          onClick={onEndGame}
          className="text-white/60 hover:text-white text-sm font-medium transition-colors"
        >
          ✕ End Game
        </button>
      </div>

      {/* Progress Indicator */}
      <div className="flex gap-2 mb-8 max-w-md mx-auto w-full">
        {['mode', 'player', 'type', 'prompt', 'preview'].map((s, i) => (
          <div
            key={s}
            className={`flex-1 h-1 rounded-full transition-all ${
              ['mode', 'player', 'type', 'prompt', 'preview'].indexOf(step) >= i
                ? 'bg-pink-500'
                : 'bg-white/20'
            }`}
          />
        ))}
      </div>

      <div className="flex-1 max-w-md mx-auto w-full">
        <AnimatePresence mode="wait">
          {step === 'mode' && (
            <motion.div
              key="mode"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">🎯</div>
                <h2 className="text-3xl font-black text-white mb-2">
                  Who's Getting Challenged?
                </h2>
                <p className="text-pink-300">Pick your target</p>
              </div>

              <div className="space-y-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleModeSelect('specific')}
                  className="w-full bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 shadow-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">🎯</div>
                    <div className="flex-1 text-left">
                      <h3 className="text-white font-black text-xl mb-1">
                        Pick Someone
                      </h3>
                      <p className="text-white/80 text-sm">
                        Target a specific player
                      </p>
                    </div>
                    <Target className="w-6 h-6 text-white" />
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleModeSelect('random')}
                  className="w-full bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 shadow-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">🎲</div>
                    <div className="flex-1 text-left">
                      <h3 className="text-white font-black text-xl mb-1">
                        Random Player
                      </h3>
                      <p className="text-white/80 text-sm">
                        Let fate decide
                      </p>
                    </div>
                    <Shuffle className="w-6 h-6 text-white" />
                  </div>
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 'player' && (
            <motion.div
              key="player"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">👥</div>
                <h2 className="text-3xl font-black text-white mb-2">
                  Pick Your Target
                </h2>
                <p className="text-pink-300">Who will face the challenge?</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {players
                  .filter((p) => p.id !== currentUser.id)
                  .map((player, index) => (
                    <motion.button
                      key={player.id}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handlePlayerSelect(player)}
                      className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-colors"
                    >
                      <div className="text-5xl mb-3">{player.avatar}</div>
                      <p className="text-white font-bold">{player.name}</p>
                    </motion.button>
                  ))}
              </div>
            </motion.div>
          )}

          {step === 'type' && (
            <motion.div
              key="type"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">{selectedPlayer?.avatar}</div>
                <h2 className="text-3xl font-black text-white mb-2">
                  Truth or Dare?
                </h2>
                <p className="text-pink-300">Choose the challenge type</p>
              </div>

              <div className="space-y-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTypeSelect('truth')}
                  className="w-full bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-8 shadow-xl"
                >
                  <div className="text-5xl mb-3">🛡️</div>
                  <h3 className="text-white font-black text-2xl mb-2">Truth</h3>
                  <p className="text-blue-100">Ask them anything</p>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTypeSelect('dare')}
                  className="w-full bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl p-8 shadow-xl"
                >
                  <div className="text-5xl mb-3">🔥</div>
                  <h3 className="text-white font-black text-2xl mb-2">Dare</h3>
                  <p className="text-pink-100">Make them do something</p>
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 'prompt' && (
            <motion.div
              key="prompt"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">
                  {challengeType === 'truth' ? '🛡️' : '🔥'}
                </div>
                <h2 className="text-3xl font-black text-white mb-2">
                  Pick or Write a {challengeType}
                </h2>
              </div>

              <div className="space-y-3 mb-6">
                {prompts.map((prompt, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handlePromptSelect(prompt)}
                    className="w-full bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl p-4 text-left hover:bg-white/20 transition-colors"
                  >
                    <p className="text-white font-medium">{prompt}</p>
                  </motion.button>
                ))}
              </div>

              <div className="border-t-2 border-white/10 pt-6">
                <p className="text-white/60 text-sm mb-3">Or write your own:</p>
                <textarea
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder={`Enter custom ${challengeType}...`}
                  className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-pink-400 transition-colors resize-none mb-3"
                  rows={3}
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCustomPrompt}
                  disabled={!customPrompt.trim()}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 px-6 rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Use Custom Prompt →
                </motion.button>
              </div>
            </motion.div>
          )}

          {step === 'preview' && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <div className="text-center mb-8">
                <div className="text-5xl mb-4">👀</div>
                <h2 className="text-3xl font-black text-white mb-2">
                  Preview Challenge
                </h2>
                <p className="text-pink-300">Ready to send?</p>
              </div>

              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 mb-6">
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
                  <div className="text-3xl">{currentUser.avatar}</div>
                  <div className="flex-1">
                    <p className="text-white/60 text-sm">From</p>
                    <p className="text-white font-bold">{currentUser.name}</p>
                  </div>
                  <div className="text-2xl">→</div>
                  <div className="flex-1 text-right">
                    <p className="text-white/60 text-sm">To</p>
                    <p className="text-white font-bold">{selectedPlayer?.name}</p>
                  </div>
                  <div className="text-3xl">{selectedPlayer?.avatar}</div>
                </div>

                <div
                  className={`bg-gradient-to-br ${
                    challengeType === 'truth'
                      ? 'from-blue-500/20 to-indigo-600/20 border-blue-500/30'
                      : 'from-red-500/20 to-pink-600/20 border-pink-500/30'
                  } border-2 rounded-xl p-5`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">
                      {challengeType === 'truth' ? '🛡️' : '🔥'}
                    </span>
                    <span
                      className={`${
                        challengeType === 'truth'
                          ? 'bg-blue-500 text-white'
                          : 'bg-red-500 text-white'
                      } px-3 py-1 rounded-full text-xs font-bold uppercase`}
                    >
                      {challengeType}
                    </span>
                    {targetMode === 'random' && (
                      <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                        🎲 RANDOM
                      </span>
                    )}
                  </div>
                  <p className="text-white font-medium leading-snug">
                    {customPrompt}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSend}
                  className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 text-white py-5 px-6 rounded-2xl shadow-2xl font-black text-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Challenge 🚀</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setStep('prompt')}
                  className="w-full bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white py-4 px-6 rounded-xl font-bold hover:bg-white/20 transition-colors"
                >
                  Change Prompt
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
