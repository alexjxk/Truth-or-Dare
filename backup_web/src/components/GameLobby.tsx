import { motion } from 'motion/react';
import { Player, AgeMode } from '../App';
import { Copy, Check, ArrowLeft, Settings } from 'lucide-react';
import { useState } from 'react';

interface GameLobbyProps {
  players: Player[];
  roomCode: string;
  ageMode: AgeMode;
  onStartGame: () => void;
  onBack: () => void;
  onChangeAgeMode: () => void;
}

export function GameLobby({ players, roomCode, ageMode, onStartGame, onBack, onChangeAgeMode }: GameLobbyProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleStartGame = () => {
    if (players.length < 2) return;
    onStartGame();
  };

  const isHost = players[0]?.isHost;

  return (
    <div className="min-h-screen flex flex-col p-6">
      {/* Back button */}
      <div className="flex items-center justify-between mb-8 mt-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Leave Lobby</span>
        </button>
        <button
          onClick={onChangeAgeMode}
          className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
        >
          <Settings className="w-5 h-5" />
          <span className="font-medium">Change Mode</span>
        </button>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-3 rounded-full mb-4 cursor-pointer hover:bg-white/20 transition-colors" onClick={onChangeAgeMode}>
          <div className="text-2xl">
            {ageMode === 'under18' ? '🟢' : '🔞'}
          </div>
          <span className="text-white/80 font-medium">
            {ageMode === 'under18' ? 'Fun Mode' : 'Spicy Mode'}
          </span>
          <Settings className="w-4 h-4 text-white/60" />
        </div>

        <h1 className="text-4xl font-black text-white mb-4">
          Game Lobby
        </h1>

        {/* Room Code */}
        <div className="flex items-center justify-center gap-3">
          <div className="bg-white/5 backdrop-blur-xl border-2 border-white/20 rounded-2xl px-6 py-3">
            <p className="text-white/60 text-xs mb-1">Room Code</p>
            <p className="text-white text-2xl font-black tracking-widest">
              {roomCode}
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCopyCode}
            className="bg-white/10 backdrop-blur-sm p-4 rounded-xl hover:bg-white/20 transition-colors"
          >
            {copied ? (
              <Check className="w-5 h-5 text-green-400" />
            ) : (
              <Copy className="w-5 h-5 text-white" />
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* Players List */}
      <div className="flex-1 mb-8">
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold text-lg">
              Players ({players.length})
            </h2>
            <div className="text-sm text-white/60">
              Waiting for host...
            </div>
          </div>

          <div className="space-y-3">
            {players.map((player, index) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 rounded-2xl p-4 flex items-center gap-4"
              >
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                  className="text-4xl"
                >
                  {player.avatar}
                </motion.div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-white font-bold">{player.name}</p>
                    {player.isHost && (
                      <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                        👑 HOST
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Placeholder for more players */}
            {players.length < 4 && (
              <motion.div
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="bg-white/5 border-2 border-dashed border-white/20 rounded-2xl p-4 flex items-center justify-center gap-2 text-white/40"
              >
                <span className="text-2xl">👥</span>
                <span>Waiting for players...</span>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Start Game Button */}
      {isHost && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleStartGame}
          disabled={players.length < 2}
          className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 text-white py-5 px-6 rounded-2xl shadow-2xl font-black text-xl disabled:opacity-50 disabled:cursor-not-allowed bg-[length:200%_100%] animate-gradient"
        >
          {players.length < 2 ? 'Need 2+ Players' : 'Start Game 🎮'}
        </motion.button>
      )}

      {!isHost && (
        <div className="text-center">
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
            className="text-white/60 font-medium"
          >
            Waiting for host to start...
          </motion.div>
        </div>
      )}
    </div>
  );
}