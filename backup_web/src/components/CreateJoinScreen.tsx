import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AgeMode } from '../App';
import { ArrowLeft } from 'lucide-react';

interface CreateJoinScreenProps {
  ageMode: AgeMode;
  onCreateRoom: (playerName: string, avatar: string) => void;
  onJoinRoom: (code: string, playerName: string, avatar: string) => void;
  onBack: () => void;
}

const AVATARS = ['😎', '🔥', '💀', '👑', '🎭', '⚡', '💜', '🌟', '🦄', '👻', '🎪', '🎯'];

export function CreateJoinScreen({ ageMode, onCreateRoom, onJoinRoom, onBack }: CreateJoinScreenProps) {
  const [mode, setMode] = useState<'create' | 'join' | null>(null);
  const [playerName, setPlayerName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
  const [roomCode, setRoomCode] = useState('');

  const handleSubmit = () => {
    if (!playerName.trim()) return;
    
    if (mode === 'create') {
      onCreateRoom(playerName, selectedAvatar);
    } else if (mode === 'join' && roomCode.trim()) {
      onJoinRoom(roomCode.toUpperCase(), playerName, selectedAvatar);
    }
  };

  if (!mode) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        {/* Back button */}
        <button
          onClick={onBack}
          className="absolute top-8 left-6 flex items-center gap-2 text-white/60 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </button>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm space-y-4"
        >
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">
              {ageMode === 'under18' ? '🟢' : '🔞'}
            </div>
            <h2 className="text-3xl font-black text-white mb-2">
              Let's Party
            </h2>
            <p className="text-pink-300">
              {ageMode === 'under18' ? 'Fun Mode' : 'Spicy Mode'} Activated
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setMode('create')}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-5 px-6 rounded-2xl shadow-xl font-bold text-lg"
          >
            ✨ Create Room
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setMode('join')}
            className="w-full bg-white/10 backdrop-blur-sm text-white py-5 px-6 rounded-2xl border-2 border-white/20 font-bold text-lg hover:bg-white/20 transition-colors"
          >
            🎯 Join with Code
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <button
          onClick={() => setMode(null)}
          className="text-white/60 hover:text-white mb-6 flex items-center gap-2"
        >
          ← Back
        </button>

        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
          <h2 className="text-2xl font-black text-white mb-6">
            {mode === 'create' ? 'Create Room' : 'Join Room'}
          </h2>

          {mode === 'join' && (
            <div className="mb-6">
              <label className="text-white/80 text-sm font-medium mb-2 block">
                Room Code
              </label>
              <input
                type="text"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                placeholder="ABCD12"
                maxLength={6}
                className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-3 text-white text-center text-2xl font-bold tracking-widest focus:outline-none focus:border-pink-400 transition-colors"
              />
            </div>
          )}

          <div className="mb-6">
            <label className="text-white/80 text-sm font-medium mb-2 block">
              Your Name
            </label>
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="Enter your name"
              className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-pink-400 transition-colors"
            />
          </div>

          <div className="mb-8">
            <label className="text-white/80 text-sm font-medium mb-3 block">
              Pick Your Avatar
            </label>
            <div className="grid grid-cols-6 gap-2">
              {AVATARS.map((avatar) => (
                <motion.button
                  key={avatar}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedAvatar(avatar)}
                  className={`text-3xl p-2 rounded-xl transition-all ${
                    selectedAvatar === avatar
                      ? 'bg-gradient-to-br from-pink-500 to-purple-500 shadow-lg'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                >
                  {avatar}
                </motion.button>
              ))}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSubmit}
            disabled={!playerName.trim() || (mode === 'join' && !roomCode.trim())}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 px-6 rounded-2xl shadow-xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {mode === 'create' ? 'Create Room 🚀' : 'Join Room 🎉'}
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}