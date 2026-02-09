import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import { Player, AgeMode } from '../types';
import { getRandomPrompt, Prompt } from '../data/prompts';

interface PromptScreenProps {
    player: Player;
    choiceType: 'truth' | 'dare';
    ageMode: AgeMode;
    onComplete: (completed: boolean) => void;
}

export function PromptScreen({ player, choiceType, ageMode, onComplete }: PromptScreenProps) {
    const [prompt, setPrompt] = useState<Prompt | null>(null);
    const [revealed, setRevealed] = useState(false);

    useEffect(() => {
        // Get a random prompt based on type and age mode
        const newPrompt = getRandomPrompt(
            choiceType,
            ageMode === 'under18' ? 'under18' : '19plus'
        );
        setPrompt(newPrompt);
    }, [choiceType, ageMode]);

    const colors: [string, string, string] = choiceType === 'truth'
        ? ['#3b82f6', '#2563eb', '#1d4ed8']
        : ['#ef4444', '#dc2626', '#b91c1c'];

    const icon = choiceType === 'truth' ? '🔮' : '🔥';

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
            <View className="flex-1 p-6 justify-center">
                {/* Header */}
                <MotiView
                    from={{ opacity: 0, translateY: -20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    className="items-center mb-8"
                >
                    <View className="flex-row items-center gap-3 mb-4">
                        <Text className="text-5xl">{player.avatar}</Text>
                        <View>
                            <Text className="text-white/60 text-sm">Challenge for</Text>
                            <Text className="text-white font-bold text-xl">{player.name}</Text>
                        </View>
                    </View>

                    <LinearGradient
                        colors={colors}
                        className="px-6 py-2 rounded-full"
                    >
                        <Text className="text-white font-black text-lg tracking-wider">
                            {icon} {choiceType.toUpperCase()}
                        </Text>
                    </LinearGradient>
                </MotiView>

                {/* Prompt Card */}
                <MotiView
                    from={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', damping: 15, delay: 200 }}
                >
                    <TouchableOpacity
                        onPress={() => setRevealed(true)}
                        activeOpacity={0.9}
                        disabled={revealed}
                    >
                        <LinearGradient
                            colors={['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']}
                            className="rounded-3xl p-8 border border-white/20 min-h-[200px] justify-center items-center"
                            style={{
                                shadowColor: colors[0],
                                shadowOffset: { width: 0, height: 8 },
                                shadowOpacity: 0.3,
                                shadowRadius: 16,
                                elevation: 8,
                            }}
                        >
                            {!revealed ? (
                                <MotiView
                                    from={{ scale: 1 }}
                                    animate={{ scale: 1.05 }}
                                    transition={{
                                        type: 'timing',
                                        duration: 1000,
                                        loop: true,
                                    }}
                                    className="items-center"
                                >
                                    <Text className="text-6xl mb-4">🃏</Text>
                                    <Text className="text-white/60 text-center">
                                        Tap to reveal your {choiceType}...
                                    </Text>
                                </MotiView>
                            ) : (
                                <MotiView
                                    from={{ opacity: 0, rotateY: '90deg' }}
                                    animate={{ opacity: 1, rotateY: '0deg' }}
                                    className="items-center"
                                >
                                    <Text className="text-4xl mb-4">{icon}</Text>
                                    <Text className="text-white text-2xl font-bold text-center leading-relaxed">
                                        {prompt?.text || 'No prompt available'}
                                    </Text>
                                </MotiView>
                            )}
                        </LinearGradient>
                    </TouchableOpacity>
                </MotiView>

                {/* Action buttons - only show after reveal */}
                {revealed && (
                    <MotiView
                        from={{ opacity: 0, translateY: 30 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ delay: 300 }}
                        className="mt-8 gap-4"
                    >
                        {/* Completed Button */}
                        <TouchableOpacity
                            onPress={() => onComplete(true)}
                            activeOpacity={0.9}
                        >
                            <LinearGradient
                                colors={['#22c55e', '#16a34a', '#15803d']}
                                className="py-5 px-6 rounded-2xl"
                                style={{
                                    shadowColor: '#22c55e',
                                    shadowOffset: { width: 0, height: 8 },
                                    shadowOpacity: 0.4,
                                    shadowRadius: 12,
                                    elevation: 8,
                                }}
                            >
                                <Text className="text-white font-black text-xl text-center">
                                    ✓ Completed! (+10 pts)
                                </Text>
                            </LinearGradient>
                        </TouchableOpacity>

                        {/* Chicken Out Button */}
                        <TouchableOpacity
                            onPress={() => onComplete(false)}
                            activeOpacity={0.9}
                        >
                            <View className="bg-white/10 py-5 px-6 rounded-2xl border-2 border-white/20">
                                <Text className="text-white/80 font-bold text-lg text-center">
                                    🐔 Chicken Out
                                </Text>
                            </View>
                        </TouchableOpacity>

                        {/* Skip/New Prompt */}
                        <TouchableOpacity
                            onPress={() => {
                                const newPrompt = getRandomPrompt(
                                    choiceType,
                                    ageMode === 'under18' ? 'under18' : '19plus'
                                );
                                setPrompt(newPrompt);
                            }}
                            className="py-3"
                        >
                            <Text className="text-white/40 text-center">
                                🔄 Get a different {choiceType}
                            </Text>
                        </TouchableOpacity>
                    </MotiView>
                )}
            </View>
        </ScrollView>
    );
}
