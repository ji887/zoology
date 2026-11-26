// Funny Memories - The Hall of Legendary Moments!
// Dataset containing all real images, captions, descriptions, and comments

const MEMORIES_DATA = [
  {
    id: "photo-321",
    image: "image/6071015433898235321.jpg",
    type: "photo",
    category: "exam",
    subcategories: ["photo", "exam", "legendary", "selfie"],
    title: "পরীক্ষার হলে সেলফি মাস্টারক্লাস 📸",
    badge: "👑 সেলফি কিং",
    badgeColor: "gold",
    speechBubble: "ভাই ক্যামেরায় সুন্দর আসতেসি তো? প্রশ্নপত্র পরে দেখা যাবে!",
    caption: "স্যার পড়াচ্ছেন নাকি পরীক্ষার হল পাহারা দিচ্ছেন জানিনা, কিন্তু আমরা সেলফি তোলায় বিসিএস ক্যাডার!",
    description: "সামনের জনের মুখে বিজয়ের মিষ্টি হাসি, পেছনের ভাই উঁকি মেরে ফ্রেমের কোণ দখল করেছে, আর পেছনের বেঞ্চের জন ভাবছে 'হলে ঢুকলাম কি সেলফি তোলার জন্য?' পরীক্ষার হলের এই আত্মবিশ্বাস জাতি চিরকাল মনে রাখবে!",
    examMoment: true,
    legendary: true,
    likes: 342,
    reactions: { laughing: 189, rofl: 124, mindblown: 29 },
    comments: [
      { id: "c1", user: "লাস্ট বেঞ্চের লিডার", avatar: "😎", text: "এই সেলফির জন্যই তো আমি মাস্টার্সে ভর্তি হয়েছিলাম! 😂", reaction: "🤣", isSample: true, time: "২ ঘন্টা আগে" },
      { id: "c2", user: "নোট সাপ্লায়ার", avatar: "📚", text: "পেছনের জন খাতা লুকানোর চেষ্টা করতেছে নাকি পোজ দিসে বুঝতেসি না! 😭", reaction: "😂", isSample: true, time: "৩ ঘন্টা আগে" },
      { id: "c3", user: "ফার্স্ট বেঞ্চার", avatar: "🧐", text: "আমি যখন ৫ নম্বর প্রশ্নে খাতা ভরতেসি, তোরা তখন ফ্রন্ট ক্যামেরার অ্যাঙ্গেল মেলাচ্ছিলি! 🤦‍♂️", reaction: "😆", isSample: true, time: "৪ ঘন্টা আগে" }
    ]
  },
  {
    id: "photo-323",
    image: "image/6071015433898235323.jpg",
    type: "photo",
    category: "exam",
    subcategories: ["photo", "exam", "legendary"],
    title: "প্রশ্ন দেখে আত্মার সঙ্গে যোগাযোগ বিচ্ছিন্ন 💀",
    badge: "🤯 সিলেবাস আউট",
    badgeColor: "crimson",
    speechBubble: "স্যারকে কি বলব খাতা জমা দিয়ে চলে যাব? সামনের জন তো অলরেডি ঘুমিয়ে গেছে!",
    caption: "এই চেহারা দেখে মনে হচ্ছে জীবনের সব হিসাব শেষ! প্রশ্নপত্র নয়, যেন মহাবিশ্বের অন্তিম রহস্য!",
    description: "চোখের মধ্যে ৫০০ ভোল্টের শূন্যতা। 'আমি কে? আমি কোথায়? আর এই প্রাণী কোন পর্বের অন্তর্গত?' সামনে একজন ডেস্কে মুখ লুকিয়ে মোক্ষলাভের চেষ্টা করছে। চরম ট্র্যাজিক কিন্তু চরম হাস্যকর মুহূর্ত!",
    examMoment: true,
    legendary: true,
    likes: 418,
    reactions: { laughing: 230, rofl: 156, mindblown: 32 },
    comments: [
      { id: "c4", user: "সাইলেন্ট কিলার", avatar: "😶", text: "এই চাহনির পেছনে লুকিয়ে আছে ৫০০ নম্বরের ট্র্যাজেডি আর শূন্য প্রস্তুতি! 🤣", reaction: "🤣", isSample: true, time: "১ ঘন্টা আগে" },
      { id: "c5", user: "স্বপ্নের ফেরিওয়ালা", avatar: "😴", text: "সামনের জন অলরেডি ঘুমিয়ে জীবনের আসল শান্তি খুঁজে পাইসে! 🛌", reaction: "😂", isSample: true, time: "২ ঘন্টা আগে" }
    ]
  },
  {
    id: "photo-325",
    image: "image/6071015433898235325.jpg",
    type: "photo",
    category: "exam",
    subcategories: ["photo", "exam"],
    title: "নীরব মহাযুদ্ধ ও বিশেষ ক্ষুদে ইনভিজিলেটর 👶",
    badge: "🔍 ক্ষুদে পর্যবেক্ষক",
    badgeColor: "emerald",
    speechBubble: "বাবু বলছে: এই আঙ্কেল-আন্টিরা এতো গম্ভীর হয়ে কী আঁকাআঁকি করতেসে?",
    caption: "পরীক্ষা দিতে এসেছি, নাকি ভবিষ্যৎ প্রজন্মের সামনে ইতিহাস তৈরি করতে?",
    description: "হলভর্তি ছাত্রছাত্রী কলম দিয়ে ঝড় তুলছে। টেবিলের মাঝখান দিয়ে উঁকি মারছে এক নিষ্পাপ ক্ষুদে মেহমান। হয়তো ভাবছে, 'এদের চেয়ে তো আমার নার্সারির ছড়া মুখস্থ করাও সোজা!'",
    examMoment: true,
    legendary: false,
    likes: 295,
    reactions: { laughing: 140, rofl: 95, mindblown: 60 },
    comments: [
      { id: "c6", user: "হল গার্ডিয়ান", avatar: "👮", text: "বাচ্চাটা যেভাবে তাকাচ্ছে মনে হচ্ছে নকল ধরতে আসছে! 👶😂", reaction: "🤣", isSample: true, time: "৫ ঘন্টা আগে" },
      { id: "c7", user: "রকেট রাইটার", avatar: "✍️", text: "আমার খাতার করুণ দশা দেখে বাচ্চাটারও মায়াদয়া লেগে গেছে মনে হয়! 😭", reaction: "😆", isSample: true, time: "৬ ঘন্টা আগে" }
    ]
  },
  {
    id: "photo-326",
    image: "image/6071015433898235326.jpg",
    type: "photo",
    category: "exam",
    subcategories: ["photo", "exam", "legendary"],
    title: "পাগলামির আন্তর্জাতিক সম্মেলন কেন্দ্র 🏛️",
    badge: "🐟 দেয়ালের মাছও হাসছে",
    badgeColor: "purple",
    speechBubble: "দোস্ত ৩ এর 'খ' কি লিখসোস? - আরে ভাই আমি তো নিজেই ১ এর 'ক' বানাচ্ছি!",
    caption: "দেয়ালে রঙিন মাছের আলপনা, সিলিংয়ে শতাব্দীর ক্লান্তি, আর নিচে প্রাণিবিদ্যার ভবিষ্যৎ বিজ্ঞানী দল!",
    description: "ওয়াইড অ্যাঙ্গেল শটে ধরা পড়েছে আমাদের সেই স্মরণীয় হলের আসল আবহ। ক্লাসরুমের সিলিং থেকে চুন খসছে, দেয়ালে সাঁটা কাগজের রঙিন তারা আর মাছ, আর বেঞ্চে বসা প্রাণিবিদ্যার গবেষকরা খাতা বাঁচানোর যুদ্ধে রত!",
    examMoment: true,
    legendary: true,
    likes: 367,
    reactions: { laughing: 180, rofl: 147, mindblown: 40 },
    comments: [
      { id: "c8", user: "দেয়াল চিত্রশিল্পী", avatar: "🎨", text: "দেয়ালের মাছগুলো মনে হয় পরীক্ষার খাতার চেয়ে বেশি প্রাণিবিদ্যা জানে! 🐠😂", reaction: "🤣", isSample: true, time: "৪ ঘন্টা আগে" },
      { id: "c9", user: "ক্লাসরুম নস্টালজিয়া", avatar: "🏛️", text: "পুরোনো ক্লাসরুম, কাঠের বেঞ্চ, আর একদল পাগল বন্ধু... সেরা দিনগুলো! ❤️", reaction: "😍", isSample: true, time: "৫ ঘন্টা আগে" }
    ]
  },
  {
    id: "photo-327",
    image: "image/6071015433898235327.jpg",
    type: "photo",
    category: "exam",
    subcategories: ["photo", "exam"],
    title: "পরীক্ষার হলে স্যাটেলাইট সিগন্যাল অনুসন্ধান 📡",
    badge: "📡 নেটওয়ার্ক হান্টার",
    badgeColor: "orange",
    speechBubble: "পেছনের ভাই হাত তুলে সেলফি তুলছে, আর সামনের ভাই কলম কামড়ে শূন্যে তাকিয়ে!",
    caption: "পেছনে এক ভাই আকাশে ফোন তুলে টাওয়ার খুঁজছে, আর সামনের ভাই কলম কামড়ে ভাবছে 'আমার অপরাধ কী ছিল?'",
    description: "হলের পেছনের বেঞ্চের নিজস্ব এক সংস্কৃতি আছে। যেখানে কেউ ইনভিজিলেটরের চোখ ফাঁকি দিয়ে হাই-অ্যাঙ্গেল সেলফি তোলে, আর পাশের ভাই পেন হাতে গভীর আধ্যাত্মিক ধ্যানে নিমগ্ন!",
    examMoment: true,
    legendary: false,
    likes: 278,
    reactions: { laughing: 165, rofl: 85, mindblown: 28 },
    comments: [
      { id: "c10", user: "স্যাটেলাইট স্পেশালিস্ট", avatar: "🛰️", text: "পেছনের ভাই নিশ্চিত নাসা বা স্পেসএক্সের সাথে সংযোগ স্থাপনের চেষ্টা করতেছিল! 🛰️🤣", reaction: "🤣", isSample: true, time: "২ ঘন্টা আগে" },
      { id: "c11", user: "কলম চিবানো সমিতি", avatar: "🖊️", text: "পরীক্ষায় কিছু না পারলে কলমের ক্যাপ চিবানো ছাড়া আর কী উপায় থাকে! 😂", reaction: "😆", isSample: true, time: "৩ ঘন্টা আগে" }
    ]
  },
  {
    id: "chat-328",
    image: "image/6071015433898235328.jpg",
    type: "chat",
    category: "chat",
    subcategories: ["chat", "legendary"],
    title: "অবশেষে দ্য গ্রেট লিংক কোয়েস্ট! 🪑",
    badge: "🪑 চেয়ার দিয়ে বসুন",
    badgeColor: "gold",
    speechBubble: "সাব্বির: 'লিংক কই?', ফাতেমা: 🪑, জোবায়ের: 'Coming soon 😆'",
    caption: "যেখানে যুক্তি শেষ, সেখানে আমাদের লিংক খোঁজার মহাকাব্য শুরু!",
    description: "গ্রুপের সবাই অপেক্ষা করতে করতে ক্লান্ত, ফাতেমা অপেক্ষা করতে করতে আস্ত একটা কাঠের চেয়ার পাঠিয়ে দিল যাতে বসে অপেক্ষা করা যায়! আর জোবায়ের মার্ভেল সিনেমার ট্রেলারের মতো বলল: 'Coming soon'! অবশেষে সেই লিংক আজ ওয়েবসাইটে রূপ নিল!",
    examMoment: false,
    legendary: true,
    likes: 520,
    reactions: { laughing: 310, rofl: 190, mindblown: 20 },
    comments: [
      { id: "c12", user: "ফাতেমা", avatar: "🪑", text: "আমি তো চেয়ারটা দিসিলাম যেন দাঁড়ায় থাকতে থাকতে পায়ের রগ না টানে! 🪑🤣", reaction: "🤣", isSample: true, time: "১ ঘন্টা আগে" },
      { id: "c13", user: "সাব্বির আহমেদ", avatar: "🕵️", text: "লিংক চাইতে চাইতে আমার চুলের রঙ কালো থেকে সাদা হয়ে গেল ভাই! 👴😂", reaction: "😆", isSample: true, time: "১ ঘন্টা আগে" },
      { id: "c14", user: "Md. Jobayel Sarker", avatar: "💻", text: "বলেছিলাম না কামিং সুন? কথা কিন্তু রেখেছি! ওয়েলকাম টু আওয়ার ওয়েবসাইট! 😎🚀", reaction: "🔥", isSample: true, time: "৩০ মিনিট আগে" }
    ]
  },
  {
    id: "chat-329",
    image: "image/6071015433898235329.jpg",
    type: "chat",
    category: "chat",
    subcategories: ["chat"],
    title: "ভার্চুয়াল আড্ডার মহান দায়িত্ব অর্পণ 💻",
    badge: "💻 ডেভলপার জোবায়ের",
    badgeColor: "cyan",
    speechBubble: "Adda dewar virtual babostha koiro... Link er kaj @Md. Jobayel Sarker valo pare!",
    caption: "'লিংক এর কাজ জোবায়ের ভালো পারে... ও অ্যাড করে দিবে নি!' — ব্যস, সব দায়িত্ব শেষ!",
    description: "বাঙালি স্টুডেন্টদের টিমওয়ার্কের ক্লাসিক নমুনা: একজন আইডিয়া ছুড়ে মারবে ('অনলাইনে আড্ডা হবে!'), আর সাথে সাথে অন্যজনকে ট্যাগ দিয়ে বলবে 'তুই তো কম্পিউটারের কাজ ভালো পারিস, লিংক বানায় দে!'",
    examMoment: false,
    legendary: false,
    likes: 312,
    reactions: { laughing: 180, rofl: 110, mindblown: 22 },
    comments: [
      { id: "c15", user: "ভার্চুয়াল চা-খোর", avatar: "☕", text: "জোবায়ের ভাই তখন ভাবতেও পারেনি এই লিংকের চক্করে পুরো ওয়েবসাইট ডিজাইন করতে হবে! 💻🤣", reaction: "🤣", isSample: true, time: "২ ঘন্টা আগে" },
      { id: "c16", user: "অনলাইন পার্টনার", avatar: "🎧", text: "যাই বলো ভার্চুয়াল আড্ডার আইডিয়া কিন্তু ১০০ তে ১০০ ছিল! ✌️", reaction: "👏", isSample: true, time: "৩ ঘন্টা আগে" }
    ]
  },
  {
    id: "chat-330",
    image: "image/6071015433898235330.jpg",
    type: "chat",
    category: "chat",
    subcategories: ["chat", "exam"],
    title: "পরীক্ষা দেওয়ার মুড আছে, পড়ার মুড নাই! 🧠",
    badge: "🤷‍♂️ নো প্রবলেম নীতি",
    badgeColor: "rose",
    speechBubble: "Xm deyar mood ase but porar mood nai 😆 | Exzam na dile kono problem hobe?",
    caption: "বিশ্ববিদ্যালয় জীবনের সবচেয়ে বড় ধ্রুব সত্য: পরীক্ষা দেওয়ার মুড থাকলেও পড়ার মুড কোনোদিন আসে না!",
    description: "আফরিনের প্রশ্ন: 'সবাই কি এক্সাম দিবা?' নিভিয়া বলল সিরিয়াসলি দিবে। কিন্তু এঞ্জেলের উত্তর পুরো পৃথিবীর ছাত্রসমাজের মুখপাত্র: 'এক্সাম দেয়ার মুড আছে বাট পড়ার মুড নাই!' আর মোল্লাহ ভাইয়ের যুগান্তকারী প্রশ্ন: 'এক্সাম না দিলে কোনো প্রবলেম হবে?'",
    examMoment: true,
    legendary: false,
    likes: 489,
    reactions: { laughing: 290, rofl: 175, mindblown: 24 },
    comments: [
      { id: "c17", user: "মোল্লাহ ফ্যান ক্লাব", avatar: "🌟", text: "'এক্সাম না দিলে কোনো প্রবলেম হবে?' — ভাই এই সাহসটাই তো জীবনে দরকার! 🏆🤣", reaction: "🤣", isSample: true, time: "১ ঘন্টা আগে" },
      { id: "c18", user: "এঞ্জেল", avatar: "😇", text: "আমার কথাটা মিথ্যা বলসি নাকি? পড়ার মুড আসা মানে তো অলৌকিক ঘটনা! 😭", reaction: "😂", isSample: true, time: "২ ঘন্টা আগে" }
    ]
  },
  {
    id: "chat-331",
    image: "image/6071015433898235331.jpg",
    type: "chat",
    category: "chat",
    subcategories: ["chat", "exam"],
    title: "রাত ১০:৩৭ এর জরুরি সংসদ অধিবেশন 🌙",
    badge: "⏰ আগের রাতের বৈঠক",
    badgeColor: "indigo",
    speechBubble: "Hae seriously dibo... Jodio sobar hoyto dewar mood nai 🤣",
    caption: "পরীক্ষার আগের রাতে গ্রুপের মেম্বারদের মানসিক ভারসাম্যের সরাসরি সম্প্রচার!",
    description: "পরীক্ষার ১২ ঘণ্টা বাকি। সবাই গ্রুপে এসে কনফার্ম করছে কে কতটুকু unprepared! আবদুর বলছে সেও সিরিয়াসলি পরীক্ষা দেবে, কিন্তু গ্রুপের অভ্যন্তরীণ বাতাসে ভাসছে আড্ডার সুবাস!",
    examMoment: true,
    legendary: false,
    likes: 298,
    reactions: { laughing: 170, rofl: 105, mindblown: 23 },
    comments: [
      { id: "c19", user: "নাইট আউল", avatar: "🦉", text: "রাত ১০টা বাজলে সবার ফিলোসফিক্যাল জ্ঞান উথলে উঠত! 🌙😂", reaction: "😆", isSample: true, time: "৪ ঘন্টা আগে" },
      { id: "c20", user: "সিরিয়াস পরীক্ষার্থী", avatar: "📚", text: "'সিরিয়াসলি দিবো' বলে পরীক্ষার হলে গিয়ে গান গাওয়া পাবলিক আমরা! 🤣", reaction: "🤣", isSample: true, time: "৫ ঘন্টা আগে" }
    ]
  },
  {
    id: "chat-332",
    image: "image/6071015433898235332.jpg",
    type: "chat",
    category: "chat",
    subcategories: ["chat", "exam", "legendary"],
    title: "টেস্ট এক্সাম ❌ আড্ডা ✔️ 🎯",
    badge: "🎯 টেস্ট xm ❌ Adda ✔️",
    badgeColor: "emerald",
    speechBubble: "Kal khata prosno hate paia addai deya lagbeni | Test xm ❌ Adda ✔️",
    caption: "আব্দুরের অফিসিয়াল স্ট্যাটাস: 'Test xm ❌ Adda ✔️' — প্রাণিবিদ্যার জাতীয় স্লোগান!",
    description: "মুহতাসিবা বলল: 'seriously Dhaka thek dour diya aslam!' আর এঞ্জেলের অকাট্য যুক্তি: 'কাল খাতা প্রশ্ন হাতে পাইয়া আড্ডাই দেয়া লাগবেনি বসে বসে!' অর্থাৎ পরীক্ষা হোক না হোক, আড্ডায় কোনো আপস নেই!",
    examMoment: true,
    legendary: true,
    likes: 512,
    reactions: { laughing: 320, rofl: 170, mindblown: 22 },
    comments: [
      { id: "c21", user: "মুহতাসিবা", avatar: "🏃‍♀️", text: "ঢাকা থেকে যে স্পিডে দৌড় দিসিলাম, ট্রেনও আমার পেছনে পড়ে গেসিল! 🚄🤣", reaction: "🤣", isSample: true, time: "১ ঘন্টা আগে" },
      { id: "c22", user: "আব্দুর", avatar: "🎯", text: "আমার জীবন দর্শন একদম ক্লিয়ার ছিল ভাই: আড্ডা ফার্স্ট, পরীক্ষা অপশনাল! 😎", reaction: "🔥", isSample: true, time: "২ ঘন্টা আগে" }
    ]
  },
  {
    id: "chat-333",
    image: "image/6071015433898235333.jpg",
    type: "chat",
    category: "chat",
    subcategories: ["chat", "exam"],
    title: "পরীক্ষার হলে গানের কলি খেলার মহাপরিকল্পনা 🎶",
    badge: "🎤 গানের কলি চ্যাম্পিয়ন",
    badgeColor: "pink",
    speechBubble: "Kisui porinai -> Idea paisi...ganer koli khelboni boshe boshe -> attend kormu tai vaggo!",
    caption: "নিভিয়ার বৈপ্লবিক প্রস্তাব: 'আইডিয়া পাইছি... গানের কলি খেলবোনি বসে বসে!'",
    description: "পড়ালেখা কিছু হয় নাই, তাতে কী? হলে গিয়ে বসে বসে গানের কলি খেলা হবে! আর মুহতাসিবার চরম উপলব্ধি: 'attend kormu tai vaggo!' এনার্জি দেখে গ্রুপ স্তম্ভিত!",
    examMoment: true,
    legendary: false,
    likes: 425,
    reactions: { laughing: 260, rofl: 145, mindblown: 20 },
    comments: [
      { id: "c23", user: "সুর সাধক", avatar: "🎵", text: "খাতায় গানের কলি লিখলে স্যার অন্তত ১-২ মার্কস সুরের জন্য দিত! 🎤😭", reaction: "😂", isSample: true, time: "২ ঘন্টা আগে" },
      { id: "c24", user: "নিভিয়া", avatar: "🌸", text: "গান ছাড়া আর কী-ই বা করার ছিল হলে বসে বসে? 🤷‍♀️🤣", reaction: "🤣", isSample: true, time: "৩ ঘন্টা আগে" }
    ]
  },
  {
    id: "chat-334",
    image: "image/6071015433898235334.jpg",
    type: "chat",
    category: "chat",
    subcategories: ["chat"],
    title: "খাতায় কে কত পেল তার লাইভ অডিট 📊",
    badge: "📊 লাইভ মার্কিং",
    badgeColor: "cyan",
    speechBubble: "R khatay k koto nmbr pailo ota likhbo... Link er kaj @Md. Jobayel Sarker valo pare 🤣",
    caption: "পরীক্ষার উত্তর নয়, কার খাতায় কে কত নম্বর পাবে সেটাই লিখে আসব!",
    description: "সবাই যখন নম্বরের টেনশনে কাঁপছে, এঞ্জেল চিন্তা করছে খাতার পাতায় কার মার্কস কত হবে তা নিজেই হিসেব করে লিখে দিবে! আর নিভিয়া আবার জোবায়েরকে লিংক বানানোর রিমাইন্ডার দিল!",
    examMoment: false,
    legendary: false,
    likes: 310,
    reactions: { laughing: 190, rofl: 100, mindblown: 20 },
    comments: [
      { id: "c25", user: "অডিট অফিসার", avatar: "📑", text: "নিজেই যদি নম্বর দেওয়া যেত, তবে সবাই প্লাস পেত নিশ্চিত! 💯😂", reaction: "😆", isSample: true, time: "৪ ঘন্টা আগে" },
      { id: "c26", user: "রেজাল্ট মেকার", avatar: "🧮", text: "জোবায়েরের উপর তখন সারা বিশ্বের ভার্চুয়াল প্রত্যাশা ছিল! 🌐🤣", reaction: "🤣", isSample: true, time: "৪ ঘন্টা আগে" }
    ]
  },
  {
    id: "chat-335",
    image: "image/6071015433898235335.jpg",
    type: "chat",
    category: "chat",
    subcategories: ["chat"],
    title: "আমাদের আড্ডা অন্যরকম, তোমগো নেওয়া যাবে না! 🤫",
    badge: "🔒 ক্লাসিফায়েড আড্ডা",
    badgeColor: "purple",
    speechBubble: "Amder adda aktu onno rkm tmdr neya jabena... Sas mes oggan hoye pore thakbe 😆",
    caption: "'আমাদের আড্ডা একটু অন্যরকম, তোমরা উল্টো শরম পাবে... শেষমেষ অজ্ঞান হয়ে পড়ে থাকবে!'",
    description: "আড্ডার লেভেল নিয়ে রাজকীয় অহংকার! নিভিয়া আর এঞ্জেল সতর্ক করে দিল যে এই আড্ডার প্রেসার সাধারণ মানুষ সহ্য করতে পারবে না। আবদুর সমাধান দিল: 'তাহলে ২টা সেশন করবা। একটা প্রাইভেট আরেকটা সবার জন্য!'",
    examMoment: false,
    legendary: false,
    likes: 388,
    reactions: { laughing: 240, rofl: 130, mindblown: 18 },
    comments: [
      { id: "c27", user: "ভিআইপি মেম্বার", avatar: "🎩", text: "আড্ডার মধ্যেও প্রাইভেট আর পাবলিক ক্যাটাগরি! আমাদের ব্যাচ সত্যিই স্পেশাল! 🎟️🤣", reaction: "🤣", isSample: true, time: "৩ ঘন্টা আগে" },
      { id: "c28", user: "ফার্স্ট এইড টিম", avatar: "🩹", text: "অজ্ঞান হওয়ার প্রস্তুতি হিসেবে স্যালাইন পানি সাথে রাখা উচিত ছিল! 🧊😂", reaction: "😂", isSample: true, time: "৪ ঘন্টা আগে" }
    ]
  },
  {
    id: "chat-336",
    image: "image/6071015433898235336.jpg",
    type: "chat",
    category: "chat",
    subcategories: ["chat"],
    title: "টিস্যু-রুমাল প্রটোকল ও নতুন জামাই বিতর্ক 🤵",
    badge: "🤵 নতুন জামাই সিন্ড্রোম",
    badgeColor: "amber",
    speechBubble: "Tissue othoba rumal er babostha thakbe... Notun jamai naki je mukh dheke rakhbe 🙈",
    caption: "'নতুন জামাই নাকি যে শরম পেয়ে মুখ ঢেকে রাখবে?!' — মল্লাহর প্রশ্ন: আড্ডার গ্রুপ কি বিবাহিত না অবিবাহিত?",
    description: "আবদুর বলল শরম পাইলে টিস্যু বা রুমাল মুখে ধরে রাখবে। নিভিয়ার তৎক্ষণাৎ খোঁচা: নতুন জামাই নাকি! আর এর মধ্যে মল্লাহ ভাইয়ের দার্শনিক প্রশ্ন: আড্ডার গ্রুপ কি বিবাহিত নাকি অবিবাহিতদের? হাসির কোনো শেষ নেই!",
    examMoment: false,
    legendary: false,
    likes: 410,
    reactions: { laughing: 255, rofl: 135, mindblown: 20 },
    comments: [
      { id: "c29", user: "মল্লাহ ফ্যান", avatar: "💍", text: "মল্লাহ ভাই এক প্রশ্নে পুরো আড্ডাকে দুই ভাগে ভাগ করে দিসিল! 🤣", reaction: "🤣", isSample: true, time: "২ ঘন্টা আগে" },
      { id: "c30", user: "রুমাল ডিলার", avatar: "🧣", text: "নতুন জামাইদের জন্য আড্ডায় বিশেষ ছাড় দেওয়া হোক! 🙈😂", reaction: "😆", isSample: true, time: "২ ঘন্টা আগে" }
    ]
  },
  {
    id: "chat-340",
    image: "image/6071015433898235340.jpg",
    type: "chat",
    category: "chat",
    subcategories: ["chat", "legendary"],
    title: "দিল্লির লাড্ডু ও পুরুষদের উদ্দেশ্যে অমর উপদেশ 🥮",
    badge: "🥮 দিল্লির লাড্ডু তত্ত্ব",
    badgeColor: "gold",
    speechBubble: "উপদেশ বিয়ে না করায় ভালো। হাড়ে হাড়ে বুঝতে পারতেছি... দিল্লির লাড্ডু খাইলেও পস্তাবে না খাইলেও পস্তাবে 😆",
    caption: "'তবে পুরুষদের উদ্দেশ্যে একটা উপদেশ: বিয়ে না করায় ভালো! এই কয় দিনে হাড়ে হাড়ে বুঝতে পারতেছি!'",
    description: "এঞ্জেলের জীবনমুখী সতর্কবার্তা শুনে নিভিয়ার অমর ডায়লগ: 'দিল্লির লাড্ডু—খাইলেও পস্তাবে, না খাইলেও পস্তাবে!' আর আবদুর তড়িঘড়ি করে একমত হয়ে গেল: 'Yes yes!' বৈবাহিক জীবনের চরম রসাত্মক আলোচনা!",
    examMoment: false,
    legendary: true,
    likes: 540,
    reactions: { laughing: 350, rofl: 170, mindblown: 20 },
    comments: [
      { id: "c31", user: "উপদেশ গ্রাহক পরিষদ", avatar: "📜", text: "এই উপদেশটা মাস্টার্সের সিলেবাসে অন্তর্ভুক্ত করা উচিত ছিল! 📜🤣", reaction: "🤣", isSample: true, time: "১ ঘন্টা আগে" },
      { id: "c32", user: "লাড্ডু ভক্ত", avatar: "🥮", text: "পস্তাব জেনেও সবাই লাড্ডু খাবে, এটাই পৃথিবীর নিয়ম! 🥮😂", reaction: "😆", isSample: true, time: "১ ঘন্টা আগে" },
      { id: "c33", user: "আব্দুর", avatar: "🫡", text: "আমার 'Yes yes' বলা ছাড়া কোনো উপায় ছিল না ভাই! 🏃‍♂️💨", reaction: "😂", isSample: true, time: "৩০ মিনিট আগে" }
    ]
  },
  {
    id: "chat-341",
    image: "image/6071015433898235341.jpg",
    type: "chat",
    category: "chat",
    subcategories: ["chat", "legendary"],
    title: "লাস্ট ড্যান্স ও সমাপ্তির ক্ষণগণনা 🥺🕺",
    badge: "🥺 লাস্ট ড্যান্স",
    badgeColor: "rose",
    speechBubble: "Last dance... Ending is coming.... 🥺 | Hmm 💔 🥺 | Link er kaj @Md. Jobayel Sarker valo pare 🤣",
    caption: "'Last dance... Ending is coming....' — হাসির মাঝে এক চিমটি আবেগ ও অটুট বন্ধুত্ব!",
    description: "মাস্টার্স শেষ হতে চলেছে। আবদুর আর নিভিয়া মন খারাপ করে বলল 'লাস্ট ড্যান্স'... কিন্তু ঠিক পরের মুহূর্তেই আবার সেই একই দাবি: 'লিংক এর কাজ জোবায়ের পারে, ও বানিয়ে দিবে!' পাগলামি আর আবেগ হাত ধরাধরি করে চলে!",
    examMoment: false,
    legendary: true,
    likes: 476,
    reactions: { laughing: 210, rofl: 110, mindblown: 156 },
    comments: [
      { id: "c34", user: "ইমোশনাল ফ্রেন্ড", avatar: "🥺", text: "লাস্ট ড্যান্সের কথা মনে পড়লে এখনো চোখ ভিজে ওঠে, আর বন্ধুদের কথা মনে পড়লে হাসি পায়! ❤️", reaction: "😍", isSample: true, time: "২ ঘন্টা আগে" },
      { id: "c35", user: "স্মৃতিচারী", avatar: "🎓", text: "ডিপার্টমেন্টকে ধন্যবাদ এই পাগলগুলোকে এক ছাদের নিচে মেলানোর জন্য! 🐅", reaction: "👏", isSample: true, time: "২ ঘন্টা আগে" }
    ]
  },
  {
    id: "chat-342",
    image: "image/6071015433898235342.jpg",
    type: "chat",
    category: "chat",
    subcategories: ["chat", "legendary"],
    title: "দ্য মেগা ফিনালে: কামিং সুন থেকে আজ লাইভ! 🚀",
    badge: "🏆 ফিনালে লিংক",
    badgeColor: "gold",
    speechBubble: "@Md. Jobayel Sarker link koi -> 🪑 -> Coming soon 😆",
    caption: "যেখান থেকে ওয়েবসাইটের স্বপ্ন শুরু হয়েছিল! সাব্বিরের তাড়া, ফাতেমার চেয়ার, আর জোবায়েরের অমর প্রতিজ্ঞা!",
    description: "রাত ১১:৪৬ এ ফাতেমা চেয়ার পাঠাল, সাব্বির লিংক চাইল, আর জোবায়ের রিপ্লাই দিল: 'Coming soon 😆'। আজ সেই ঐতিহাসিক ক্ষণ! জোবায়ের পুরো ব্যাচের এই অমূল্য স্মৃতিগুলোকে উপহার দিল এই ওয়েবসাইটে!",
    examMoment: false,
    legendary: true,
    likes: 620,
    reactions: { laughing: 410, rofl: 190, mindblown: 20 },
    comments: [
      { id: "c36", user: "সাব্বির আহমেদ", avatar: "🔥", text: "জোবায়ের ভাই ফাইনালি লিংক দিয়ে দিলি রে! চেয়ার থেকে লাফ দিয়ে উঠলাম! 🪑🎉😂", reaction: "🎉", isSample: true, time: "১০ মিনিট আগে" },
      { id: "c37", user: "ফাতেমা", avatar: "🪑", text: "আমার কাঠের চেয়ার সার্থক হলো! সাবাশ জোবায়ের! 🪑👑", reaction: "🔥", isSample: true, time: "৮ মিনিট আগে" },
      { id: "c38", user: "প্রাণিবিদ্যা ব্যাচ পরিবার", avatar: "❤️", text: "এই পাগলামি যেন কোনোদিন শেষ না হয়! লাভ ইউ অল! 🐅🥂", reaction: "😍", isSample: true, time: "৫ মিনিট আগে" }
    ]
  }
];

