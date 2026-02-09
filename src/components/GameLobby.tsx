import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import * as Clipboard from 'expo-clipboard';
import { Player, AgeMode } from '../types';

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

    const handleCopyCode = async () => {
        await Clipboard.setStringAsync(roomCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleStartGame = () => {
        if (players.length < 2) return;
        onStartGame();
    };

    const isHost = players[0]?.isHost;

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
            <View className="flex-1 p-6">
                {/* Back button */}
                <View className="flex-row items-center justify-between mb-8 mt-8">
                    <TouchableOpacity onPress={onBack} className="flex-row items-center gap-2">
                        <Text className="text-white/60 font-medium">← Leave Lobby</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onChangeAgeMode} className="flex-row items-center gap-2">
                        <Text className="text-white/60 font-medium">⚙️ Change Mode</Text>
                    </TouchableOpacity>
                </View>

                {/* Header */}
                <MotiView
                    from={{ opacity: 0, translateY: -20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    className="items-center mb-8"
                >
                    <TouchableOpacity
                        onPress={onChangeAgeMode}
                        className="flex-row items-center gap-2 bg-white/10 px-5 py-3 rounded-full mb-4"
                    >
                        <Text className="text-2xl">
                            {ageMode === 'under18' ? '🟢' : '🔞'}
                        </Text>
                        <Text className="text-white/80 font-medium">
                            {ageMode === 'under18' ? 'Fun Mode' : 'Spicy Mode'}
                        </Text>
                        <Text className="text-white/60">⚙️</Text>
                    </TouchableOpacity>

                    <Text className="text-4xl font-black text-white mb-4">
                        Game Lobby
                    </Text>

                    {/* Room Code */}
                    <View className="flex-row items-center gap-3">
                        <View className="bg-white/5 border-2 border-white/20 rounded-2xl px-6 py-3">
                            <Text className="text-white/60 text-xs mb-1">Room Code</Text>
                            <Text className="text-white text-2xl font-black tracking-widest">
                                {roomCode}
                            </Text>
                        </View>
                        <TouchableOpacity
                            onPress={handleCopyCode}
                            className="bg-white/10 p-4 rounded-xl"
                        >
                            <Text className="text-xl">{copied ? '✓' : '📋'}</Text>
                        </TouchableOpacity>
                    </View>
                </MotiView>

                {/* Players List */}
                <View className="flex-1 mb-8">
                    <View className="bg-white/5 rounded-3xl p-6 border border-white/10">
                        <View className="flex-row items-center justify-between mb-4">
                            <Text className="text-white font-bold text-lg">
                                Players ({players.length})
                            </Text>
                            <Text className="text-sm text-white/60">
                                Waiting for host...
                            </Text>
                        </View>

                        <View className="gap-3">
                            {players.map((player, index) => (
                                <MotiView
                                    key={player.id}
                                    from={{ opacity: 0, translateX: -20 }}
                                    animate={{ opacity: 1, translateX: 0 }}
                                    transition={{ delay: index * 100 }}
                                    className="bg-white/5 rounded-2xl p-4 flex-row items-center gap-4"
                                >
                                    <MotiView
                                        from={{ rotate: '0deg' }}
                                        animate={{ rotate: '10deg' }}
                                        transition={{
                                            type: 'timing',
                                            duration: 2000,
                                            loop: true,
                                            delay: index * 300,
                                        }}
                                    >
                                        <Text className="text-4xl">{player.avatar}</Text>
                                    </MotiView>
                                    <View className="flex-1">
                                        <View className="flex-row items-center gap-2">
                                            <Text className="text-white font-bold">{player.name}</Text>
                                            {player.isHost && (
                                                <View className="bg-yellow-500 px-2 py-1 rounded-full">
                                                    <Text className="text-white text-xs font-bold">👑 HOST</Text>
                                                </View>
                                            )}
                                        </View>
                                    </View>
                                </MotiView>
                            ))}

                            {/* Placeholder for more players */}
                            {players.length < 4 && (
                                <MotiView
                                    from={{ opacity: 0.3 }}
                                    animate={{ opacity: 0.6 }}
                                    transition={{
                                        type: 'timing',
                                        duration: 2000,
                                        loop: true,
                                    }}
                                    className="bg-white/5 border-2 border-dashed border-white/20 rounded-2xl p-4 flex-row items-center justify-center gap-2"
                                >
                                    <Text className="text-2xl">👥</Text>
                                    <Text className="text-white/40">Waiting for players...</Text>
                                </MotiView>
                            )}
                        </View>
                    </View>
                </View>

                {/* Start Game Button */}
                {isHost ? (
                    <TouchableOpacity
                        onPress={handleStartGame}
                        disabled={players.length < 2}
                        activeOpacity={0.9}
                    >
                        <LinearGradient
                            colors={['#ec4899', '#a855f7', '#ec4899']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            className={`py-5 px-6 rounded-2xl ${players.length < 2 ? 'opacity-50' : ''}`}
                            style={{
                                shadowColor: '#ec4899',
                                shadowOffset: { width: 0, height: 10 },
                                shadowOpacity: 0.5,
                                shadowRadius: 20,
                                elevation: 10,
                            }}
                        >
                            <Text className="text-white font-black text-xl text-center">
                                {players.length < 2 ? 'Need 2+ Players' : 'Start Game 🎮'}
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                ) : (
                    <View className="items-center">
                        <MotiView
                            from={{ scale: 1 }}
                            animate={{ scale: 1.05 }}
                            transition={{
                                type: 'timing',
                                duration: 2000,
                                loop: true,
                            }}
                        >
                            <Text className="text-white/60 font-medium">
                                Waiting for host to start...
                            </Text>
                        </MotiView>
                    </View>
                )}
            </View>
        </ScrollView>
    );
}
