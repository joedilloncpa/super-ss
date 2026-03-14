export type StepType =
  | "intro"
  | "lesson"
  | "practice_words"
  | "practice_sentences"
  | "rate"
  | "complete";

export interface WordItem {
  word: string;
  emoji: string;
  position: "start" | "middle" | "end" | "blend";
}

export interface LessonSection {
  heading: string;
  body: string;
}

export interface ExerciseStep {
  id: string;
  type: StepType;
  title: string;
  instruction?: string;
  content?: string;
  tip?: string;
  sections?: LessonSection[];
  words?: WordItem[];
  sentences?: string[];
}

export interface DayData {
  dayNumber: number;
  weekNumber: number;
  title: string;
  subtitle: string;
  emoji: string;
  steps: ExerciseStep[];
}

export interface WeekData {
  weekNumber: number;
  title: string;
  subtitle: string;
  description: string;
  color: string;
  gradientFrom: string;
  gradientTo: string;
  emoji: string;
  badgeName: string;
  badgeEmoji: string;
  days: DayData[];
}

// ─────────────────────────────────────────────
// WEEK 1 — "Snake School" — Sound Awareness
// ─────────────────────────────────────────────
const week1: WeekData = {
  weekNumber: 1,
  title: "Snake School",
  subtitle: "Learning the S Sound",
  description:
    "Meet the S sound! Learn where to put your tongue and practice your first S words.",
  color: "purple",
  gradientFrom: "#7C3AED",
  gradientTo: "#A855F7",
  emoji: "🐍",
  badgeName: "Snake Charmer",
  badgeEmoji: "🐍",
  days: [
    {
      dayNumber: 1,
      weekNumber: 1,
      title: "Meet the S Sound",
      subtitle: "Discover your new superpower!",
      emoji: "⭐",
      steps: [
        {
          id: "w1d1-intro",
          type: "intro",
          title: "Meet the S Sound",
          content:
            "Today you're going to discover a brand-new superpower — the S sound! 🌟 Lots of kids learn to make this sound, and YOU can totally do it. Let's get started!",
        },
        {
          id: "w1d1-lesson1",
          type: "lesson",
          title: "S vs TH — What's the difference?",
          sections: [
            {
              heading: "The TH Sound 🙈",
              body: 'When you make the "TH" sound (like in "the"), your tongue sneaks out between your teeth. You can feel it sticking out! Try it — touch your tongue to your top teeth.',
            },
            {
              heading: "The S Sound 🐍",
              body: 'When you make the "S" sound, your tongue hides INSIDE your mouth. It lives just behind your top teeth — but it never goes between them. Think of it like your tongue is playing hide-and-seek!',
            },
          ],
          tip: "💡 Try this: smile a little, then blow air gently. That hissing sound? That's S!",
        },
        {
          id: "w1d1-lesson2",
          type: "lesson",
          title: "The Snake Trick 🐍",
          content:
            "Here's the secret: imagine you ARE a snake. Snakes make a long hissing sound — sssssss! Your tongue stays inside, and the air flows through the sides of your tongue, past your teeth.",
          sections: [
            {
              heading: "Step 1",
              body: "Put the tip of your tongue near (but NOT touching) the back of your top front teeth.",
            },
            {
              heading: "Step 2",
              body: "Smile a tiny bit.",
            },
            {
              heading: "Step 3",
              body: 'Blow air gently and smoothly. Listen for the "ssss" sound!',
            },
          ],
          tip: '💡 It should sound like air escaping from a balloon: "ssssss"',
        },
        {
          id: "w1d1-practice",
          type: "practice_words",
          title: "Snake Sounds 🐍",
          instruction:
            'Practice making the S sound! Say "ssssss" with each picture — hold it for 3 whole seconds each time. Remember: tongue INSIDE, smile, and blow!',
          words: [
            { word: "ssssss", emoji: "🐍", position: "start" },
            { word: "ssssss", emoji: "🌬️", position: "start" },
            { word: "ssssss", emoji: "😁", position: "start" },
            { word: "ssssss", emoji: "🎈", position: "start" },
            { word: "ssssss", emoji: "⭐", position: "start" },
          ],
        },
        {
          id: "w1d1-rate",
          type: "rate",
          title: "How did you do?",
        },
        {
          id: "w1d1-complete",
          type: "complete",
          title: "Amazing work today!",
          content:
            "You learned the most important secret — where to put your tongue for the S sound! Come back tomorrow to practice more.",
        },
      ],
    },
    {
      dayNumber: 2,
      weekNumber: 1,
      title: "Tongue Training",
      subtitle: "Getting your tongue in shape!",
      emoji: "💪",
      steps: [
        {
          id: "w1d2-intro",
          type: "intro",
          title: "Tongue Training Day!",
          content:
            "Yesterday you learned the big secret about the S sound. Today we're going to train your tongue to get really good at it. Think of it like a workout — but for your tongue! 💪",
        },
        {
          id: "w1d2-lesson",
          type: "lesson",
          title: "Quick Reminder 🧠",
          sections: [
            {
              heading: "Remember the Snake Trick?",
              body: "Tongue tip near (not touching) the back of your top teeth. Smile a little. Blow air smoothly. SSSSSS!",
            },
            {
              heading: "The Slide Trick",
              body: 'Imagine your tongue is a slide at the playground. The air goes down the slide and through your teeth — ssss! The slide stays INSIDE the playground (your mouth), never outside!',
            },
          ],
          tip: "💡 Check yourself in a mirror if you can. Your tongue should be invisible when you say S!",
        },
        {
          id: "w1d2-practice",
          type: "practice_words",
          title: "S Syllables",
          instruction:
            "Practice each syllable. Say it slowly and clearly, making sure your tongue is in the right spot. Say each one 3 times!",
          words: [
            { word: "sa", emoji: "🌊", position: "start" },
            { word: "see", emoji: "👀", position: "start" },
            { word: "si", emoji: "🎵", position: "start" },
            { word: "so", emoji: "😮", position: "start" },
            { word: "su", emoji: "🌞", position: "start" },
            { word: "ssa", emoji: "🐍", position: "start" },
            { word: "sse", emoji: "🌿", position: "start" },
            { word: "ssi", emoji: "✨", position: "start" },
          ],
        },
        {
          id: "w1d2-rate",
          type: "rate",
          title: "How did your tongue feel?",
        },
        {
          id: "w1d2-complete",
          type: "complete",
          title: "Tongue training complete! 💪",
          content:
            "Your tongue is getting stronger every day! Practice those syllables tonight if you want extra practice.",
        },
      ],
    },
    {
      dayNumber: 3,
      weekNumber: 1,
      title: "First S Words!",
      subtitle: "Your first real S words",
      emoji: "🌟",
      steps: [
        {
          id: "w1d3-intro",
          type: "intro",
          title: "First Real S Words!",
          content:
            "You've been practicing the S sound — now it's time to use it in real words! Today's words all start with S. Take your time with each one. 🌟",
        },
        {
          id: "w1d3-lesson",
          type: "lesson",
          title: "Start S Words",
          content:
            "When S is at the START of a word, get your tongue ready BEFORE you start saying the word. Take a tiny breath, get your tongue in position, then go!",
          tip: "💡 Slow down! It's better to say it right slowly than to rush and say it wrong.",
        },
        {
          id: "w1d3-practice",
          type: "practice_words",
          title: "S Words — Start!",
          instruction:
            "Say each word clearly. Remember: tongue inside, smile, and let the air flow. Take your time!",
          words: [
            { word: "sun", emoji: "☀️", position: "start" },
            { word: "sit", emoji: "🪑", position: "start" },
            { word: "see", emoji: "👁️", position: "start" },
            { word: "say", emoji: "💬", position: "start" },
            { word: "set", emoji: "⚙️", position: "start" },
            { word: "sip", emoji: "🧃", position: "start" },
            { word: "sob", emoji: "😢", position: "start" },
            { word: "sad", emoji: "😞", position: "start" },
            { word: "sat", emoji: "🐱", position: "start" },
            { word: "six", emoji: "6️⃣", position: "start" },
          ],
        },
        {
          id: "w1d3-rate",
          type: "rate",
          title: "How were your S words?",
        },
        {
          id: "w1d3-complete",
          type: "complete",
          title: "You said real S words! 🌟",
          content:
            "Those are REAL words with the S sound! You're already making great progress. See you tomorrow!",
        },
      ],
    },
    {
      dayNumber: 4,
      weekNumber: 1,
      title: "More S Words!",
      subtitle: "Building up your S word collection",
      emoji: "🎒",
      steps: [
        {
          id: "w1d4-intro",
          type: "intro",
          title: "Growing Your S Collection!",
          content:
            "Ready for more S words? Today we have some longer ones. Remember your tongue trick — you've got this! 🎒",
        },
        {
          id: "w1d4-practice",
          type: "practice_words",
          title: "More S Words",
          instruction:
            "Here are bigger S words! Say each one carefully. If a word is tricky, say it super slowly first, then try it at normal speed.",
          words: [
            { word: "sand", emoji: "🏖️", position: "start" },
            { word: "soap", emoji: "🧼", position: "start" },
            { word: "sock", emoji: "🧦", position: "start" },
            { word: "soup", emoji: "🍜", position: "start" },
            { word: "safe", emoji: "🔒", position: "start" },
            { word: "same", emoji: "👯", position: "start" },
            { word: "seal", emoji: "🦭", position: "start" },
            { word: "seed", emoji: "🌱", position: "start" },
            { word: "sing", emoji: "🎤", position: "start" },
            { word: "soft", emoji: "🧸", position: "start" },
          ],
        },
        {
          id: "w1d4-practice2",
          type: "practice_sentences",
          title: "Mini S Phrases",
          instruction: "Now try saying these short phrases!",
          sentences: [
            "see the sun ☀️",
            "soft soap 🧼",
            "sit and sing 🎤",
            "a silly seal 🦭",
          ],
        },
        {
          id: "w1d4-rate",
          type: "rate",
          title: "How did the longer words feel?",
        },
        {
          id: "w1d4-complete",
          type: "complete",
          title: "Look at all those S words you know! 🎒",
          content:
            "You're building such a great collection of S words! One more day in Week 1 — let's finish strong!",
        },
      ],
    },
    {
      dayNumber: 5,
      weekNumber: 1,
      title: "Week 1 Star Day! 🌟",
      subtitle: "Celebrate how far you've come!",
      emoji: "🏆",
      steps: [
        {
          id: "w1d5-intro",
          type: "intro",
          title: "Week 1 Star Day! 🌟",
          content:
            "This is a BIG day — you're finishing your first week! Let's show off everything you've learned. You're going to do amazingly! 🏆",
        },
        {
          id: "w1d5-lesson",
          type: "lesson",
          title: "What you've learned! 🧠",
          sections: [
            {
              heading: "Your Tongue Trick",
              body: "Tongue tip near the back of top teeth — not between teeth! Like a snake hiding inside.",
            },
            {
              heading: "The Feel",
              body: "Air flows smoothly through your teeth. It should feel like a gentle breeze, not a big puff.",
            },
            {
              heading: "The Look",
              body: "When you say S, no one should be able to see your tongue. It stays hidden inside!",
            },
          ],
          tip: "💡 You've practiced this for 5 days — your tongue is getting SO much better!",
        },
        {
          id: "w1d5-practice",
          type: "practice_words",
          title: "Best-of Week 1 Words",
          instruction:
            "Show off your S sound with all of these! Say each one carefully and clearly.",
          words: [
            { word: "sun", emoji: "☀️", position: "start" },
            { word: "seal", emoji: "🦭", position: "start" },
            { word: "sing", emoji: "🎤", position: "start" },
            { word: "sand", emoji: "🏖️", position: "start" },
            { word: "soup", emoji: "🍜", position: "start" },
            { word: "safe", emoji: "🔒", position: "start" },
            { word: "sock", emoji: "🧦", position: "start" },
            { word: "seed", emoji: "🌱", position: "start" },
          ],
        },
        {
          id: "w1d5-challenge",
          type: "practice_sentences",
          title: "Week 1 Challenge!",
          instruction:
            "Read each sentence out loud. Take your time and make every S count!",
          sentences: [
            "Sandy the seal sits in the sun. ☀️",
            "Six soft socks! 🧦",
            "Sam sings a sweet song. 🎵",
            "See the tiny seeds. 🌱",
          ],
        },
        {
          id: "w1d5-rate",
          type: "rate",
          title: "How did your whole first week feel?",
        },
        {
          id: "w1d5-complete",
          type: "complete",
          title: "You finished Week 1! 🏆",
          content:
            "YOU DID IT! A whole week of S practice! You've earned your first badge and you are officially a Snake Charmer! 🐍 Week 2 is going to be even more fun!",
        },
      ],
    },
  ],
};

