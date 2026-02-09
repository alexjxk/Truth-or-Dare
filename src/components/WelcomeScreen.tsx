import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import { AgeMode } from '../types';

interface WelcomeScreenProps {
    onAgeSelect: (mode: AgeMode) => void;
}

export function WelcomeScreen({ onAgeSelect }: WelcomeScreenProps) {
    return (
        <View className="flex-1 items-center justify-center p-6 relative overflow-hidden">
            {/* Animated background shapes */}
            <MotiView
                className="absolute top-20 left-10 w-32 h-32 bg-pink-500/20 rounded-full"
                from={{ scale: 1, opacity: 0.3 }}
                animate={{ scale: 1.2, opacity: 0.5 }}
                transition={{
                    type: 'timing',
                    duration: 4000,
                    loop: true,
                }}
                style={{ filter: 'blur(48px)' }}
            />
            <MotiView
                className="absolute bottom-20 right-10 w-40 h-40 bg-purple-500/20 rounded-full"
                from={{ scale: 1.2, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 0.3 }}
                transition={{
                    type: 'timing',
                    duration: 3000,
                    loop: true,
                }}
                style={{ filter: 'blur(48px)' }}
            />

            {/* Main content */}
            <MotiView
                from={{ opacity: 0, translateY: -20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 600 }}
                className="items-center mb-12 z-10"
            >
                <MotiView
                    from={{ rotate: '0deg' }}
                    animate={{ rotate: '5deg' }}
                    transition={{
                        type: 'timing',
                        duration: 2000,
                        loop: true,
                    }}
                    className="mb-4"
                >
                    <Text className="text-8xl">🎭</Text>
                </MotiView>
                <Text className="text-5xl font-black text-white mb-2 tracking-tight text-center">
                    Truth or Dare
                </Text>
                <Text className="text-xl text-pink-300 font-medium text-center">
                    Nominate. Vote. Reveal. 🔥
                </Text>
            </MotiView>

            {/* Age selection buttons */}
            <View className="w-full max-w-sm space-y-4 z-10">
                <MotiView
                    from={{ opacity: 0, translateX: -50 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ type: 'timing', delay: 200, duration: 500 }}
                >
                    <TouchableOpacity
                        onPress={() => onAgeSelect('under18')}
                        activeOpacity={0.9}
                    >
                        <LinearGradient
                            colors={['#22c55e', '#10b981']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            className="py-6 px-8 rounded-3xl flex-row items-center justify-center gap-3"
                            style={{
                                shadowColor: '#22c55e',
                                shadowOffset: { width: 0, height: 10 },
                                shadowOpacity: 0.5,
                                shadowRadius: 20,
                                elevation: 10,
                            }}
                        >
                            <Text className="text-3xl">🟢</Text>
                            <Text className="text-white font-bold text-xl">Under 18</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </MotiView>

                <MotiView
                    from={{ opacity: 0, translateX: 50 }}
                    animate={{ opacity: 1, translateX: 0 }}
                    transition={{ type: 'timing', delay: 300, duration: 500 }}
                >
                    <TouchableOpacity
                        onPress={() => onAgeSelect('19plus')}
                        activeOpacity={0.9}
                    >
                        <LinearGradient
                            colors={['#ef4444', '#ec4899', '#a855f7']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            className="py-6 px-8 rounded-3xl flex-row items-center justify-center gap-3"
                            style={{
                                shadowColor: '#ec4899',
                                shadowOffset: { width: 0, height: 10 },
                                shadowOpacity: 0.5,
                                shadowRadius: 20,
                                elevation: 10,
                            }}
                        >
                            <Text className="text-3xl">🔞</Text>
                            <Text className="text-white font-bold text-xl">19+ Mode</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </MotiView>
            </View>

            {/* Warning text */}
            <MotiView
                from={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ type: 'timing', delay: 500 }}
                className="mt-8 z-10"
            >
                <Text className="text-pink-200/60 text-sm text-center max-w-xs">
                    Choose your vibe. The game adapts to your group's energy level.
                </Text>
            </MotiView>
        </View>
    );
}
