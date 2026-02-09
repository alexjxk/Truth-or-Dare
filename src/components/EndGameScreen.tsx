import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import { Player } from '../types';

interface EndGameScreenProps {
    players: Player[];
    scores: Record<string, number>;
    onPlayAgain: () => void;
    onExit: () => void;
}

export function EndGameScreen({ players, scores, onPlayAgain, onExit }: EndGameScreenProps) {
    // Sort players by score
    const rankedPlayers = [...players].sort(
        (a, b) => (scores[b.id] || 0) - (scores[a.id] || 0)
    );

    const winner = rankedPlayers[0];
    const podiumPlayers = rankedPlayers.slice(0, 3);

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
            <View className="flex-1 p-6 items-center">
                {/* Confetti header */}
                <MotiView
                    from={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="items-center mt-12 mb-8"
                >
                    <Text className="text-6xl mb-4">🎉</Text>
                    <Text className="text-4xl font-black text-white text-center mb-2">
                        Game Over!
                    </Text>
                    <Text className="text-pink-300 text-lg">
                        Thanks for playing!
                    </Text>
                </MotiView>

                {/* Winner showcase */}
                <MotiView
                    from={{ opacity: 0, translateY: 30 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ delay: 200 }}
                    className="mb-8 w-full max-w-sm"
                >
                    <LinearGradient
                        colors={['#fbbf24', '#f59e0b', '#d97706']}
                        className="rounded-3xl p-6 items-center"
                        style={{
                            shadowColor: '#fbbf24',
                            shadowOffset: { width: 0, height: 10 },
                            shadowOpacity: 0.5,
                            shadowRadius: 20,
                            elevation: 10,
                        }}
                    >
                        <Text className="text-4xl mb-2">👑</Text>
                        <MotiView
                            from={{ scale: 1 }}
                            animate={{ scale: 1.1 }}
                            transition={{
                                type: 'timing',
                                duration: 1500,
                                loop: true,
                            }}
                        >
                            <Text className="text-7xl mb-3">{winner.avatar}</Text>
                        </MotiView>
                        <Text className="text-white font-black text-2xl mb-1">
                            {winner.name}
                        </Text>
                        <Text className="text-yellow-100 font-bold text-lg">
                            🏆 Winner with {scores[winner.id] || 0} pts!
                        </Text>
                    </LinearGradient>
                </MotiView>

                {/* Podium */}
                <View className="w-full max-w-sm mb-8">
                    <Text className="text-white/60 text-center mb-4 font-medium">
                        Final Standings
                    </Text>
                    <View className="bg-white/5 rounded-2xl p-4 border border-white/10">
                        {rankedPlayers.map((player, index) => (
                            <MotiView
                                key={player.id}
                                from={{ opacity: 0, translateX: -20 }}
                                animate={{ opacity: 1, translateX: 0 }}
                                transition={{ delay: 300 + index * 100 }}
                                className={`flex-row items-center py-3 ${index < rankedPlayers.length - 1 ? 'border-b border-white/10' : ''
                                    }`}
                            >
                                {/* Rank */}
                                <View className="w-10 items-center">
                                    <Text className="text-2xl">
                                        {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}`}
                                    </Text>
                                </View>

                                {/* Player info */}
                                <Text className="text-3xl mx-3">{player.avatar}</Text>
                                <View className="flex-1">
                                    <Text className="text-white font-bold">
                                        {player.name}
                                    </Text>
                                </View>

                                {/* Score */}
                                <View className="bg-white/10 px-3 py-1 rounded-full">
                                    <Text className="text-white font-bold">
                                        {scores[player.id] || 0} pts
                                    </Text>
                                </View>
                            </MotiView>
                        ))}
                    </View>
                </View>

                {/* Action buttons */}
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ delay: 600 }}
                    className="w-full max-w-sm gap-4"
                >
                    <TouchableOpacity onPress={onPlayAgain} activeOpacity={0.9}>
                        <LinearGradient
                            colors={['#ec4899', '#a855f7', '#6366f1']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            className="py-5 px-6 rounded-2xl"
                            style={{
                                shadowColor: '#ec4899',
                                shadowOffset: { width: 0, height: 8 },
                                shadowOpacity: 0.4,
                                shadowRadius: 12,
                                elevation: 8,
                            }}
                        >
                            <Text className="text-white font-black text-xl text-center">
                                🔄 Play Again
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={onExit} activeOpacity={0.9}>
                        <View className="bg-white/10 py-5 px-6 rounded-2xl border border-white/20">
                            <Text className="text-white/80 font-bold text-lg text-center">
                                🏠 Back to Home
                            </Text>
                        </View>
                    </TouchableOpacity>
                </MotiView>
            </View>
        </ScrollView>
    );
}