// ─────────────────────────────────────────────
// WEEK 2 — "S Word Safari" — Words & Syllables
// ─────────────────────────────────────────────
const week2: WeekData = {
  weekNumber: 2,
  title: "S Word Safari",
  subtitle: "Hunting S words everywhere!",
  description:
    "S hides everywhere — at the start, middle, and end of words, and in blends! Let's hunt them all down.",
  color: "blue",
  gradientFrom: "#2563EB",
  gradientTo: "#06B6D4",
  emoji: "🦒",
  badgeName: "Safari Explorer",
  badgeEmoji: "🦒",
  days: [
    {
      dayNumber: 6,
      weekNumber: 2,
      title: "S at the Start",
      subtitle: "Bigger and better S words!",
      emoji: "🚀",
      steps: [
        {
          id: "w2d6-intro",
          type: "intro",
          title: "Welcome to the S Word Safari!",
          content:
            "Week 2! You've already learned SO much. Now we're going on a safari to find S words everywhere. Today's mission: S words at the start! 🚀",
        },
        {
          id: "w2d6-lesson",
          type: "lesson",
          title: "Level Up Your S Words!",
          content:
            "This week's words are longer and more interesting. The trick is still the same — tongue ready BEFORE you say the word — but now we'll practice words with more letters after the S.",
          tip: "💡 Say it in slow motion first: break the word into parts. 'Sum-mer'. Then put it back together at normal speed.",
        },
        {
          id: "w2d6-practice",
          type: "practice_words",
          title: "Safari S Words",
          instruction:
            "These words all start with S. Say each one loud and proud!",
          words: [
            { word: "summer", emoji: "🌞", position: "start" },
            { word: "silver", emoji: "🪙", position: "start" },
            { word: "silly", emoji: "🤪", position: "start" },
            { word: "sister", emoji: "👧", position: "start" },
            { word: "seven", emoji: "7️⃣", position: "start" },
            { word: "soccer", emoji: "⚽", position: "start" },
            { word: "salad", emoji: "🥗", position: "start" },
            { word: "secret", emoji: "🤫", position: "start" },
            { word: "super", emoji: "🦸", position: "start" },
            { word: "sunset", emoji: "🌅", position: "start" },
          ],
        },
        {
          id: "w2d6-rate",
          type: "rate",
          title: "How did those bigger words feel?",
        },
        {
          id: "w2d6-complete",
          type: "complete",
          title: "Safari Day 1 complete! 🦒",
          content:
            "Those were big S words and you tackled them! Your S sound is getting stronger every single day.",
        },
      ],
    },
    {
      dayNumber: 7,
      weekNumber: 2,
      title: "S in the Middle",
      subtitle: "S hides in the middle too!",
      emoji: "🔍",
      steps: [
        {
          id: "w2d7-intro",
          type: "intro",
          title: "S Hides in the Middle!",
          content:
            "Today we're detectives! We're looking for S hiding in the MIDDLE of words. It's trickier — but you're ready for it! 🔍",
        },
        {
          id: "w2d7-lesson",
          type: "lesson",
          title: "S in the Middle",
          content:
            "When S is in the middle of a word, you have to make sure you don't rush past it. Take a tiny moment when you get to the S part to make it clear.",
          sections: [
            {
              heading: "Example: 'lesson'",
              body: "Say it in two parts: 'les' ... 'son'. The S is at the start of the second part. Make sure your tongue is in the right spot!",
            },
          ],
          tip: "💡 Tap your finger on your leg each time you get to an S sound. It helps you focus!",
        },
        {
          id: "w2d7-practice",
          type: "practice_words",
          title: "Middle S Words",
          instruction:
            "The S is hiding in the middle of each word. Can you find it and say it right?",
          words: [
            { word: "lesson", emoji: "📖", position: "middle" },
            { word: "missing", emoji: "❓", position: "middle" },
            { word: "classic", emoji: "🏆", position: "middle" },
            { word: "basic", emoji: "⭐", position: "middle" },
            { word: "music", emoji: "🎵", position: "middle" },
            { word: "castle", emoji: "🏰", position: "middle" },
            { word: "massive", emoji: "🐘", position: "middle" },
            { word: "muscle", emoji: "💪", position: "middle" },
            { word: "blossom", emoji: "🌸", position: "middle" },
            { word: "passage", emoji: "🚪", position: "middle" },
          ],
        },
        {
          id: "w2d7-rate",
          type: "rate",
          title: "How did the middle S words go?",
        },
        {
          id: "w2d7-complete",
          type: "complete",
          title: "You found the hidden S! 🔍",
          content:
            "Middle-of-word S sounds are tricky, and you did it! Detective skills unlocked! 🕵️",
        },
      ],
    },
    {
      dayNumber: 8,
      weekNumber: 2,
      title: "S at the End",
      subtitle: "Don't forget the S at the end!",
      emoji: "🎯",
      steps: [
        {
          id: "w2d8-intro",
          type: "intro",
          title: "S at the End!",
          content:
            "Today's mission: finishing strong! S at the END of words. A lot of kids forget the last sound — but not you. Let's nail those ending S's! 🎯",
        },
        {
          id: "w2d8-lesson",
          type: "lesson",
          title: "Ending S",
          content:
            "When S is at the END of a word, you have to remember to actually say it! Don't let the word just trail off. End with a clear 'ss' sound.",
          sections: [
            {
              heading: "Example: 'bus'",
              body: "Say 'buh'... now add 'ss'. 'Buss'. The word ends with a clear S sound!",
            },
            {
              heading: "Example: 'grass'",
              body: "Say 'gra'... now add 'ss'. 'Grass'. Feel that ending S? Make it strong!",
            },
          ],
          tip: "💡 Bonus: most words that end in -s, -ss, -ce are ending S sounds!",
        },
        {
          id: "w2d8-practice",
          type: "practice_words",
          title: "Ending S Words",
          instruction:
            "Each word ends with the S sound. Make sure you say that ending S loud and clear!",
          words: [
            { word: "yes", emoji: "✅", position: "end" },
            { word: "bus", emoji: "🚌", position: "end" },
            { word: "grass", emoji: "🌿", position: "end" },
            { word: "class", emoji: "🏫", position: "end" },
            { word: "dress", emoji: "👗", position: "end" },
            { word: "miss", emoji: "💌", position: "end" },
            { word: "pass", emoji: "📝", position: "end" },
            { word: "boss", emoji: "👔", position: "end" },
            { word: "cross", emoji: "➕", position: "end" },
            { word: "plus", emoji: "➕", position: "end" },
          ],
        },
        {
          id: "w2d8-rate",
          type: "rate",
          title: "How were those ending S words?",
        },
        {
          id: "w2d8-complete",
          type: "complete",
          title: "Ending S mastered! 🎯",
          content:
            "Start, middle, AND end — you're finding the S sound everywhere now! Tomorrow: S blends!",
        },
      ],
    },
    {
      dayNumber: 9,
      weekNumber: 2,
      title: "S Blends",
      subtitle: "S + another sound = power combo!",
      emoji: "⚡",
      steps: [
        {
          id: "w2d9-intro",
          type: "intro",
          title: "S Blends — Power Combos!",
          content:
            "Get ready for something super cool — S BLENDS! That's when S teams up with another consonant to make a power combo. Like 'sl', 'sm', 'sn', 'sp', 'st'! ⚡",
        },
        {
          id: "w2d9-lesson",
          type: "lesson",
          title: "How Blends Work",
          content:
            "In a blend, you say both letters — quickly but clearly. The S sound comes first, then flows right into the next sound.",
          sections: [
            {
              heading: "SL — like a slide!",
              body: "ssss-l. Put them together: sl. 'Slide', 'sleep', 'slow'",
            },
            {
              heading: "SM — like a smile!",
              body: "ssss-m. Put them together: sm. 'Smile', 'small', 'smell'",
            },
            {
              heading: "SN — like a snake!",
              body: "ssss-n. Put them together: sn. 'Snake', 'snow', 'snack'",
            },
            {
              heading: "ST — like a star!",
              body: "ssss-t. Put them together: st. 'Star', 'stop', 'stone'",
            },
          ],
          tip: "💡 Say the S sound first and let it flow into the next sound without stopping!",
        },
        {
          id: "w2d9-practice",
          type: "practice_words",
          title: "S Blend Words",
          instruction:
            "Say each S blend word. Let the S flow smoothly into the next letter!",
          words: [
            { word: "slide", emoji: "🛝", position: "blend" },
            { word: "sleep", emoji: "😴", position: "blend" },
            { word: "slow", emoji: "🐌", position: "blend" },
            { word: "smile", emoji: "😊", position: "blend" },
            { word: "small", emoji: "🐜", position: "blend" },
            { word: "smell", emoji: "👃", position: "blend" },
            { word: "snake", emoji: "🐍", position: "blend" },
            { word: "snow", emoji: "❄️", position: "blend" },
            { word: "snack", emoji: "🍎", position: "blend" },
            { word: "star", emoji: "⭐", position: "blend" },
            { word: "stop", emoji: "🛑", position: "blend" },
            { word: "stone", emoji: "🪨", position: "blend" },
          ],
        },
        {
          id: "w2d9-rate",
          type: "rate",
          title: "How were the blends?",
        },
        {
          id: "w2d9-complete",
          type: "complete",
          title: "S blends? You've got them! ⚡",
          content:
            "S blends are one of the trickiest things, and you worked through them! You're getting SO good at this.",
        },
      ],
    },
    {
      dayNumber: 10,
      weekNumber: 2,
      title: "Safari Star Day! 🦒",
      subtitle: "Show off everything you've learned!",
      emoji: "🏅",
      steps: [
        {
          id: "w2d10-intro",
          type: "intro",
          title: "Safari Star Day!",
          content:
            "You've explored S words at the start, middle, end, AND in blends! Today is your chance to show off everything. You're a true safari explorer! 🦒",
        },
        {
          id: "w2d10-practice",
          type: "practice_words",
          title: "Safari Word Mix",
          instruction:
            "These words have S in all different positions. Show off your skills!",
          words: [
            { word: "sunset", emoji: "🌅", position: "start" },
            { word: "blossom", emoji: "🌸", position: "middle" },
            { word: "dress", emoji: "👗", position: "end" },
            { word: "smile", emoji: "😊", position: "blend" },
            { word: "sister", emoji: "👧", position: "start" },
            { word: "classic", emoji: "🎵", position: "middle" },
            { word: "grass", emoji: "🌿", position: "end" },
            { word: "snake", emoji: "🐍", position: "blend" },
          ],
        },
        {
          id: "w2d10-challenge",
          type: "practice_sentences",
          title: "Safari Sentences",
          instruction:
            "Read each sentence carefully. Take your time with every S sound!",
          sentences: [
            "Sam the snake slides in the soft grass. 🌿",
            "Six silly seals sat by the sea. 🦭",
            "Sara smiled at her sweet sister. 😊",
            "The super small snack smells so good! 😋",
          ],
        },
        {
          id: "w2d10-rate",
          type: "rate",
          title: "How was Week 2?",
        },
        {
          id: "w2d10-complete",
          type: "complete",
          title: "Week 2 Complete! 🦒",
          content:
            "TWO WEEKS DOWN! You are an official Safari Explorer! 🦒 You can find S sounds everywhere — at the start, middle, end, and in blends. Week 3 is where the real adventure begins!",
        },
      ],
    },
  ],
};

