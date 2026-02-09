import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import { AgeMode, GameMode } from '../types';

interface ModeSelectScreenProps {
    ageMode: AgeMode;
    onModeSelect: (mode: GameMode) => void;
    onBack: () => void;
}

interface GameModeOption {
    id: GameMode;
    title: string;
    description: string;
    icon: string;
    colors: [string, string, string];
    adultOnly?: boolean;
}

const GAME_MODES: GameModeOption[] = [
    {
        id: 'nomination',
        title: 'Nomination Mode',
        description: 'Players vote on who goes next. The most voted player faces Truth or Dare!',
        icon: '🎯',
        colors: ['#ec4899', '#a855f7', '#6366f1'],
    },
    {
        id: 'directChallenge',
        title: 'Direct Challenge',
        description: 'Challenge anyone directly! Create custom truths or dares for specific players.',
        icon: '⚔️',
        colors: ['#f97316', '#ef4444', '#dc2626'],
    },
    {
        id: 'customDeck',
        title: 'Custom Deck',
        description: 'Create your own deck of truths and dares before playing!',
        icon: '🎨',
        colors: ['#22c55e', '#10b981', '#059669'],
    },
    {
        id: 'confession',
        title: 'Confession Mode',
        description: 'Anonymous confessions! Everyone writes secrets and guesses who wrote what.',
        icon: '🤫',
        colors: ['#8b5cf6', '#7c3aed', '#6d28d9'],
        adultOnly: true,
    },
];

export function ModeSelectScreen({ ageMode, onModeSelect, onBack }: ModeSelectScreenProps) {
    const availableModes = GAME_MODES.filter(
        mode => !mode.adultOnly || ageMode === '19plus'
    );

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
            <View className="flex-1 p-6">
                {/* Header */}
                <View className="flex-row items-center justify-between mb-6 mt-8">
                    <TouchableOpacity onPress={onBack} className="flex-row items-center">
                        <Text className="text-white/60 font-medium">← Back to Lobby</Text>
                    </TouchableOpacity>
                </View>

                <MotiView
                    from={{ opacity: 0, translateY: -20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    className="items-center mb-8"
                >
                    <Text className="text-4xl mb-2">🎮</Text>
                    <Text className="text-3xl font-black text-white mb-2 text-center">
                        Choose Your Mode
                    </Text>
                    <Text className="text-pink-300 text-center">
                        How do you want to play?
                    </Text>
                </MotiView>

                {/* Mode Cards */}
                <View className="gap-4">
                    {availableModes.map((mode, index) => (
                        <MotiView
                            key={mode.id}
                            from={{ opacity: 0, translateX: index % 2 === 0 ? -50 : 50 }}
                            animate={{ opacity: 1, translateX: 0 }}
                            transition={{ delay: index * 100, type: 'timing', duration: 400 }}
                        >
                            <TouchableOpacity
                                onPress={() => onModeSelect(mode.id)}
                                activeOpacity={0.9}
                            >
                                <LinearGradient
                                    colors={mode.colors}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    className="rounded-3xl p-6 overflow-hidden"
                                    style={{
                                        shadowColor: mode.colors[0],
                                        shadowOffset: { width: 0, height: 8 },
                                        shadowOpacity: 0.4,
                                        shadowRadius: 16,
                                        elevation: 8,
                                    }}
                                >
                                    {/* Decorative circles */}
                                    <View
                                        className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full"
                                    />
                                    <View
                                        className="absolute -bottom-8 -left-8 w-24 h-24 bg-white/10 rounded-full"
                                    />

                                    <View className="flex-row items-start gap-4 relative z-10">
                                        <MotiView
                                            from={{ scale: 1 }}
                                            animate={{ scale: 1.1 }}
                                            transition={{
                                                type: 'timing',
                                                duration: 2000,
                                                loop: true,
                                            }}
                                        >
                                            <Text className="text-5xl">{mode.icon}</Text>
                                        </MotiView>
                                        <View className="flex-1">
                                            <Text className="text-white font-black text-xl mb-2">
                                                {mode.title}
                                            </Text>
                                            <Text className="text-white/80 text-sm leading-5">
                                                {mode.description}
                                            </Text>
                                        </View>
                                    </View>

                                    {mode.adultOnly && (
                                        <View className="absolute top-4 right-4 bg-black/30 px-2 py-1 rounded-full">
                                            <Text className="text-white text-xs">🔞 19+</Text>
                                        </View>
                                    )}
                                </LinearGradient>
                            </TouchableOpacity>
                        </MotiView>
                    ))}
                </View>

                {/* Coming Soon */}
                <MotiView
                    from={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 500 }}
                    className="mt-6 items-center"
                >
                    <View className="bg-white/5 rounded-2xl px-6 py-4 border border-white/10">
                        <Text className="text-white/40 text-center">
                            🌐 Online Mode - Coming Soon!
                        </Text>
                    </View>
                </MotiView>
            </View>
        </ScrollView>
    );
}
