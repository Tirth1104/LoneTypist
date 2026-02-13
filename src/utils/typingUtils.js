export const calculateWPM = (correctChars, timeElapsed) => {
    if (timeElapsed <= 0) return 0;
    const words = correctChars / 5;
    const minutes = timeElapsed / 60;
    return Math.round(words / minutes);
};

export const calculateAccuracy = (correctChars, totalCharsTyped) => {
    if (totalCharsTyped === 0) return 100;
    return Math.round((correctChars / totalCharsTyped) * 100);
};

// Expanded word list
const WORDS = [
    "the", "be", "to", "of", "and", "a", "in", "that", "have", "I",
    "it", "for", "not", "on", "with", "he", "as", "you", "do", "at",
    "this", "but", "his", "by", "from", "they", "we", "say", "her", "she",
    "or", "an", "will", "my", "one", "all", "would", "there", "their", "what",
    "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
    "when", "make", "can", "like", "time", "no", "just", "him", "know", "take",
    "people", "into", "year", "your", "good", "some", "could", "them", "see", "other",
    "than", "then", "now", "look", "only", "come", "its", "over", "think", "also",
    "back", "after", "use", "two", "how", "our", "work", "first", "well", "way",
    "even", "new", "want", "because", "any", "these", "give", "day", "most", "us",
    "react", "javascript", "code", "programming", "developer", "design", "system",
    "interface", "application", "browser", "server", "client", "database", "network",
    "function", "variable", "component", "hook", "state", "effect", "render", "dom",
    "virtual", "tree", "diff", "patch", "cycle", "mount", "update", "unmount"
];

// eslint-disable-next-line no-unused-vars
export const generateText = (_difficulty = 'easy', length = 50) => {
    let text = [];
    let previousIndex = -1;
    for (let i = 0; i < length; i++) {
        let randomIndex;
        // Avoid repeating the same word twice in a row
        do {
            randomIndex = Math.floor(Math.random() * WORDS.length);
        } while (randomIndex === previousIndex);

        text.push(WORDS[randomIndex]);
        previousIndex = randomIndex;
    }
    return text.join(" ");
};