// Funny Quotes Collection
const FUNNY_QUOTES = [
  { quote: "পরীক্ষার হলে সবাই ব্যস্ত, শুধু চিন্তায় ব্যস্ত প্রশ্নপত্র!", author: "লাস্ট বেঞ্চার ফিলোসফি" },
  { quote: "উত্তর জানা নেই, কিন্তু ডেস্কে বসে থাকার আত্মবিশ্বাস ১০০%!", author: "মাস্টার্স পরীক্ষার্থী" },
  { quote: "খাতা সাদা, কিন্তু ভবিষ্যৎ রঙিন!", author: "প্রাণিবিদ্যা পাগল দল" },
  { quote: "প্রশ্নপত্র কঠিন নয়, আমাদের প্রস্তুতিই অতিমাত্রায় রহস্যময়!", author: "ক্লাসরুম বিজ্ঞানী" },
  { quote: "পড়াশোনা করতে এসে কত কী যে করে ফেলেছি!", author: "ব্যাচ স্লোগান" },
  { quote: "পরীক্ষার আগের রাতে গ্রুপে ডিসকাশন না করলে কি আর মাস্টার্স পাস করা যায়?", author: "মেসেঞ্জার গবেষক" },
  { quote: "বিয়ে হলো দিল্লির লাড্ডু — খাইলেও পস্তাবে, না খাইলেও পস্তাবে!", author: "গ্রুপ চ্যাট মহাজ্ঞানী" },
  { quote: "লিংক এর কাজ জোবায়ের ভালো পারে... ও অ্যাড করে দিবেনি!", author: "অফিসিয়াল ব্যাচ আদেশ" },
  { quote: "টেস্ট এক্সাম ❌ আড্ডা ✔️ — এটাই আমাদের সংবিধান!", author: "আব্দুর অ্যান্ড কোং" },
  { quote: "খাতায় উত্তরের জায়গায় গানের কলি টুর্নামেন্ট অনুষ্ঠিত হবে!", author: "নিভিয়া স্পেশাল" }
];

