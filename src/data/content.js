/* ========= EDIT EVERYTHING HERE ========= */
export const CONTENT = {
  her: "Divya My Love",
  herShort: "Kuchu Puchu ❤️",
  him: "Bhavesh",
  birthdayLabel: "",
  passcode: process.env.NEXT_PUBLIC_PASSCODE, // 20 Dec (DDMM) — change to any 4-digit code you like
  passcodeHint: "Hint: Special Numbers...",
  // Playlist order = order they unlock:
  //  1) after the PIN is correct  2) when the main page opens  3) when "Blow out the candles" is clicked
  songs: [
    { src: "/song.mp3", title: "Our Song" },
    { src: "/song2.mp3", title: "Our Song" }, // put your mp3 in public/song2.mp3
    { src: "/song3.mp3", title: "Our Song" }, // put your mp3 in public/song3.mp3
  ],
  firstMeet: "2025-07-03", // date of the first meeting at her home
  wedding: "2027-11-13T10:00:00", // wedding date & time
  // letter: "Happy Birthday, Divya,\n\nMy true love, on this special day I wanted to give you something you can cherish forever. The best way I could think of was to make something you can open and smile at whenever you want. So I made you this small site.\n\nDon't get me wrong, this site is a love letter in the digital world. If we were born centuries ago, I would still have sent you a proper letter and hoped it would reach you on time.\n\nBefore you, I was a mess. I was everywhere, and still I was nowhere. You changed me in so many ways, and you brought out the best in me.\n\nI love you, Divya, my cutie little piece of pie. You are my world, my universe, my everything.\n\nI want you to know this: we will fight, we will argue, and I will annoy the hell out of you at times. But I will be there for you through and through, till the day I die. That's the promise I'm making to you.\n\nI hope you have a lovely day. Once again, Happy Birthday.\n\nFrom your kuchupuchu,\nBhavesh",
  letter: "Happy Birthday, Divya 🎂❤️,\n\nMy true love, on this special day I wanted to give you something you can cherish forever. The best way I could think of was to make something you can open and smile at whenever you want. So I made you this small site 🎁\n\nDon't get me wrong, this site is a love letter in the digital world 💌 If we were born centuries ago, I would still have sent you a proper letter and hoped it would reach you on time.\n\nBefore you, I was a mess. I was everywhere, and still I was nowhere. You changed me in so many ways, and you brought out the best in me ✨\n\nI love you, Divya, my cutie little piece of pie 🥧💕 You are my world, my universe, my everything 🌍🌌\n\nI want you to know this: we will fight, we will argue, and I will annoy the hell out of you at times 😅 But I will be there for you through and through, till the day I die. That's the promise I'm making to you 🤞💍\n\nI hope you have a lovely day 🥳 Once again, Happy Birthday 🎉\n\nFrom your Kuchu Puchu 😘,\nBhavesh",
  chapters: [
  {
    when: "Our first date",
    title: "By Rajsamand Lake",
    sticker: "🌊",
    text: "Our first time out, just the two of us by the water. This is where we held hands for the first time. We talked for hours and hours, and I didn't want the day to end.",
    photos: [
      ["/images/The-Lake-1.jpeg", "First date by lake 🌊"],
      ["/images/The-Lake-2.jpeg", "Hours felt like minutes ❤️"],
    ],
  },
  {
    when: "The second time",
    title: "A quiet day at your home then temple visit",
    sticker: "🎬",
    text: "We spent the day at your home, had good laugh, and then visited the temple.",
    photos: [
      ["/images/Temple-1.jpeg", "Good laughs"],
      ["/images/Temple-2.jpeg", "Blessings 🙏"],
    ],
  },
  {
    when: "The Third time",
    title: "A quiet day at my home",
    sticker: "🎬",
    text: "No big plans. We stayed in, watched movies together, and just enjoyed being in the same room. It was simple, and it was perfect.",
    photos: [
      ["/images/image-home-gardern1.jpeg", "Perfect day"],
      ["/images/image-home-gardern2.jpeg", "Simple & perfect"],
    ],
  },
  {
    when: "The fourth time",
    title: "You came with your parents",
    sticker: "👨‍👩‍👧",
    text: "You came to my house with your parents. And it started to feel like you belonged there.",
    photos: [
      ["/images/Home1.jpeg", "Felt like you belonged"],
      ["/images/Home2.jpeg", "Us & ❤️"],
    ],
  },
  {
    when: "The fifth time",
    title: "My birthday, your gift",
    sticker: "🎁",
    text: "You came with a gift box for my birthday. We celebrated together, and I loved the gift. What I loved more was that you came.",
    photos: [
      ["/images/MyBDay-1.jpeg", "You cared"],
      ["/images/MyBDay-2.jpeg", "Best gift: you 🎁"],
    ],
  },
  {
    when: "Our sixth time",
    title: "A day at the timezone",
    sticker: "🎮",
    text: "Fun evening at timezone with games and laughter.",
    photos: [
      ["/images/arc-1.jpeg", "Game on 🎮"],
      ["/images/arc-2.jpeg", "Laughing again"],
    ],
  },
  {
    when: "Our second date",
    title: "A day at the mall",
    sticker: "🛍️",
    text: "We did some window shopping, ate good food, and spent the whole day together. Someday we won't have to count our outings.",
    photos: [
      ["/images/Mall-1.jpeg", "Window shopping"],
      ["/images/Mall-2.jpeg", "Not counting outings soon"],
    ],
  },
  {
    when: "Today · 20 Dec",
    title: "Celebrating you, my fiancée",
    sticker: "🎂",
    text: "Now it's your turn. Here's to your birthday, your smile, and every celebration still ahead of us.",
    photos: [
      ["/images/BDay.jpeg", "Your smile 🎂"],
      ["/images/BDay-2.jpeg", "Make a wish, love"],
    ],
  },
  ],
  letters: [
    {
      t: "you miss me",
      sticker: "💌",
      b: "I miss you too, more than I say.\n\nClose your eyes and remember the afternoon we talked until it got dark. I'm that close, always.",
    },
    {
      t: "you're stressed",
      sticker: "🌷",
      b: "Breathe, Divya. You've handled harder days than this.\n\nI'm proud of you, and I'm on your side whatever happens.",
    },
    {
      t: "you can't sleep",
      sticker: "🌙",
      b: "Put the phone down for a second.\n\nThink of the lake, the water, and us sitting there. Sleep well, my love.",
    },
    {
      t: "you want a birthday smile",
      sticker: "🧁",
      b: "Happy Birthday again, Baacha!\n\nYou deserve cake, laughter, and the softest, happiest year ahead. I'm so glad I get to be part of it.",
    },
  ],
  reasons: [
    // Playful and sweet
    "Your smile makes my day brighter.",
    "The way you laugh at your own jokes before you finish them.",
    "I love the way you try to hide your smile when I make you laugh.",
    "I love when my stupid jokes make you laugh.",
    "I love to tease you, and I love when you get mad at me.",
    "I love the way you make me mad sometimes, but I love you even more for it.",
    "I love the way you try to lie to me, but I can always tell.",
    "I love the way you say my name.",
    "I love the way you look at me.",
    "I love when you hold my hand.",

    // The little things
    "I love the way you remember the little things I say.",
    "I love when you surprise me with little things.",
    "I love when you tell me about your day.",
    "You are my favorite person to spend time with.",
    "You are my partner in crime.",
    "I love the way you explore new things with me, even when you're scared.",

    // Who you are
    "I love the way you care for everyone around you.",
    "You are kind to everyone, without even trying.",
    "I love the way you defend me when I'm not around, even when you don't have to.",
    "I love when you speak your mind, even when it's hard.",
    "I love when you share your thoughts with me.",

    // How you love me
    "You bring me peace when the world is loud.",
    "You make me laugh when I feel down.",
    "You hold me when I feel weak.",
    "You never judge me for being myself.",
    "You love me even when I'm not at my best.",
    "I love the way you try to make me happy when I'm sad.",
    "You make me feel secure.",
    "You make me feel like I'm enough, even when I feel like I'm not.",
    "You were brave enough to trust me when everyone else doubted me.",
    "You make me want to be better every single day.",

    // Deeper
    "You give me hope when I feel hopeless.",
    "You give me courage when I feel scared.",
    "You give me strength when I feel weak.",
    "You are the reason I believe in love once again.",
    "You are the reason I believe in myself once again.",
    "You are my safe place.",
    "Home feels like home the moment you're in it.",
    "You are my best friend, and my rock.",
    "You are my sunshine on a cloudy day.",

    // Finale
    "You are my favorite hello and my hardest goodbye.",
    "You make me feel like the luckiest person alive.",
    "Every 20th December is now my favorite day of the year.",
    "You are my hope, my light, and my reason to keep going.",
    "You are my everything.",
  ],
  finale: {
    heading: "Make a wish, Darling",
    subtext: "Happy Birthday, my love. Tap below to blow out your candles.",
    buttonLabel: "Blow out the candles 🎂",
    wishMessage: "May every wish you just made come true, Divya. Happy Birthday! ✨",
  },
  weddingButtonLabel: "Wedding files 💍",
  weddingTitle: "Our Wedding Files",
  weddingSubtitle: "A little peek at our forever",
  // put 4–5 photos in public/images/ with these names (missing ones are skipped automatically)
  weddingPhotos: [
    ["/images/wedding-1.jpeg", "💍"],
    ["/images/wedding-2.jpeg", "❤️"],
    ["/images/wedding-3.jpeg", "✨"],
    ["/images/wedding-4.jpeg", "🥂"],
    ["/images/wedding-5.jpeg", "Here's to our forever 💕"],
  ],
  secret:
    "If you're reading this, you found the tiny heart at the very bottom.\n\nThat's one of my favorite things about you, Divya — you notice the small details.\n\nHappy Birthday, my love. Here's my promise: I'll keep finding little ways to make you smile, every year.",
  eggTaps: 5,
};
