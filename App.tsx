import React, { useState, useCallback } from 'react';
import { View, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import './global.css';

import { WelcomeScreen } from './src/components/WelcomeScreen';
import { CreateJoinScreen } from './src/components/CreateJoinScreen';
import { GameLobby } from './src/components/GameLobby';
import { ModeSelectScreen } from './src/components/ModeSelectScreen';
import { NominationScreen } from './src/components/NominationScreen';
import { RevealScreen } from './src/components/RevealScreen';
import { ChoiceScreen } from './src/components/ChoiceScreen';
import { PromptScreen } from './src/components/PromptScreen';
import { EndGameScreen } from './src/components/EndGameScreen';
import { Screen, AgeMode, GameMode, Player } from './src/types';

// Generate a random 6-character room code
function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export default function App() {
  // Core game state
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [ageMode, setAgeMode] = useState<AgeMode>(null);
  const [gameMode, setGameMode] = useState<GameMode>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [roomCode, setRoomCode] = useState('');

  // Game round state
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [nominatedPlayer, setNominatedPlayer] = useState<Player | null>(null);
  const [choiceType, setChoiceType] = useState<'truth' | 'dare' | null>(null);
  const [currentPrompt, setCurrentPrompt] = useState('');
  const [scores, setScores] = useState<Record<string, number>>({});
  const [roundNumber, setRoundNumber] = useState(1);

  // Handlers
  const handleAgeSelect = useCallback((mode: AgeMode) => {
    setAgeMode(mode);
    setCurrentScreen('createJoin');
  }, []);

  const handleCreateRoom = useCallback((playerName: string, avatar: string) => {
    const code = generateRoomCode();
    setRoomCode(code);
    const hostPlayer: Player = {
      id: '1',
      name: playerName,
      avatar,
      isHost: true,
    };
    setPlayers([hostPlayer]);
    setScores({ [hostPlayer.id]: 0 });
    setCurrentScreen('lobby');
  }, []);

  const handleJoinRoom = useCallback((code: string, playerName: string, avatar: string) => {
    // In local mode, simulate joining by adding player
    setRoomCode(code);
    const newPlayer: Player = {
      id: String(players.length + 1),
      name: playerName,
      avatar,
      isHost: false,
    };
    setPlayers(prev => [...prev, newPlayer]);
    setScores(prev => ({ ...prev, [newPlayer.id]: 0 }));
    setCurrentScreen('lobby');
  }, [players.length]);

  const handleStartGame = useCallback(() => {
    setCurrentScreen('modeSelect');
  }, []);

  const handleModeSelect = useCallback((mode: GameMode) => {
    setGameMode(mode);
    setCurrentPlayerIndex(0);
    setRoundNumber(1);
    if (mode === 'nomination') {
      setCurrentScreen('nomination');
    }
    // Other modes can be added here
  }, []);

  const handleNomination = useCallback((player: Player) => {
    setNominatedPlayer(player);
    setCurrentScreen('reveal');
  }, []);

  const handleRevealComplete = useCallback(() => {
    setCurrentScreen('choice');
  }, []);

  const handleChoice = useCallback((choice: 'truth' | 'dare') => {
    setChoiceType(choice);
    setCurrentScreen('prompt');
  }, []);

  const handlePromptComplete = useCallback((completed: boolean) => {
    if (completed && nominatedPlayer) {
      setScores(prev => ({
        ...prev,
        [nominatedPlayer.id]: (prev[nominatedPlayer.id] || 0) + 10,
      }));
    }

    // Check if game should end (e.g., after X rounds)
    if (roundNumber >= 10) {
      setCurrentScreen('endGame');
      return;
    }

    // Move to next round
    setRoundNumber(prev => prev + 1);
    setCurrentPlayerIndex(prev => (prev + 1) % players.length);
    setNominatedPlayer(null);
    setChoiceType(null);
    setCurrentScreen('nomination');
  }, [nominatedPlayer, roundNumber, players.length]);

  const handlePlayAgain = useCallback(() => {
    // Reset scores and start fresh
    const resetScores: Record<string, number> = {};
    players.forEach(p => resetScores[p.id] = 0);
    setScores(resetScores);
    setRoundNumber(1);
    setCurrentPlayerIndex(0);
    setNominatedPlayer(null);
    setChoiceType(null);
    setCurrentScreen('modeSelect');
  }, [players]);

  const handleBackToWelcome = useCallback(() => {
    setAgeMode(null);
    setGameMode(null);
    setPlayers([]);
    setRoomCode('');
    setScores({});
    setCurrentScreen('welcome');
  }, []);

  const handleChangeAgeMode = useCallback(() => {
    setCurrentScreen('welcome');
  }, []);

  const handleBackToLobby = useCallback(() => {
    setCurrentScreen('lobby');
  }, []);

  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onAgeSelect={handleAgeSelect} />;

      case 'createJoin':
        return (
          <CreateJoinScreen
            ageMode={ageMode}
            onCreateRoom={handleCreateRoom}
            onJoinRoom={handleJoinRoom}
            onBack={handleBackToWelcome}
          />
        );

      case 'lobby':
        return (
          <GameLobby
            players={players}
            roomCode={roomCode}
            ageMode={ageMode}
            onStartGame={handleStartGame}
            onBack={handleBackToWelcome}
            onChangeAgeMode={handleChangeAgeMode}
          />
        );

      case 'modeSelect':
        return (
          <ModeSelectScreen
            ageMode={ageMode}
            onModeSelect={handleModeSelect}
            onBack={handleBackToLobby}
          />
        );

      case 'nomination':
        return (
          <NominationScreen
            players={players}
            currentPlayer={players[currentPlayerIndex]}
            onNominate={handleNomination}
            roundNumber={roundNumber}
            scores={scores}
          />
        );

      case 'reveal':
        return (
          <RevealScreen
            nominatedPlayer={nominatedPlayer!}
            onComplete={handleRevealComplete}
          />
        );

      case 'choice':
        return (
          <ChoiceScreen
            player={nominatedPlayer!}
            onChoice={handleChoice}
          />
        );

      case 'prompt':
        return (
          <PromptScreen
            player={nominatedPlayer!}
            choiceType={choiceType!}
            ageMode={ageMode}
            onComplete={handlePromptComplete}
          />
        );

      case 'endGame':
        return (
          <EndGameScreen
            players={players}
            scores={scores}
            onPlayAgain={handlePlayAgain}
            onExit={handleBackToWelcome}
          />
        );

      default:
        return <WelcomeScreen onAgeSelect={handleAgeSelect} />;
    }
  };

  return (
    <LinearGradient
      colors={['#1a0a2e', '#16082a', '#0f0518']}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar style="light" />
        {renderScreen()}
      </SafeAreaView>
    </LinearGradient>
  );
}
