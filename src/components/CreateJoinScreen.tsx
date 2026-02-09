import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { MotiView } from 'moti';
import { LinearGradient } from 'expo-linear-gradient';
import { AgeMode } from '../types';

interface CreateJoinScreenProps {
    ageMode: AgeMode;
    onCreateRoom: (playerName: string, avatar: string) => void;
    onJoinRoom: (code: string, playerName: string, avatar: string) => void;
    onBack: () => void;
}

const AVATARS = ['😎', '🔥', '💀', '👑', '🎭', '⚡', '💜', '🌟', '🦄', '👻', '🎪', '🎯'];

export function CreateJoinScreen({ ageMode, onCreateRoom, onJoinRoom, onBack }: CreateJoinScreenProps) {
    const [mode, setMode] = useState<'create' | 'join' | null>(null);
    const [playerName, setPlayerName] = useState('');
    const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
    const [roomCode, setRoomCode] = useState('');

    const handleSubmit = () => {
        if (!playerName.trim()) return;

        if (mode === 'create') {
            onCreateRoom(playerName, selectedAvatar);
        } else if (mode === 'join' && roomCode.trim()) {
            onJoinRoom(roomCode.toUpperCase(), playerName, selectedAvatar);
        }
    };

    if (!mode) {
        return (
            <View className="flex-1 items-center justify-center p-6">
                {/* Back button */}
                <TouchableOpacity
                    onPress={onBack}
                    className="absolute top-14 left-6 flex-row items-center gap-2"
                >
                    <Text className="text-white/60 font-medium">← Back</Text>
                </TouchableOpacity>

                <MotiView
                    from={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-sm"
                >
                    <View className="items-center mb-8">
                        <Text className="text-5xl mb-3">
                            {ageMode === 'under18' ? '🟢' : '🔞'}
                        </Text>
                        <Text className="text-3xl font-black text-white mb-2">
                            Let's Party
                        </Text>
                        <Text className="text-pink-300">
                            {ageMode === 'under18' ? 'Fun Mode' : 'Spicy Mode'} Activated
                        </Text>
                    </View>

                    <TouchableOpacity onPress={() => setMode('create')} activeOpacity={0.9}>
                        <LinearGradient
                            colors={['#a855f7', '#ec4899']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            className="py-5 px-6 rounded-2xl mb-4"
                            style={{
                                shadowColor: '#a855f7',
                                shadowOffset: { width: 0, height: 10 },
                                shadowOpacity: 0.5,
                                shadowRadius: 20,
                                elevation: 10,
                            }}
                        >
                            <Text className="text-white font-bold text-lg text-center">✨ Create Room</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => setMode('join')} activeOpacity={0.9}>
                        <View className="bg-white/10 py-5 px-6 rounded-2xl border-2 border-white/20">
                            <Text className="text-white font-bold text-lg text-center">🎯 Join with Code</Text>
                        </View>
                    </TouchableOpacity>
                </MotiView>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
            <View className="flex-1 items-center justify-center p-6">
                <MotiView
                    from={{ opacity: 0, translateY: 20 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    className="w-full max-w-sm"
                >
                    <TouchableOpacity onPress={() => setMode(null)} className="mb-6">
                        <Text className="text-white/60">← Back</Text>
                    </TouchableOpacity>

                    <View className="bg-white/5 rounded-3xl p-8 border border-white/10">
                        <Text className="text-2xl font-black text-white mb-6">
                            {mode === 'create' ? 'Create Room' : 'Join Room'}
                        </Text>

                        {mode === 'join' && (
                            <View className="mb-6">
                                <Text className="text-white/80 text-sm font-medium mb-2">
                                    Room Code
                                </Text>
                                <TextInput
                                    value={roomCode}
                                    onChangeText={(text) => setRoomCode(text.toUpperCase())}
                                    placeholder="ABCD12"
                                    placeholderTextColor="rgba(255,255,255,0.4)"
                                    maxLength={6}
                                    className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-3 text-white text-center text-2xl font-bold tracking-widest"
                                    autoCapitalize="characters"
                                />
                            </View>
                        )}

                        <View className="mb-6">
                            <Text className="text-white/80 text-sm font-medium mb-2">
                                Your Name
                            </Text>
                            <TextInput
                                value={playerName}
                                onChangeText={setPlayerName}
                                placeholder="Enter your name"
                                placeholderTextColor="rgba(255,255,255,0.4)"
                                className="w-full bg-white/10 border-2 border-white/20 rounded-xl px-4 py-3 text-white"
                            />
                        </View>

                        <View className="mb-8">
                            <Text className="text-white/80 text-sm font-medium mb-3">
                                Pick Your Avatar
                            </Text>
                            <View className="flex-row flex-wrap gap-2">
                                {AVATARS.map((avatar) => (
                                    <TouchableOpacity
                                        key={avatar}
                                        onPress={() => setSelectedAvatar(avatar)}
                                        className={`w-12 h-12 items-center justify-center rounded-xl ${selectedAvatar === avatar
                                                ? 'bg-gradient-to-br from-pink-500 to-purple-500'
                                                : 'bg-white/5'
                                            }`}
                                    >
                                        <Text className="text-3xl">{avatar}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        <TouchableOpacity
                            onPress={handleSubmit}
                            disabled={!playerName.trim() || (mode === 'join' && !roomCode.trim())}
                            activeOpacity={0.9}
                        >
                            <LinearGradient
                                colors={['#ec4899', '#a855f7']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                className={`py-4 px-6 rounded-2xl ${(!playerName.trim() || (mode === 'join' && !roomCode.trim())) ? 'opacity-50' : ''
                                    }`}
                            >
                                <Text className="text-white font-bold text-lg text-center">
                                    {mode === 'create' ? 'Create Room 🚀' : 'Join Room 🎉'}
                                </Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </MotiView>
            </View>
        </ScrollView>
    );
}
