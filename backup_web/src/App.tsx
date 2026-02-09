import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { CreateJoinScreen } from './components/CreateJoinScreen';
import { GameLobby } from './components/GameLobby';
import { AgeModeChanger } from './components/AgeModeChanger';
import { ModeSelection } from './components/ModeSelection';
import { AdultModeSelector } from './components/AdultModeSelector';
import { NominationScreen } from './components/NominationScreen';
import { VoteReveal } from './components/VoteReveal';
import { TruthOrDareChoice } from './components/TruthOrDareChoice';
import { PromptDisplay } from './components/PromptDisplay';
import { CustomDeckCreator } from './components/CustomDeckCreator';
import { CustomDeckGame } from './components/CustomDeckGame';
import { DirectChallengeSetup } from './components/DirectChallengeSetup';
import { DirectChallengeReveal } from './components/DirectChallengeReveal';
import { UGCPromptCreator, UGCPrompt } from './components/UGCPromptCreator';
import { AnonymousConfession } from './components/AnonymousConfession';
import { EndGameStats } from './components/EndGameStats';

export type AgeMode = 'under18' | '19plus' | null;
export type GameMode = 'nomination' | 'customDeck' | 'directChallenge' | 'confession' | 'online' | null;
export type Screen = 
  | 'welcome' 
  | 'createJoin' 
  | 'lobby' 
  | 'modeSelect'
  | 'nomination' 
  | 'reveal' 
  | 'choice' 
  | 'prompt' 
  | 'customDeckCreator'
  | 'customDeckGame'
  | 'directChallengeSetup'
  | 'directChallengeReveal'
  | 'ugcCreator'
  | 'confession'
  | 'endGame';

export interface Player {
  id: string;
  name: string;
  avatar: string;
  isHost?: boolean;
}

export interface CustomPrompt {
  id: string;
  type: 'truth' | 'dare';
  text: string;
}