// ─────────────────────────────────────────────
// WEEK 3 — "Sentence Superstar" — Phrases & Sentences
// ─────────────────────────────────────────────
const week3: WeekData = {
  weekNumber: 3,
  title: "Sentence Superstar",
  subtitle: "Using S in real sentences!",
  description:
    "You know S words — now let's use them in real sentences. This is where things get really exciting!",
  color: "green",
  gradientFrom: "#059669",
  gradientTo: "#10B981",
  emoji: "🌟",
  badgeName: "Sentence Superstar",
  badgeEmoji: "🌟",
  days: [
    {
      dayNumber: 11,
      weekNumber: 3,
      title: "S Phrases",
      subtitle: "Short and sweet S phrases!",
      emoji: "💬",
      steps: [
        {
          id: "w3d11-intro",
          type: "intro",
          title: "Time for Phrases!",
          content:
            "You've been crushing individual words. Now let's put words TOGETHER into phrases and sentences. This is the next level — and you're totally ready! 💬",
        },
        {
          id: "w3d11-lesson",
          type: "lesson",
          title: "S Phrases",
          content:
            "A phrase is a small group of words together. When you say a phrase, you don't need to pause between words — it should flow naturally. But make sure every S sound is clear!",
          tip: "💡 Say the phrase slowly once, then at normal speed. Both should sound good!",
        },
        {
          id: "w3d11-practice",
          type: "practice_sentences",
          title: "S Phrases to Practice",
          instruction:
            "Say each phrase clearly. Slow down if you need to — you can always speed up when it feels easy!",
          sentences: [
            "see the stars ⭐",
            "silly snake 🐍",
            "sunny Saturday ☀️",
            "seven silver coins 🪙",
            "soft and sweet 🍯",
            "a super surprise 🎁",
            "sliding down slowly 🛝",
            "small but strong 💪",
          ],
        },
        {
          id: "w3d11-rate",
          type: "rate",
          title: "How were the phrases?",
        },
        {
          id: "w3d11-complete",
          type: "complete",
          title: "Phrase master! 💬",
          content:
            "Phrases feel natural, right? That's your S sound becoming part of how you speak! Keep it up!",
        },
      ],
    },
    {
      dayNumber: 12,
      weekNumber: 3,
      title: "Simple Sentences",
      subtitle: "Full sentences with S!",
      emoji: "📝",
      steps: [
        {
          id: "w3d12-intro",
          type: "intro",
          title: "Full Sentences!",
          content:
            "Phrases are great — but today we're leveling all the way up to full sentences! These sentences have LOTS of S words in them. Get your S sound ready! 📝",
        },
        {
          id: "w3d12-practice",
          type: "practice_sentences",
          title: "S Sentences",
          instruction:
            "Read each sentence out loud. Take a breath before you start, and make every S sound count!",
          sentences: [
            "Sam sees the sunny sky. ☀️",
            "Sara sits on the soft steps. 🪜",
            "Six snakes slide slowly. 🐍",
            "The soup smells so good! 🍜",
            "Sammy the seal can swim fast. 🦭",
            "See those super shiny stars? ⭐",
          ],
        },
        {
          id: "w3d12-rate",
          type: "rate",
          title: "How were the full sentences?",
        },
        {
          id: "w3d12-complete",
          type: "complete",
          title: "Full sentences! You're a star! 📝",
          content:
            "Full sentences with multiple S words — and you did it! This is REAL progress. Your S sound is becoming part of your natural speech!",
        },
      ],
    },
    {
      dayNumber: 13,
      weekNumber: 3,
      title: "Story Sentences",
      subtitle: "S sounds in a little story!",
      emoji: "📚",
      steps: [
        {
          id: "w3d13-intro",
          type: "intro",
          title: "Story Time!",
          content:
            "Today we're reading a little story about Sandy the Snake! This story is full of S words. Read it out loud and listen to yourself — you're going to sound AMAZING! 📚",
        },
        {
          id: "w3d13-practice",
          type: "practice_sentences",
          title: "Sandy's Story",
          instruction:
            "Read each sentence from Sandy's story. Try to make it sound smooth and natural, like you're telling the story to a friend!",
          sentences: [
            "Sandy the snake lives near the sea. 🌊",
            "She slides slowly through the soft, silver sand. 🏖️",
            "She sees seven stars in the sky each night. ⭐",
            "Sandy's best friend is a small, silly seal. 🦭",
            "They spend sunny Saturdays swimming side by side. 🏊",
            "Sandy says it's the most spectacular sight. 🌟",
          ],
        },
        {
          id: "w3d13-rate",
          type: "rate",
          title: "How did the story go?",
        },
        {
          id: "w3d13-complete",
          type: "complete",
          title: "You told Sandy's story! 📚",
          content:
            "A whole story with S words everywhere, and you read it beautifully! Tomorrow: the legendary TONGUE TWISTERS!",
        },
      ],
    },
    {
      dayNumber: 14,
      weekNumber: 3,
      title: "Tongue Twisters!",
      subtitle: "The ultimate S sound challenge!",
      emoji: "🌀",
      steps: [
        {
          id: "w3d14-intro",
          type: "intro",
          title: "TONGUE TWISTERS! 🌀",
          content:
            "Are you ready for the most fun — and the most challenging — thing yet? TONGUE TWISTERS! These are sentences designed to be tricky. Take them slow at first, then try to speed up. Even if you mess up, that's totally okay — it just means you try again! 😄",
        },
        {
          id: "w3d14-lesson",
          type: "lesson",
          title: "How to Tackle Tongue Twisters",
          sections: [
            {
              heading: "Step 1: Say it SLOW",
              body: "Read each word carefully. Make sure every S is correct before you try it fast.",
            },
            {
              heading: "Step 2: Say it NORMAL",
              body: "Now say it at your regular speaking speed. Still correct?",
            },
            {
              heading: "Step 3: Try it FAST (optional!)",
              body: "If you're feeling brave, try it faster! It's okay if you stumble — that's the point of tongue twisters!",
            },
          ],
          tip: "💡 It's not a competition — the goal is clear S sounds at any speed!",
        },
        {
          id: "w3d14-practice",
          type: "practice_sentences",
          title: "S Tongue Twisters",
          instruction: "Try each tongue twister! Start slow, then speed up!",
          sentences: [
            "Sam sells seashells. 🐚",
            "Six silly seals sit in the sun. 🦭☀️",
            "Sandy's snail slides super slowly. 🐌",
            "Seven silver swans swim silently. 🦢",
            "Sally saw a small, snuggly, sleeping snake. 🐍",
          ],
        },
        {
          id: "w3d14-rate",
          type: "rate",
          title: "How did the tongue twisters go?",
        },
        {
          id: "w3d14-complete",
          type: "complete",
          title: "Tongue Twister Champion! 🌀",
          content:
            "Tongue twisters are HARD and you took them on! You should be so proud. One more day in Week 3 — let's make it amazing!",
        },
      ],
    },
    {
      dayNumber: 15,
      weekNumber: 3,
      title: "Sentence Star Day! 🌟",
      subtitle: "You're a sentence superstar!",
      emoji: "🎤",
      steps: [
        {
          id: "w3d15-intro",
          type: "intro",
          title: "Sentence Star Day! 🌟",
          content:
            "Three weeks! Can you believe how far you've come? Today we celebrate everything you've learned. You are a SENTENCE SUPERSTAR! 🎤",
        },
        {
          id: "w3d15-lesson",
          type: "lesson",
          title: "Look How Far You've Come! 🚀",
          sections: [
            {
              heading: "Week 1",
              body: "You learned HOW to make the S sound — where to put your tongue!",
            },
            {
              heading: "Week 2",
              body: "You practiced S in individual words — at the start, middle, end, and in blends!",
            },
            {
              heading: "Week 3",
              body: "You used S in REAL phrases, sentences, a whole story, and even tongue twisters!",
            },
          ],
          tip: "💡 You have one more week left. It's the most exciting one yet!",
        },
        {
          id: "w3d15-practice",
          type: "practice_sentences",
          title: "Week 3 Greatest Hits",
          instruction:
            "Read through your favorite sentences from this week. Make them sound natural and clear!",
          sentences: [
            "Six snakes slide slowly through the soft sand. 🐍",
            "Sammy the seal loves sunny Saturdays. 🦭☀️",
            "Sandy says the stars are spectacular. ⭐",
            "Sam sells seashells — seven of them! 🐚",
            "Sara sees something super special by the sea. 🌊",
          ],
        },
        {
          id: "w3d15-rate",
          type: "rate",
          title: "How are you feeling about your S sound?",
        },
        {
          id: "w3d15-complete",
          type: "complete",
          title: "Week 3 DONE! You're a Superstar! 🌟",
          content:
            "THREE WEEKS! You've earned the Sentence Superstar badge 🌟 and you deserve it completely! One more week to become a TRUE Super S Champion. LET'S GO! 🚀",
        },
      ],
    },
  ],
};

