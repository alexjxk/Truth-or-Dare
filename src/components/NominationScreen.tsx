import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import { Player } from '../types';

interface NominationScreenProps {
    players: Player[];
    currentPlayer: Player;
    onNominate: (player: Player) => void;
    roundNumber: number;
    scores: Record<string, number>;
}

export function NominationScreen({
    players,
    currentPlayer,
    onNominate,
    roundNumber,
    scores,
}: NominationScreenProps) {
    // Filter out current player from nomination options
    const nominatablePlayers = players.filter(p => p.id !== currentPlayer.id);

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
            <View className="flex-1 p-6">
                {/* Round indicator */}
                <MotiView
                    from={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex-row items-center justify-center gap-3 mt-8 mb-6"
                >
                    <View className="bg-white/10 px-4 py-2 rounded-full">
                        <Text className="text-white/80 font-bold">Round {roundNumber}</Text>
                    </View>
                </MotiView>

                {/* Current player turn */}
                <MotiView
                    from={{ opacity: 0, translateY: -20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    className="items-center mb-8"
                >
                    <Text className="text-5xl mb-3">{currentPlayer.avatar}</Text>
                    <Text className="text-2xl font-black text-white mb-2">
                        {currentPlayer.name}'s Turn
                    </Text>
                    <Text className="text-pink-300 text-center text-lg">
                        Nominate someone for Truth or Dare! 🎯
                    </Text>
                </MotiView>

                {/* Nomination cards */}
                <View className="gap-4 mb-8">
                    {nominatablePlayers.map((player, index) => (
                        <MotiView
                            key={player.id}
                            from={{ opacity: 0, translateY: 30 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ delay: index * 100, type: 'timing', duration: 400 }}
                        >
                            <TouchableOpacity
                                onPress={() => onNominate(player)}
                                activeOpacity={0.9}
                            >
                                <LinearGradient
                                    colors={['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']}
                                    className="rounded-2xl p-5 flex-row items-center border border-white/20"
                                    style={{
                                        shadowColor: '#ec4899',
                                        shadowOffset: { width: 0, height: 4 },
                                        shadowOpacity: 0.2,
                                        shadowRadius: 8,
                                        elevation: 4,
                                    }}
                                >
                                    <MotiView
                                        from={{ rotate: '0deg' }}
                                        animate={{ rotate: '10deg' }}
                                        transition={{
                                            type: 'timing',
                                            duration: 2000,
                                            loop: true,
                                            delay: index * 200,
                                        }}
                                    >
                                        <Text className="text-5xl mr-4">{player.avatar}</Text>
                                    </MotiView>

                                    <View className="flex-1">
                                        <Text className="text-white font-bold text-lg">
                                            {player.name}
                                        </Text>
                                        <Text className="text-white/60 text-sm">
                                            Score: {scores[player.id] || 0} pts
                                        </Text>
                                    </View>

                                    <View className="bg-pink-500/20 px-4 py-2 rounded-xl">
                                        <Text className="text-pink-300 font-bold">Nominate</Text>
                                    </View>
                                </LinearGradient>
                            </TouchableOpacity>
                        </MotiView>
                    ))}
                </View>

                {/* Scoreboard preview */}
                <MotiView
                    from={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 400 }}
                    className="bg-white/5 rounded-2xl p-4 border border-white/10"
                >
                    <Text className="text-white/60 text-sm mb-3 text-center">🏆 Leaderboard</Text>
                    <View className="flex-row flex-wrap justify-center gap-3">
                        {players
                            .sort((a, b) => (scores[b.id] || 0) - (scores[a.id] || 0))
                            .map((player, index) => (
                                <View key={player.id} className="flex-row items-center gap-1 bg-white/5 px-3 py-1 rounded-full">
                                    <Text className="text-xl">{player.avatar}</Text>
                                    <Text className="text-white/80 text-sm">{scores[player.id] || 0}</Text>
                                </View>
                            ))}
                    </View>
                </MotiView>
            </View>
        </ScrollView>
    );
}