export interface DirectChallenge {
  from: Player;
  to: Player;
  type: 'truth' | 'dare';
  prompt: string;
  isRandom: boolean;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [ageMode, setAgeMode] = useState<AgeMode>(null);
  const [gameMode, setGameMode] = useState<GameMode>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayer, setCurrentPlayer] = useState<Player | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<'truth' | 'dare' | null>(null);
  const [roomCode, setRoomCode] = useState<string>('');
  const [customDeck, setCustomDeck] = useState<CustomPrompt[]>([]);
  const [currentChallenge, setCurrentChallenge] = useState<DirectChallenge | null>(null);
  const [userPrompts, setUserPrompts] = useState<UGCPrompt[]>([]);
  const [showAgeModeChanger, setShowAgeModeChanger] = useState(false);
  const [showAdultModeSelector, setShowAdultModeSelector] = useState(false);
  const [selectedAdultCategory, setSelectedAdultCategory] = useState<string | null>(null);

  const handleAgeSelect = (mode: AgeMode) => {
    setAgeMode(mode);
    setCurrentScreen('createJoin');
  };

  const handleCreateRoom = (playerName: string, playerAvatar: string) => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setRoomCode(code);
    const newPlayer: Player = {
      id: '1',
      name: playerName,
      avatar: playerAvatar,
      isHost: true,
    };
    setPlayers([newPlayer]);
    setCurrentScreen('lobby');
  };

  const handleJoinRoom = (code: string, playerName: string, playerAvatar: string) => {
    setRoomCode(code);
    const newPlayer: Player = {
      id: String(Math.random()),
      name: playerName,
      avatar: playerAvatar,
    };
    setPlayers([
      { id: '1', name: 'Alex', avatar: '😎', isHost: true },
      { id: '2', name: 'Sam', avatar: '🔥' },
      { id: '3', name: 'Jordan', avatar: '💜' },
      newPlayer,
    ]);
    setCurrentScreen('lobby');
  };

  const handleStartGame = () => {
    // If 19+ mode, show category selector first
    if (ageMode === '19plus') {
      setShowAdultModeSelector(true);
    } else {
      setCurrentScreen('modeSelect');
    }
  };

  const handleAdultCategorySelect = (category: string) => {
    setSelectedAdultCategory(category);
    setShowAdultModeSelector(false);
    setCurrentScreen('modeSelect');
  };

  const handleBackToWelcome = () => {
    setCurrentScreen('welcome');
    setAgeMode(null);
    setPlayers([]);
    setRoomCode('');
  };

  const handleChangeAgeMode = () => {
    setShowAgeModeChanger(true);
  };

  const handleAgeModeChange = (newMode: AgeMode) => {
    setAgeMode(newMode);
    setShowAgeModeChanger(false);
    // If switching to 19+, show category selector
    if (newMode === '19plus') {
      setShowAdultModeSelector(true);
    }
  };

  const handleModeSelect = (mode: GameMode) => {
    setGameMode(mode);
    if (mode === 'nomination') {
      setCurrentScreen('nomination');
    } else if (mode === 'customDeck') {
      setCurrentScreen('customDeckCreator');
    } else if (mode === 'directChallenge') {
      setCurrentScreen('directChallengeSetup');
    } else if (mode === 'confession') {
      setCurrentScreen('confession');
    }
  };

  const handleNominationComplete = (nominatedPlayer: Player) => {
    setCurrentPlayer(nominatedPlayer);
    setCurrentScreen('reveal');
  };

  const handleRevealComplete = () => {
    setCurrentScreen('choice');
  };

  const handleChoiceSelect = (choice: 'truth' | 'dare') => {
    setSelectedChoice(choice);
    setCurrentScreen('prompt');
  };

  const handlePromptComplete = () => {
    if (gameMode === 'nomination') {
      setCurrentScreen('nomination');
    } else if (gameMode === 'customDeck') {
      setCurrentScreen('customDeckGame');
    } else if (gameMode === 'directChallenge') {
      setCurrentScreen('directChallengeSetup');
    }
  };

  const handleDeckCreated = (deck: CustomPrompt[]) => {
    setCustomDeck(deck);
    setCurrentScreen('customDeckGame');
  };

  const handleCustomDeckRound = (player: Player, prompt: CustomPrompt) => {
    setCurrentPlayer(player);
    setSelectedChoice(prompt.type);
    setCurrentScreen('directChallengeReveal');
  };

  const handleDirectChallengeCreated = (challenge: DirectChallenge) => {
    setCurrentChallenge(challenge);
    setCurrentPlayer(challenge.to);
    setSelectedChoice(challenge.type);
    setCurrentScreen('directChallengeReveal');
  };

  const handleDirectChallengeComplete = () => {
    setCurrentScreen('directChallengeSetup');
  };

  const handleEndGame = () => {
    setCurrentScreen('endGame');
  };

  const handleBackToModeSelect = () => {
    setCurrentScreen('modeSelect');
    setGameMode(null);
  };

  const handleBackToLobby = () => {
    setCurrentScreen('lobby');
    setGameMode(null);
  };

  const handlePlayAgain = () => {
    setCurrentScreen('welcome');
    setAgeMode(null);
    setGameMode(null);
    setPlayers([]);
    setCurrentPlayer(null);
    setSelectedChoice(null);
    setRoomCode('');
    setCustomDeck([]);
    setCurrentChallenge(null);
  };

  const handleOpenUGCCreator = () => {
    setCurrentScreen('ugcCreator');
  };

  const handleUGCSubmit = (prompt: UGCPrompt) => {
    setUserPrompts([...userPrompts, prompt]);
    setCurrentScreen('modeSelect');
  };

  const handleConfessionComplete = () => {
    setCurrentScreen('modeSelect');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-purple-800">
      {currentScreen === 'welcome' && (
        <WelcomeScreen onAgeSelect={handleAgeSelect} />
      )}
      {currentScreen === 'createJoin' && (
        <CreateJoinScreen 
          ageMode={ageMode!} 
          onCreateRoom={handleCreateRoom}
          onJoinRoom={handleJoinRoom}
          onBack={() => setCurrentScreen('welcome')}
        />
      )}
      {currentScreen === 'lobby' && (
        <GameLobby 
          players={players}
          roomCode={roomCode}
          ageMode={ageMode!}
          onStartGame={handleStartGame}
        />
      )}
      {currentScreen === 'modeSelect' && (
        <ModeSelection 
          onModeSelect={handleModeSelect}
          onBack={handleBackToLobby}
          ageMode={ageMode!}
          adultCategory={selectedAdultCategory}
        />
      )}
      {currentScreen === 'nomination' && (
        <NominationScreen 
          players={players}
          onComplete={handleNominationComplete}
          onBack={handleBackToModeSelect}
          onEndGame={handleEndGame}
        />
      )}
      {currentScreen === 'reveal' && (
        <VoteReveal 
          players={players}
          winner={currentPlayer!}
          onComplete={handleRevealComplete}
        />
      )}
      {currentScreen === 'choice' && (
        <TruthOrDareChoice 
          player={currentPlayer!}
          onSelect={handleChoiceSelect}
        />
      )}
      {currentScreen === 'prompt' && (
        <PromptDisplay 
          type={selectedChoice!}
          ageMode={ageMode!}
          onComplete={handlePromptComplete}
        />
      )}
      {currentScreen === 'customDeckCreator' && (
        <CustomDeckCreator 
          ageMode={ageMode!}
          onDeckCreated={handleDeckCreated}
          onBack={handleBackToModeSelect}
        />
      )}
      {currentScreen === 'customDeckGame' && (
        <CustomDeckGame 
          players={players}
          deck={customDeck}
          onRoundComplete={handleCustomDeckRound}
          onBack={handleBackToModeSelect}
          onEndGame={handleEndGame}
        />
      )}
      {currentScreen === 'directChallengeSetup' && (
        <DirectChallengeSetup 
          players={players}
          ageMode={ageMode!}
          onChallengeCreated={handleDirectChallengeCreated}
          onBack={handleBackToModeSelect}
          onEndGame={handleEndGame}
        />
      )}
      {currentScreen === 'directChallengeReveal' && (
        <DirectChallengeReveal 
          challenge={currentChallenge!}
          customPrompt={gameMode === 'customDeck' ? customDeck.find(p => p.type === selectedChoice) : undefined}
          onComplete={handleDirectChallengeComplete}
        />
      )}
      {currentScreen === 'ugcCreator' && (
        <UGCPromptCreator 
          ageMode={ageMode!}
          onSubmit={handleUGCSubmit}
          onBack={() => setCurrentScreen('modeSelect')}
        />
      )}
      {currentScreen === 'confession' && (
        <AnonymousConfession 
          players={players}
          onComplete={handleConfessionComplete}
          onBack={() => setCurrentScreen('modeSelect')}
        />
      )}
      {currentScreen === 'endGame' && (
        <EndGameStats 
          players={players}
          gameMode={gameMode!}
          onPlayAgain={handlePlayAgain}
        />
      )}

      {/* Floating UGC Button */}
      {currentScreen === 'modeSelect' && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleOpenUGCCreator}
          className="fixed bottom-8 right-8 bg-gradient-to-r from-yellow-500 to-orange-500 text-white p-5 rounded-full shadow-2xl z-50 flex items-center gap-3"
        >
          <span className="text-2xl">✨</span>
          <span className="font-black text-sm">Create Prompt</span>
        </motion.button>
      )}

      {/* Age Mode Changer Modal */}
      <AnimatePresence>
        {showAgeModeChanger && currentScreen === 'lobby' && (
          <AgeModeChanger
            currentMode={ageMode!}
            onModeChange={handleAgeModeChange}
            onClose={() => setShowAgeModeChanger(false)}
          />
        )}
      </AnimatePresence>

      {/* Adult Category Selector Modal */}
      <AnimatePresence>
        {showAdultModeSelector && ageMode === '19plus' && currentScreen !== 'ugcCreator' && (
          <AdultModeSelector
            selectedCategory={selectedAdultCategory}
            onCategorySelect={handleAdultCategorySelect}
            onBack={() => setShowAdultModeSelector(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}