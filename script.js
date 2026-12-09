const chatForm = document.getElementById('chatForm');
const messageInput = document.getElementById('messageInput');
const chatMessages = document.getElementById('chatMessages');
const clearChatButton = document.getElementById('clearChat');


// Emotion keyword lists: English, French and emojis.
const emotionKeywords = {
  happy: ['happy', 'happiness', 'joy', 'joyful', 'excited', 'great', 'amazing', 'good day', 'content', 'heureux', 'heureuse', 'contente', 'content', 'joie', 'joyeux', 'magnifique', '😊', '😄', '😁', '🥰', '😍', '❤️', '💕', '✨', '🎉'],
  sad: ['sad', 'sadness', 'cry', 'crying', 'lonely', 'alone', 'hurt', 'disappointed', 'down', 'triste', 'tristesse', 'pleure', 'pleurer', 'seule', 'seul', 'déçu', 'deçu', '💔', '😔', '😢', '😭', '🥺'],
  anxious: ['anxious', 'anxiety', 'stress', 'stressed', 'worried', 'worry', 'scared', 'afraid', 'panic', 'overwhelmed', 'nervous', 'angoisse', 'angoissé', 'angoissée', 'stressé', 'stressée', 'inquiet', 'inquiète', 'peur', '😰', '😟', '😨', '😵‍💫'],
  angry: ['angry', 'anger', 'mad', 'furious', 'annoyed', 'hate', 'frustrated', 'frustration', 'fâché', 'faché', 'énervé', 'enerve', 'colère', 'rage', '😡', '🤬', '😤'],
  tired: ['tired', 'exhausted', 'sleepy', 'drained', 'burnt out', 'burned out', 'fatigue', 'fatigué', 'fatiguée', 'épuisé', 'epuise', 'crevé', 'crevée', '😴', '🥱', '💤'],
  love: ['love', 'crush', 'in love', 'romantic', 'miss you', 'miss him', 'miss her', 'affection', 'amour', 'amoureuse', 'amoureux', 'j’aime', 'je t’aime', '❤️', '💕', '💗', '🫶', '🥰', '😘', '💋']
};

const emotionResponses = {
  happy: [
    "Aww, I love hearing that! 🌷 Hold on to this little moment. What made you feel happy today?",
    "Your happiness deserves to be celebrated, even if it's for something small. ✨ Tell me more!",
    "That's lovely! Keep a little piece of this feeling with you. 💗"
  ],
  sad: [
    "I'm sorry things feel heavy right now. 🫂 You don't have to pretend you're okay here. Want to tell me what happened?",
    "That sounds difficult. Take your time, you don't have to explain everything at once. I'm listening. 🤍",
    "Sending you a gentle virtual hug. 🌷 Do you want to talk about what's making you feel this way?"
  ],
  anxious: [
    "Let's slow things down for a moment. Breathe in gently, then breathe out. 🌿 What's worrying you the most right now?",
    "When everything feels like too much, we can take it one little step at a time. What is the first thing on your mind? 🤍",
    "You don't need to figure everything out at once. Let's focus on just what's happening right now. 🫶"
  ],
  angry: [
    "It sounds like something really got to you. You can let it out here—what happened? 🌧️",
    "Your feelings are valid. Take a moment before reacting, if you can. Want to tell me what made you angry? 🤍",
    "That sounds frustrating. I'm listening, tell me the story."
  ],
  tired: [
    "Sounds like you've been carrying a lot. Maybe you deserve a little rest without feeling guilty. 🌙",
    "It's okay to pause. You don't have to be productive every second. Take care of yourself, okay? 🫧",
    "A tired mind needs kindness too. Is it physical tiredness, or has everything just been a lot lately? 🤍"
  ],
  love: [
    "Ooh, there's a little love in the air! 💗 Tell me everything—or just the part you're ready to share.",
    "That sounds like a feeling worth talking about. 🥰 What made you think of them?",
    "Love can make the simplest things feel special, can't it? 💌"
  ],
  neutral: [
    "I'm listening. 🌷 Tell me a little more about that.",
    "And how did that make you feel? 🤍",
    "I'm here for the conversation. What else is on your mind? ✨",
    "Hmm, tell me more—I want to understand. 🫶"
  ]
};


