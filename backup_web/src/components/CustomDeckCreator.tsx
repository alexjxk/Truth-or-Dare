import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AgeMode, CustomPrompt } from '../App';
import { Plus, Trash2, ArrowLeft, Sparkles } from 'lucide-react';

interface CustomDeckCreatorProps {
  ageMode: AgeMode;
  onDeckCreated: (deck: CustomPrompt[]) => void;
  onBack: () => void;
}

export function CustomDeckCreator({ ageMode, onDeckCreated, onBack }: CustomDeckCreatorProps) {
  const [prompts, setPrompts] = useState<CustomPrompt[]>([]);
  const [newPromptText, setNewPromptText] = useState('');
  const [newPromptType, setNewPromptType] = useState<'truth' | 'dare'>('truth');
  const [showPreview, setShowPreview] = useState(false);

  const handleAddPrompt = () => {
    if (!newPromptText.trim()) return;

    const newPrompt: CustomPrompt = {
      id: String(Date.now()),
      type: newPromptType,
      text: newPromptText.trim(),
    };

    setPrompts([...prompts, newPrompt]);
    setNewPromptText('');
  };

  const handleDeletePrompt = (id: string) => {
    setPrompts(prompts.filter((p) => p.id !== id));
  };

  const handleStartGame = () => {
    if (prompts.length < 3) return;
    if (showPreview) {
      onDeckCreated(prompts);
    } else {
      setShowPreview(true);
    }
  };

  const handleBackFromPreview = () => {
    setShowPreview(false);
  };

  const truthCount = prompts.filter((p) => p.type === 'truth').length;
  const dareCount = prompts.filter((p) => p.type === 'dare').length;

  if (showPreview) {
    return (
      <div className="min-h-screen flex flex-col p-6 py-12">
        {/* Back button */}
        <button
          onClick={handleBackFromPreview}
          className="flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Edit</span>
        </button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-5xl mb-4">🃏</div>
          <h1 className="text-3xl font-black text-white mb-2">
            Preview Your Deck
          </h1>
          <p className="text-pink-300">
            {prompts.length} prompts ready to play
          </p>
        </motion.div>

        {/* Preview Cards */}
        <div className="flex-1 overflow-y-auto mb-6 space-y-3 max-w-md mx-auto w-full">
          <AnimatePresence>
            {prompts.map((prompt, index) => (
              <motion.div
                key={prompt.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`bg-gradient-to-br ${
                  prompt.type === 'truth'
                    ? 'from-blue-500 to-indigo-600'
                    : 'from-red-500 to-pink-600'
                } rounded-2xl p-5 shadow-lg`}
              >
                <div className="flex items-start gap-3">
                  <div className="text-3xl">
                    {prompt.type === 'truth' ? '🛡️' : '🔥'}
                  </div>
                  <div className="flex-1">
                    <span
                      className={`inline-block ${
                        prompt.type === 'truth' ? 'bg-blue-400' : 'bg-red-400'
                      } text-white px-2 py-1 rounded-full text-xs font-bold uppercase mb-2`}
                    >
                      {prompt.type}
                    </span>
                    <p className="text-white font-medium leading-snug">
                      {prompt.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Confirm Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleStartGame}
          className="w-full max-w-md mx-auto bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 text-white py-5 px-6 rounded-2xl shadow-2xl font-black text-lg"
        >
          Start Playing 🎮
        </motion.button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col p-6 py-12">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back to Modes</span>
      </button>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="text-5xl mb-4">🃏</div>
        <h1 className="text-3xl font-black text-white mb-2">
          Create Your Deck
        </h1>
        <p className="text-pink-300">
          Add your own truths & dares
        </p>
      </motion.div>

      {/* Stats */}
      <div className="flex gap-3 mb-6 max-w-md mx-auto w-full">
        <div className="flex-1 bg-blue-500/20 border-2 border-blue-500/30 rounded-xl p-3 text-center">
          <p className="text-blue-300 text-sm font-medium mb-1">Truths</p>
          <p className="text-white text-2xl font-black">{truthCount}</p>
        </div>
        <div className="flex-1 bg-red-500/20 border-2 border-red-500/30 rounded-xl p-3 text-center">
          <p className="text-pink-300 text-sm font-medium mb-1">Dares</p>
          <p className="text-white text-2xl font-black">{dareCount}</p>
        </div>
      </div>

      {/* Input Section */}
      <div className="max-w-md mx-auto w-full mb-6">
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10">
          {/* Type Selector */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setNewPromptType('truth')}
              className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all ${
                newPromptType === 'truth'
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              🛡️ Truth
            </button>
            <button
              onClick={() => setNewPromptType('dare')}
              className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all ${
                newPromptType === 'dare'
                  ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              🔥 Dare
            </button>
          </div>

          {/* Text Input */}
          <textarea
            value={newPromptText}
            onChange={(e) => setNewPromptText(e.target.value)}
            placeholder={`Enter a ${newPromptType}...`}
            className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-pink-400 transition-colors resize-none"
            rows={3}
          />

          {/* Add Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddPrompt}
            disabled={!newPromptText.trim()}
            className="w-full mt-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-3 px-6 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-5 h-5" />
            <span>Add to Deck</span>
          </motion.button>
        </div>
      </div>

      {/* Prompt List */}
      <div className="flex-1 overflow-y-auto mb-6 max-w-md mx-auto w-full">
        {prompts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-5xl mb-4">✨</div>
            <p className="text-white/60">No prompts yet</p>
            <p className="text-white/40 text-sm">Add at least 3 to start</p>
          </motion.div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {prompts.map((prompt) => (
                <motion.div
                  key={prompt.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 flex items-start gap-3 group"
                >
                  <div className="text-2xl">
                    {prompt.type === 'truth' ? '🛡️' : '🔥'}
                  </div>
                  <div className="flex-1">
                    <span
                      className={`inline-block ${
                        prompt.type === 'truth'
                          ? 'bg-blue-500/20 text-blue-300'
                          : 'bg-red-500/20 text-pink-300'
                      } px-2 py-1 rounded-md text-xs font-bold uppercase mb-1`}
                    >
                      {prompt.type}
                    </span>
                    <p className="text-white text-sm leading-snug">{prompt.text}</p>
                  </div>
                  <button
                    onClick={() => handleDeletePrompt(prompt.id)}
                    className="text-white/40 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Start Button */}
      <motion.button
        whileHover={{ scale: prompts.length < 3 ? 1 : 1.02 }}
        whileTap={{ scale: prompts.length < 3 ? 1 : 0.98 }}
        onClick={handleStartGame}
        disabled={prompts.length < 3}
        className="w-full max-w-md mx-auto bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 text-white py-5 px-6 rounded-2xl shadow-2xl font-black text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        <Sparkles className="w-5 h-5" />
        <span>
          {prompts.length < 3
            ? `Add ${3 - prompts.length} more to start`
            : 'Preview Deck'}
        </span>
      </motion.button>
    </div>
  );
}
