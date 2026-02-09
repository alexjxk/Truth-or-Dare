// Truth or Dare prompts categorized by age mode

export interface Prompt {
    id: string;
    type: 'truth' | 'dare';
    text: string;
    spicy?: boolean; // Only for 19+ mode
}

// Under 18 - Fun and appropriate prompts
export const under18Truths: Prompt[] = [
    { id: 't1', type: 'truth', text: "What's the most embarrassing song on your playlist?" },
    { id: 't2', type: 'truth', text: "If you could swap lives with anyone in this room for a day, who would it be?" },
    { id: 't3', type: 'truth', text: "What's the weirdest dream you've ever had?" },
    { id: 't4', type: 'truth', text: "What's your biggest irrational fear?" },
    { id: 't5', type: 'truth', text: "Have you ever pretended to be sick to skip school?" },
    { id: 't6', type: 'truth', text: "What's the most childish thing you still do?" },
    { id: 't7', type: 'truth', text: "Who in this room would survive a zombie apocalypse the longest?" },
    { id: 't8', type: 'truth', text: "What's the last thing you searched on your phone?" },
    { id: 't9', type: 'truth', text: "If you could only eat one food for the rest of your life, what would it be?" },
    { id: 't10', type: 'truth', text: "What's a secret talent you have that nobody knows about?" },
    { id: 't11', type: 'truth', text: "What's the most trouble you've ever gotten into at school?" },
    { id: 't12', type: 'truth', text: "If you could be any fictional character, who would you be?" },
    { id: 't13', type: 'truth', text: "What's the most embarrassing thing your parents have caught you doing?" },
    { id: 't14', type: 'truth', text: "What's your guilty pleasure TV show?" },
    { id: 't15', type: 'truth', text: "Have you ever blamed a sibling or friend for something you did?" },
];

export const under18Dares: Prompt[] = [
    { id: 'd1', type: 'dare', text: "Do your best impression of someone in this room" },
    { id: 'd2', type: 'dare', text: "Let someone post anything to your social media story" },
    { id: 'd3', type: 'dare', text: "Speak in an accent for the next 3 rounds" },
    { id: 'd4', type: 'dare', text: "Do 20 jumping jacks right now" },
    { id: 'd5', type: 'dare', text: "Let the group go through your camera roll for 30 seconds" },
    { id: 'd6', type: 'dare', text: "Text your crush 'hey' and show the response" },
    { id: 'd7', type: 'dare', text: "Do a TikTok dance of the group's choice" },
    { id: 'd8', type: 'dare', text: "Wear your shirt inside out for the rest of the game" },
    { id: 'd9', type: 'dare', text: "Let someone draw on your face with a marker" },
    { id: 'd10', type: 'dare', text: "Sing the chorus of your favorite song" },
    { id: 'd11', type: 'dare', text: "Do your best celebrity impression" },
    { id: 'd12', type: 'dare', text: "Call a friend and sing happy birthday to them" },
    { id: 'd13', type: 'dare', text: "Act out a movie scene without talking until someone guesses it" },
    { id: 'd14', type: 'dare', text: "Let someone style your hair however they want" },
    { id: 'd15', type: 'dare', text: "Hold a plank position until the next person finishes their turn" },
];

// 19+ Mode - Spicier prompts
export const adultTruths: Prompt[] = [
    { id: 'at1', type: 'truth', text: "What's the most embarrassing date you've ever been on?", spicy: true },
    { id: 'at2', type: 'truth', text: "What's the biggest lie you've ever told?", spicy: true },
    { id: 'at3', type: 'truth', text: "Have you ever ghosted someone? Why?", spicy: true },
    { id: 'at4', type: 'truth', text: "What's the pettiest reason you've stopped talking to someone?", spicy: true },
    { id: 'at5', type: 'truth', text: "What's the most rebellious thing you've done?", spicy: true },
    { id: 'at6', type: 'truth', text: "Have you ever had a secret you've never told anyone?", spicy: true },
    { id: 'at7', type: 'truth', text: "What's the craziest thing on your bucket list?", spicy: true },
    { id: 'at8', type: 'truth', text: "What's your most controversial opinion?", spicy: true },
    { id: 'at9', type: 'truth', text: "Have you ever said 'I love you' without meaning it?", spicy: true },
    { id: 'at10', type: 'truth', text: "What's the worst advice you've ever taken?", spicy: true },
    { id: 'at11', type: 'truth', text: "What's something you've done that you'd never tell your parents?", spicy: true },
    { id: 'at12', type: 'truth', text: "Who in this room would you trust with a secret?", spicy: true },
    { id: 'at13', type: 'truth', text: "What's the most spontaneous thing you've ever done?", spicy: true },
    { id: 'at14', type: 'truth', text: "Have you ever pretended to like something to impress someone?", spicy: true },
    { id: 'at15', type: 'truth', text: "What's a deal-breaker for you in relationships?", spicy: true },
];

export const adultDares: Prompt[] = [
    { id: 'ad1', type: 'dare', text: "Send a risky text to someone and show the group", spicy: true },
    { id: 'ad2', type: 'dare', text: "Let someone compose a text and send it to anyone in your contacts", spicy: true },
    { id: 'ad3', type: 'dare', text: "Do your best pick-up line on someone in the room", spicy: true },
    { id: 'ad4', type: 'dare', text: "Show your most embarrassing photo on your phone", spicy: true },
    { id: 'ad5', type: 'dare', text: "Call an ex and tell them you miss them (on speaker)", spicy: true },
    { id: 'ad6', type: 'dare', text: "Let someone else post anything to your Instagram story", spicy: true },
    { id: 'ad7', type: 'dare', text: "Do a dramatic reading of your last DM conversation", spicy: true },
    { id: 'ad8', type: 'dare', text: "Give a 30-second roast of the person to your left", spicy: true },
    { id: 'ad9', type: 'dare', text: "Exchange an article of clothing with someone in the room", spicy: true },
    { id: 'ad10', type: 'dare', text: "Let the group change your profile picture for 24 hours", spicy: true },
    { id: 'ad11', type: 'dare', text: "Demonstrate your go-to dance move", spicy: true },
    { id: 'ad12', type: 'dare', text: "Show your screen time report to the group", spicy: true },
    { id: 'ad13', type: 'dare', text: "Let someone go through your 'following' list and unfollow 3 people", spicy: true },
    { id: 'ad14', type: 'dare', text: "Tell the group your biggest 'ick'", spicy: true },
    { id: 'ad15', type: 'dare', text: "Act out your most embarrassing moment", spicy: true },
];

// Utility functions
export function getRandomPrompt(
    type: 'truth' | 'dare',
    ageMode: 'under18' | '19plus',
    usedIds: Set<string> = new Set()
): Prompt | null {
    const prompts = ageMode === 'under18'
        ? (type === 'truth' ? under18Truths : under18Dares)
        : (type === 'truth' ? adultTruths : adultDares);

    const available = prompts.filter(p => !usedIds.has(p.id));

    if (available.length === 0) return null;

    return available[Math.floor(Math.random() * available.length)];
}

export function shufflePrompts(prompts: Prompt[]): Prompt[] {
    const shuffled = [...prompts];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}
