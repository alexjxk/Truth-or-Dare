import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Player } from '../App';

interface VoteRevealProps {
  players: Player[];
  winner: Player;
  onComplete: () => void;
}

export function VoteReveal({ players, winner, onComplete }: VoteRevealProps) {
  const [revealStage, setRevealStage] = useState<'drumroll' | 'votes' | 'winner'>('drumroll');
  const [revealedVotes, setRevealedVotes] = useState<number>(0);

  // Generate random votes
  const votes = players.map((player) => ({
    player,
    count: player.id === winner.id ? 3 : Math.floor(Math.random() * 2),
  }));

  useEffect(() => {
    // Drumroll
    const drumrollTimer = setTimeout(() => {
      setRevealStage('votes');
    }, 2000);

    return () => clearTimeout(drumrollTimer);
  }, []);

  useEffect(() => {
    if (revealStage === 'votes' && revealedVotes < votes.length) {
      const timer = setTimeout(() => {
        setRevealedVotes(revealedVotes + 1);
      }, 500);
      return () => clearTimeout(timer);
    } else if (revealStage === 'votes' && revealedVotes === votes.length) {
      const winnerTimer = setTimeout(() => {
        setRevealStage('winner');
      }, 1000);
      return () => clearTimeout(winnerTimer);
    }
  }, [revealStage, revealedVotes, votes.length]);

  useEffect(() => {
    if (revealStage === 'winner') {
      const completeTimer = setTimeout(() => {
        onComplete();
      }, 3000);
      return () => clearTimeout(completeTimer);
    }
  }, [revealStage, onComplete]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(168, 85, 247, 0.4) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(236, 72, 153, 0.4) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 80%, rgba(168, 85, 247, 0.4) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(168, 85, 247, 0.4) 0%, transparent 50%)',
          ],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />

      {revealStage === 'drumroll' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 text-center"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
            }}
            className="text-9xl mb-6"
          >
            🥁
          </motion.div>
          <motion.h2
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
            className="text-4xl font-black text-white"
          >
            Counting Votes...
          </motion.h2>
        </motion.div>
      )}

      {revealStage === 'votes' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative z-10 w-full max-w-md"
        >
          <h2 className="text-3xl font-black text-white text-center mb-8">
            The Results Are In! 📊
          </h2>
          <div className="space-y-3">
            <AnimatePresence>
              {votes.slice(0, revealedVotes).map((vote, index) => (
                <motion.div
                  key={vote.player.id}
                  initial={{ opacity: 0, x: -50, rotateY: -90 }}
                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                  transition={{ type: 'spring', damping: 15 }}
                  className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 flex items-center gap-4 border border-white/20"
                >
                  <div className="text-4xl">{vote.player.avatar}</div>
                  <div className="flex-1">
                    <p className="text-white font-bold text-lg">
                      {vote.player.name}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: vote.count }).map((_, i) => (
                      <motion.span
                        key={i}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="text-2xl"
                      >
                        🔥
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      {revealStage === 'winner' && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 10 }}
          className="relative z-10 text-center"
        >
          {/* Confetti effect */}
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ 
                y: 0, 
                x: 0, 
                opacity: 1,
                rotate: 0,
              }}
              animate={{
                y: Math.random() * 800 - 400,
                x: Math.random() * 600 - 300,
                opacity: 0,
                rotate: Math.random() * 720,
              }}
              transition={{
                duration: 2,
                ease: 'easeOut',
              }}
              className="absolute text-3xl"
              style={{
                left: '50%',
                top: '50%',
              }}
            >
              {['🎉', '✨', '🎊', '⭐', '💫'][Math.floor(Math.random() * 5)]}
            </motion.div>
          ))}

          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
            }}
            className="text-9xl mb-6 relative z-10"
          >
            {winner.avatar}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl font-black text-white mb-4"
          >
            {winner.name}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl text-pink-300 font-bold"
          >
            You're Up! 👀
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-8 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-full font-black text-xl inline-block"
          >
            Get Ready! 🔥
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