function detectEmotion(message) {
  const text = message.toLocaleLowerCase();
  let detectedEmotion = 'neutral';
  let highestScore = 0;

  for (const emotion in emotionKeywords) {
    let score = 0;
    for (const keyword of emotionKeywords[emotion]) {
      if (text.includes(keyword.toLocaleLowerCase())) score++;
    }
    if (score > highestScore) {
      highestScore = score;
      detectedEmotion = emotion;
    }
  }
  return detectedEmotion;
}


function getBotResponse(message) {
  const text = message.toLocaleLowerCase().trim();

  // Basic greetings and simple conversational intents.
  if (/^(hi|hello|hey|heyy|good morning|good evening|bonjour|salut|coucou)\b/.i.test(text)) {
    return "Hey you! 🌸 It's nice to see you here. How's your day going?";
  }
  if (text.includes('who are you') || text.includes('your name')) {
    return "I'm Moodly, a little chat companion designed to listen and respond to the feelings you share. 🌷 I'm not a human, but I'll do my best to make this conversation kind and welcoming.";
  }
  if (text.includes('thank')) {
    return "You're so welcome! 💗 I'm glad you shared that with me.";
  }
  if (text.includes('bye') || text.includes('good night') || text.includes('goodnight')) {
    return "Take gentle care of yourself, okay? 🌙 You're welcome back anytime.";
  }

  const emotion = detectEmotion(message);
  const replies = emotionResponses[emotion];
  return replies[Math.floor(Math.random() * replies.length)];
}


function addMessage(text, sender) {
  const row = document.createElement('div');
  row.classList.add('message-row', sender === 'user' ? 'user-row' : 'bot-row');

  if (sender === 'bot') {
    const avatar = document.createElement('div');
    avatar.className = 'mini-avatar';
    avatar.textContent = '♡';
    row.appendChild(avatar);
  }

  const wrap = document.createElement('div');
  wrap.className = 'message-wrap';
  const bubble = document.createElement('div');
  bubble.className = `bubble ${sender === 'user' ? 'user-bubble' : 'bot-bubble'}`;
  bubble.textContent = text; // textContent keeps user input from being interpreted as HTML.
  const time = document.createElement('time');
  time.textContent = getTime();
  wrap.append(bubble, time);
  row.appendChild(wrap);
  chatMessages.appendChild(row);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}


function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}


function showTypingThenReply(reply) {
  const row = document.createElement('div');
  row.className = 'message-row bot-row';
  row.id = 'typingRow';
  const avatar = document.createElement('div');
  avatar.className = 'mini-avatar';
  avatar.textContent = '♡';
  const wrap = document.createElement('div');
  wrap.className = 'message-wrap';
  const bubble = document.createElement('div');
  bubble.className = 'bubble bot-bubble typing-bubble';
  bubble.innerHTML = '<i></i><i></i><i></i>';
  wrap.appendChild(bubble);
  row.append(avatar, wrap);
  chatMessages.appendChild(row);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  window.setTimeout(() => {
    row.remove();
    addMessage(reply, 'bot');
  }, 750);
}


chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const message = messageInput.value.trim();
  if (!message) return;
  addMessage(message, 'user');
  messageInput.value = '';
  messageInput.focus();
  showTypingThenReply(getBotResponse(message));
});


// Quick suggestions send their text as if the user typed it.
document.querySelectorAll('.suggestion').forEach(button => {
  button.addEventListener('click', () => {
    messageInput.value = button.dataset.text;
    chatForm.requestSubmit();
  });
});


// Mood buttons send a starter sentence for the selected emotion.
const moodMessages = {
  happy: "I'm feeling happy today 😊",
  sad: "I'm feeling a little sad 🥺",
  anxious: "I'm feeling anxious 😰",
  angry: "I'm feeling angry 😤",
  tired: "I'm feeling tired 😴",
  love: "I'm feeling love 🥰"
};
document.querySelectorAll('.mood-choice').forEach(button => {
  button.addEventListener('click', () => {
    messageInput.value = moodMessages[button.dataset.mood];
    chatForm.requestSubmit();
  });
});


// Start fresh: restore the welcome message and clear conversation history.
clearChatButton.addEventListener('click', () => {
  chatMessages.innerHTML = '<div class="date-label">TODAY</div>';
  addMessage("Hi, lovely soul 🌷 I'm Moodly. You can tell me what's on your mind, even if it's just an emoji. How are you feeling today?", 'bot');
  messageInput.value = '';
  messageInput.focus();
});
