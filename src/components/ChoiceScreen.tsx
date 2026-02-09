import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import { Player } from '../types';

interface ChoiceScreenProps {
    player: Player;
    onChoice: (choice: 'truth' | 'dare') => void;
}

export function ChoiceScreen({ player, onChoice }: ChoiceScreenProps) {
    return (
        <View className="flex-1 items-center justify-center p-6">
            {/* Player info */}
            <MotiView
                from={{ opacity: 0, translateY: -30 }}
                animate={{ opacity: 1, translateY: 0 }}
                className="items-center mb-12"
            >
                <Text className="text-7xl mb-4">{player.avatar}</Text>
                <Text className="text-2xl font-bold text-white mb-2">
                    {player.name}
                </Text>
                <Text className="text-xl text-pink-300">
                    Make your choice...
                </Text>
            </MotiView>

            {/* Truth or Dare buttons */}
            <View className="w-full max-w-sm gap-6">
                {/* Truth Button */}
                <MotiView
                    from={{ opacity: 0, translateX: -100 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ type: 'spring', damping: 15, delay: 200 }}
                >
                    <TouchableOpacity
                        onPress={() => onChoice('truth')}
                        activeOpacity={0.9}
                    >
                        <LinearGradient
                            colors={['#3b82f6', '#2563eb', '#1d4ed8']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            className="py-8 px-6 rounded-3xl items-center relative overflow-hidden"
                            style={{
                                shadowColor: '#3b82f6',
                                shadowOffset: { width: 0, height: 12 },
                                shadowOpacity: 0.6,
                                shadowRadius: 20,
                                elevation: 12,
                            }}
                        >
                            {/* Decorative elements */}
                            <View className="absolute -top-6 -right-6 w-24 h-24 bg-white/10 rounded-full" />
                            <View className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/10 rounded-full" />

                            <MotiView
                                from={{ rotate: '0deg' }}
                                animate={{ rotate: '5deg' }}
                                transition={{
                                    type: 'timing',
                                    duration: 2000,
                                    loop: true,
                                }}
                            >
                                <Text className="text-6xl mb-3">🔮</Text>
                            </MotiView>
                            <Text className="text-white font-black text-3xl tracking-wider">
                                TRUTH
                            </Text>
                            <Text className="text-blue-200 text-sm mt-2">
                                Reveal a secret...
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </MotiView>

                {/* VS Divider */}
                <MotiView
                    from={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 400 }}
                    className="items-center"
                >
                    <View className="bg-white/10 px-6 py-2 rounded-full">
                        <Text className="text-white/60 font-bold text-lg">OR</Text>
                    </View>
                </MotiView>

                {/* Dare Button */}
                <MotiView
                    from={{ opacity: 0, translateX: 100 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ type: 'spring', damping: 15, delay: 300 }}
                >
                    <TouchableOpacity
                        onPress={() => onChoice('dare')}
                        activeOpacity={0.9}
                    >
                        <LinearGradient
                            colors={['#ef4444', '#dc2626', '#b91c1c']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            className="py-8 px-6 rounded-3xl items-center relative overflow-hidden"
                            style={{
                                shadowColor: '#ef4444',
                                shadowOffset: { width: 0, height: 12 },
                                shadowOpacity: 0.6,
                                shadowRadius: 20,
                                elevation: 12,
                            }}
                        >
                            {/* Decorative elements */}
                            <View className="absolute -top-6 -left-6 w-24 h-24 bg-white/10 rounded-full" />
                            <View className="absolute -bottom-4 -right-4 w-16 h-16 bg-white/10 rounded-full" />

                            <MotiView
                                from={{ scale: 1 }}
                                animate={{ scale: 1.1 }}
                                transition={{
                                    type: 'timing',
                                    duration: 800,
                                    loop: true,
                                }}
                            >
                                <Text className="text-6xl mb-3">🔥</Text>
                            </MotiView>
                            <Text className="text-white font-black text-3xl tracking-wider">
                                DARE
                            </Text>
                            <Text className="text-red-200 text-sm mt-2">
                                Face the challenge!
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </MotiView>
            </View>
        </View>
    );
}