// Interactive Quiz Questions
const QUIZ_QUESTIONS = [
  {
    q: "পরীক্ষার হলে প্রশ্নপত্র পাওয়ার পর তোমার প্রথম কাজ কী?",
    options: [
      { text: "প্রশ্নপত্র দেখে আকাশ পানে তাকিয়ে দীর্ঘশ্বাস ফেলা 💀", type: "philosopher" },
      { text: "পেছনের বন্ধুর দিকে তাকিয়ে চোখের ইশারায় ডাটা ট্রান্সফার করা 📡", type: "satellite" },
      { text: "খাতায় সুন্দর করে মার্জিন টেনে নিজের রোল আর গানের কলি লেখা 🎶", type: "singer" },
      { text: "ক্যামেরার দিকে তাকিয়ে একটা বিশ্বমানের সেলফি পোজ দেওয়া 📸", type: "selfieking" }
    ]
  },
  {
    q: "গ্রুপে কেউ যখন বলল 'কাল তো এক্সাম, কে কে পড়তেসো?' তখন তোমার রিপ্লাই কী?",
    options: [
      { text: "'Xm দেয়ার মুড আছে বাট পড়ার মুড নাই!' 😆", type: "philosopher" },
      { text: "'এক্সাম না দিলে কোনো প্রবলেম হবে?' 🤷‍♂️", type: "satellite" },
      { text: "'কাল আড্ডা জমবে, টেস্ট এক্সাম ❌ আড্ডা ✔️!' 🎯", type: "selfieking" },
      { text: "'ঢাকা থেকে দৌড় দিয়ে আসতেসি, গান খেলবো হলে বসে!' 🏃‍♂️", type: "singer" }
    ]
  },
  {
    q: "কোন বন্ধু যখন লিংক চায়, তখন তোমার প্রতিক্রিয়া কী?",
    options: [
      { text: "আস্ত একটা কাঠের চেয়ার পাঠিয়ে দিয়ে বলব 'বসো ভাই!' 🪑", type: "philosopher" },
      { text: "রহস্যজনক হাসি দিয়ে লিখব 'Coming soon 😆' 🚀", type: "selfieking" },
      { text: "'লিংকের কাজ তো জোবায়ের পারে, ওরে ধর!' 💻", type: "satellite" },
      { text: "লিংক ছেড়ে দিল্লির লাড্ডু নিয়ে তত্ত্বকথা শুরু করব! 🥮", type: "singer" }
    ]
  }
];

