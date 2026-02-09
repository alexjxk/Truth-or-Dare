import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { MotiView } from 'moti';
import { Player } from '../types';

interface RevealScreenProps {
    nominatedPlayer: Player;
    onComplete: () => void;
}

export function RevealScreen({ nominatedPlayer, onComplete }: RevealScreenProps) {
    const [phase, setPhase] = useState<'drumroll' | 'reveal' | 'complete'>('drumroll');

    useEffect(() => {
        // Phase 1: Drumroll for 2 seconds
        const drumrollTimer = setTimeout(() => {
            setPhase('reveal');
        }, 2000);

        // Phase 2: Show reveal for 2 seconds then complete
        const completeTimer = setTimeout(() => {
            setPhase('complete');
            onComplete();
        }, 4000);

        return () => {
            clearTimeout(drumrollTimer);
            clearTimeout(completeTimer);
        };
    }, [onComplete]);

    return (
        <View className="flex-1 items-center justify-center p-6">
            {phase === 'drumroll' && (
                <MotiView
                    from={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="items-center"
                >
                    {/* Pulsing question marks */}
                    <MotiView
                        from={{ scale: 0.8, opacity: 0.5 }}
                        animate={{ scale: 1.2, opacity: 1 }}
                        transition={{
                            type: 'timing',
                            duration: 500,
                            loop: true,
                        }}
                    >
                        <Text className="text-9xl mb-6">❓</Text>
                    </MotiView>

                    <MotiView
                        from={{ opacity: 0.3 }}
                        animate={{ opacity: 1 }}
                        transition={{
                            type: 'timing',
                            duration: 300,
                            loop: true,
                        }}
                    >
                        <Text className="text-3xl font-black text-white text-center">
                            Who will it be...
                        </Text>
                    </MotiView>

                    {/* Floating dots animation */}
                    <View className="flex-row mt-6 gap-3">
                        {[0, 1, 2].map(i => (
                            <MotiView
                                key={i}
                                from={{ translateY: 0 }}
                                animate={{ translateY: -20 }}
                                transition={{
                                    type: 'timing',
                                    duration: 600,
                                    delay: i * 200,
                                    loop: true,
                                }}
                            >
                                <View className="w-4 h-4 bg-pink-500 rounded-full" />
                            </MotiView>
                        ))}
                    </View>
                </MotiView>
            )}

            {(phase === 'reveal' || phase === 'complete') && (
                <MotiView
                    from={{ opacity: 0, scale: 0.3, rotate: '-180deg' }}
                    animate={{ opacity: 1, scale: 1, rotate: '0deg' }}
                    transition={{
                        type: 'spring',
                        damping: 12,
                        stiffness: 100,
                    }}
                    className="items-center"
                >
                    {/* Sparkles around avatar */}
                    <View className="absolute -top-8 -left-8">
                        <MotiView
                            from={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 200 }}
                        >
                            <Text className="text-3xl">✨</Text>
                        </MotiView>
                    </View>
                    <View className="absolute -top-8 -right-8">
                        <MotiView
                            from={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 300 }}
                        >
                            <Text className="text-3xl">✨</Text>
                        </MotiView>
                    </View>
                    <View className="absolute -bottom-8 left-0">
                        <MotiView
                            from={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 400 }}
                        >
                            <Text className="text-3xl">🔥</Text>
                        </MotiView>
                    </View>

                    {/* Avatar with glow */}
                    <MotiView
                        from={{ scale: 1 }}
                        animate={{ scale: 1.05 }}
                        transition={{
                            type: 'timing',
                            duration: 1000,
                            loop: true,
                        }}
                        style={{
                            shadowColor: '#ec4899',
                            shadowOffset: { width: 0, height: 0 },
                            shadowOpacity: 0.8,
                            shadowRadius: 30,
                        }}
                    >
                        <Text className="text-9xl">{nominatedPlayer.avatar}</Text>
                    </MotiView>

                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ delay: 300 }}
                        className="items-center mt-6"
                    >
                        <Text className="text-4xl font-black text-white mb-2">
                            {nominatedPlayer.name}
                        </Text>
                        <Text className="text-2xl text-pink-300 font-bold">
                            You've Been Chosen! 🎯
                        </Text>
                    </MotiView>
                </MotiView>
            )}
        </View>
    );
}