// ─────────────────────────────────────────────
// WEEK 4 — "Super S Champion" — Mastery
// ─────────────────────────────────────────────
const week4: WeekData = {
  weekNumber: 4,
  title: "Super S Champion",
  subtitle: "Bringing it all together!",
  description:
    "This is the final week — the hardest and most exciting! Bring all your skills together and earn the Super S Champion title.",
  color: "pink",
  gradientFrom: "#DB2777",
  gradientTo: "#F59E0B",
  emoji: "🏆",
  badgeName: "Super S Champion",
  badgeEmoji: "🏆",
  days: [
    {
      dayNumber: 16,
      weekNumber: 4,
      title: "Super Sentences",
      subtitle: "Longer, harder, AWESOMER!",
      emoji: "⚡",
      steps: [
        {
          id: "w4d16-intro",
          type: "intro",
          title: "The Final Week Begins! ⚡",
          content:
            "Welcome to Week 4 — the FINAL WEEK! This week has the hardest challenges, the most S words, and the biggest celebration at the end. You've worked so hard to get here. Let's make it count! ⚡",
        },
        {
          id: "w4d16-lesson",
          type: "lesson",
          title: "Super S Week Goals",
          sections: [
            {
              heading: "Your Goal This Week",
              body: "Use the S sound naturally without needing to stop and think. It should start to feel automatic — like how you say other sounds!",
            },
            {
              heading: "How to Get There",
              body: "Practice slowly at first, then gradually try to speak more naturally. The S sound should feel comfortable and easy.",
            },
          ],
          tip: "💡 By the end of this week, you might start catching yourself using S correctly without even trying. That's when you know it's really working!",
        },
        {
          id: "w4d16-practice",
          type: "practice_sentences",
          title: "Super Complex Sentences",
          instruction:
            "These sentences are longer and harder. Take a breath, read slowly, and make every S shine!",
          sentences: [
            "Sam and Sara went to the store to buy some soup and salad. 🛒",
            "Seven small snakes slid silently across the sparkling sea. 🌊",
            "Saturday is Sara's favorite day for soccer and swimming. ⚽🏊",
            "Sammy's sister said she saw a super strange and spectacular sunset. 🌅",
          ],
        },
        {
          id: "w4d16-rate",
          type: "rate",
          title: "How were the super sentences?",
        },
        {
          id: "w4d16-complete",
          type: "complete",
          title: "Super Sentences conquered! ⚡",
          content:
            "Those were LONG sentences with lots of S words — and you read them! Four more days to champion status!",
        },
      ],
    },
    {
      dayNumber: 17,
      weekNumber: 4,
      title: "Story Time!",
      subtitle: "Read a whole story with S!",
      emoji: "📖",
      steps: [
        {
          id: "w4d17-intro",
          type: "intro",
          title: "Time to Read a Story! 📖",
          content:
            "Today you're going to read a whole short story out loud! It's packed with S words. Imagine you're a storyteller sharing this with someone you love. Ready? 📖",
        },
        {
          id: "w4d17-practice",
          type: "practice_sentences",
          title: "Sunny Day at the Sea",
          instruction:
            "Read each sentence of the story. Try to make it sound natural — like you're telling it to a friend!",
          sentences: [
            "It was a sunny summer Saturday. ☀️",
            "Sam and Sara sat by the sparkling sea. 🌊",
            "They saw seagulls soaring across the sky. 🕊️",
            "Sara said, 'See that silly seagull up there?' 😄",
            "Sam smiled and said, 'Yes! Isn't it splendid?' 😊",
            "They spent the afternoon swimming and eating sandwiches. 🥪",
            "It was simply the best Saturday of the summer. 🌟",
          ],
        },
        {
          id: "w4d17-rate",
          type: "rate",
          title: "How did you do with the story?",
        },
        {
          id: "w4d17-complete",
          type: "complete",
          title: "You told a whole story! 📖",
          content:
            "A complete story from start to finish — and your S sounds were amazing! You're sounding more natural every single day!",
        },
      ],
    },
    {
      dayNumber: 18,
      weekNumber: 4,
      title: "Everyday S Words",
      subtitle: "S words you use every day!",
      emoji: "🗣️",
      steps: [
        {
          id: "w4d18-intro",
          type: "intro",
          title: "Everyday S Words! 🗣️",
          content:
            "Today we practice S words that you use ALL THE TIME in real life. These are the ones that really matter — words you say every day! 🗣️",
        },
        {
          id: "w4d18-lesson",
          type: "lesson",
          title: "Why Everyday Words Matter",
          content:
            "You might be great at S in practice — but the real test is using it naturally when you're talking to friends, teachers, or family. Today's practice is all about those real-life moments!",
          tip: "💡 Challenge yourself: try to use your S sound correctly in 3 real conversations today!",
        },
        {
          id: "w4d18-practice",
          type: "practice_sentences",
          title: "Everyday S Phrases",
          instruction:
            "These are things you might actually say every day. Practice them until they feel totally natural!",
          sentences: [
            "Yes, please! ✅",
            "Sorry about that! 😊",
            "Sounds great! 🎉",
            "See you soon! 👋",
            "Excuse me, please. 🙏",
            "That's so cool! 😄",
            "I'm so excited! ⚡",
            "This is so fun! 🎈",
            "Can I sit here? 🪑",
            "Sure, I'd love to! 💛",
          ],
        },
        {
          id: "w4d18-rate",
          type: "rate",
          title: "Did those feel natural?",
        },
        {
          id: "w4d18-complete",
          type: "complete",
          title: "Real-life S — you've got this! 🗣️",
          content:
            "Those everyday phrases are going to be SO much clearer now. People will notice how great your S sound is getting! Two more days!",
        },
      ],
    },
    {
      dayNumber: 19,
      weekNumber: 4,
      title: "The Big Challenge!",
      subtitle: "Hardest tongue twisters EVER!",
      emoji: "🌀",
      steps: [
        {
          id: "w4d19-intro",
          type: "intro",
          title: "THE BIG CHALLENGE! 🌀",
          content:
            "This is it — the HARDEST challenge in the whole program! The most famous tongue twisters in the world. Even adults find these hard. If you can get through these with good S sounds, you are INCREDIBLE! 🌀",
        },
        {
          id: "w4d19-lesson",
          type: "lesson",
          title: "Famous Tongue Twisters",
          content:
            "These tongue twisters have been around for hundreds of years — they're famous because they're so tricky! Remember: slow is perfect. Fast is a bonus.",
          tip: "💡 If you get tangled up, laugh it off and try again. Mistakes mean you're challenging yourself!",
        },
        {
          id: "w4d19-practice",
          type: "practice_sentences",
          title: "Champion Tongue Twisters",
          instruction:
            "Try each one. Start slowly, then try a bit faster. You're a champion — you can do this!",
          sentences: [
            "She sells seashells by the seashore. 🐚",
            "Silly Sally swiftly shooed seven silly sheep. 🐑",
            "Suzie saw sixty silver sewing scissors. ✂️",
            "Sammy snake slithered sadly, seemingly sick. 🐍",
            "Six sleek silver swans swam swiftly southwards. 🦢",
          ],
        },
        {
          id: "w4d19-rate",
          type: "rate",
          title: "You attempted the hardest ones! How did it go?",
        },
        {
          id: "w4d19-complete",
          type: "complete",
          title: "Champion-level challenge complete! 🌀",
          content:
            "YOU TRIED THE HARDEST TONGUE TWISTERS! Even just trying them is incredible. TOMORROW is your FINAL DAY and biggest celebration ever! 🎉",
        },
      ],
    },
    {
      dayNumber: 20,
      weekNumber: 4,
      title: "SUPER S CHAMPION! 🏆",
      subtitle: "You did it — the whole program!",
      emoji: "🏆",
      steps: [
        {
          id: "w4d20-intro",
          type: "intro",
          title: "THE FINAL DAY! 🏆",
          content:
            "THIS IS IT! Day 20 — the last day of the program! You have worked SO hard for 4 whole weeks. Today is all about celebrating YOU and how amazingly far you've come! 🎉🏆🌟",
        },
        {
          id: "w4d20-lesson",
          type: "lesson",
          title: "Look at Everything You've Done! 🚀",
          sections: [
            {
              heading: "Week 1 — Snake School",
              body: "You learned the tongue trick that makes the S sound. Most people never know this secret!",
            },
            {
              heading: "Week 2 — S Word Safari",
              body: "You hunted down S sounds in words — at the start, middle, end, and in blends!",
            },
            {
              heading: "Week 3 — Sentence Superstar",
              body: "You used S in real phrases, sentences, stories, and even tongue twisters!",
            },
            {
              heading: "Week 4 — Super S Champion",
              body: "You mastered long sentences, whole stories, everyday phrases, and the hardest tongue twisters!",
            },
          ],
          tip: "💡 Keep practicing! The more you use your S sound in daily life, the more natural it will feel.",
        },
        {
          id: "w4d20-challenge",
          type: "practice_sentences",
          title: "Final Grand Performance",
          instruction:
            "Your FINAL practice! Say each of these like you're on stage — loud, clear, and proud. You've earned it!",
          sentences: [
            "I am a Super S Champion! 🏆",
            "Sandy the snake says I'm simply the best! 🐍",
            "Six super sentences — I say them all with style! ⭐",
            "She sells seashells by the seashore! 🐚",
            "Sammy and Sara smiled at the sparkling sunrise. 🌅",
            "I practiced every single day and I am SO proud! 🌟",
          ],
        },
        {
          id: "w4d20-rate",
          type: "rate",
          title: "You finished the WHOLE program! How do you feel?",
        },
        {
          id: "w4d20-complete",
          type: "complete",
          title: "🏆 SUPER S CHAMPION! 🏆",
          content:
            "YOU ARE A SUPER S CHAMPION! 🏆🌟🎉 You completed ALL 20 days and worked so incredibly hard. Your S sound is going to keep getting better and better. We are so proud of you! YOU DID IT! 🎊",
        },
      ],
    },
  ],
};

export const curriculum: WeekData[] = [week1, week2, week3, week4];

export function getAllDays(): DayData[] {
  return curriculum.flatMap((week) => week.days);
}

export function getDay(dayNumber: number): DayData | undefined {
  return getAllDays().find((d) => d.dayNumber === dayNumber);
}

export function getWeek(weekNumber: number): WeekData | undefined {
  return curriculum.find((w) => w.weekNumber === weekNumber);
}

export const TOTAL_DAYS = 20;
export const TOTAL_STARS = TOTAL_DAYS * 3;