const QUIZ_RESULTS = {
  philosopher: {
    title: "তুমি হলে: 'দিল্লির লাড্ডু ফিলোসফার' 🥮",
    desc: "পরীক্ষার পড়া হোক বা জীবনের হিসাব, তোমার কাছে সমাধান একটাই—'পড়াশোনার মুড নাই, কিন্তু জীবন রঙিন!' তোমার গভীর দার্শনিক চাহনি যেকোনো ইনভিজিলেটরকে ভড়কে দিতে সক্ষম!"
  },
  satellite: {
    title: "তুমি হলে: 'হলের ওয়াইফাই রাউটার ও নেটওয়ার্ক মাস্টার' 📡",
    desc: "পরীক্ষার হলে তুমি সবসময় অদৃশ্য স্যাটেলাইট সিগন্যাল খুঁজে বেড়াও! কে কত পেল, কোন প্রশ্নের উত্তর ৩ নম্বর পৃষ্ঠায় আছে সব তোমার মুখস্থ!"
  },
  singer: {
    title: "তুমি হলে: 'গানের কলি টুর্নামেন্ট চ্যাম্পিয়ন' 🎶",
    desc: "পরীক্ষার খাতায় উত্তরের চেয়ে গানের লিরিক্স তোমার বেশি মনে পড়ে! তোমার মতে: 'খাতা সাদা রাখা পাপ, তাই সুরের বন্যা বইয়ে দিয়ে আসব!'"
  },
  selfieking: {
    title: "তুমি হলে: 'লেজেন্ডারি ব্যাকবেঞ্চ সেলফি কিং' 📸",
    desc: "স্যার পড়াক বা পরীক্ষা চলুক—তোমার ফ্রন্ট ক্যামেরা সবসময় প্রস্তুত! তোমার সেলফি ছাড়া ব্যাচের কোনো পাগলামিই পূর্ণতা পায় না!"
  }
};
