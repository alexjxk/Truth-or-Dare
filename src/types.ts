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

export interface UGCPrompt {
    id: string;
    type: 'truth' | 'dare';
    text: string;
    category: string;
    submittedBy: string;
}
