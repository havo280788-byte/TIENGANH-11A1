import { UnitData, ClozeQuestion, SentenceScrambleItem, PracticeTestData, RankingData, ErrorCorrectionData, GrammarChallengeData, WordFormData, ReadingData, ListeningData } from './types';

// Vocabulary & Grammar Games
export const unit1GameData: ClozeQuestion[] = [
  {
    id: 1,
    sentence: "My parents and I have a _______ because they don't like my new flashy hairstyle.",
    options: ["conflict", "norm", "brand", "trend"],
    correctAnswer: "conflict",
    explanation: "Conflict (xung đột) mô tả sự bất đồng quan điểm giữa các thế hệ về phong cách cá nhân.",
    illustrationUrl: "https://images.unsplash.com/photo-1573497619954-612f710d5183?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    sentence: "Living in a _______ family with only parents and children is becoming the norm in modern Vietnam.",
    options: ["extended", "nuclear", "conservative", "flashy"],
    correctAnswer: "nuclear",
    explanation: "Nuclear family (gia đình hạt nhân) gồm 2 thế hệ: bố mẹ và con cái.",
    illustrationUrl: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop"
  }
];

// Reading Modules
export const UNIT1_READING_DATA: ReadingData = {
  "module_id": "u1_reading",
  "title": "READING: BRIDGING THE GAP",
  "unit_context": "Unit 1: Generation Gap",
  "reading_text": {
    "title": "Understanding the Generation Gap",
    "content": "The generation gap is a common issue in many families today. It refers to the differences in opinions, values, and attitudes between parents and their children. Teenagers often want more independence to make their own choices about fashion, friendships, and career paths. However, parents usually worry about their children's safety and future, so they may try to impose strict rules. This lack of mutual understanding can lead to frequent arguments and emotional distance. To solve this problem, open communication is essential. Both sides should learn to listen to each other without judging. Parents ought to respect their children's privacy, while teenagers must try to understand their parents' life experiences. By sharing thoughts calmly, families can build a stronger bond and bridge the gap."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Read the text and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "The generation gap is caused by similarities in opinions between generations.", "answer": false, "explanation": "False. The text says it refers to the 'differences' in opinions, not similarities." },
        { "id": 2, "question": "Teenagers usually desire more freedom to make their own decisions.", "answer": true, "explanation": "True. The text mentions 'Teenagers often want more independence'." },
        { "id": 3, "question": "Parents set strict rules because they do not care about their children.", "answer": false, "explanation": "False. They set rules because they 'worry about their children's safety and future'." },
        { "id": 4, "question": "Open communication is a key solution to the problem.", "answer": true, "explanation": "True. The text states 'open communication is essential'." },
        { "id": 5, "question": "Only parents need to listen to solve the conflict.", "answer": false, "explanation": "False. The text says 'Both sides should learn to listen'." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Fill in each blank with a suitable word from the text.",
      "questions": [
        { "id": 6, "sentence": "The generation gap involves differences in _______, values, and attitudes.", "answer": "opinions", "hint": "Starts with 'o'" },
        { "id": 7, "sentence": "Parents sometimes impose _______ rules out of concern for their children.", "answer": "strict", "hint": "Starts with 's'" },
        { "id": 8, "sentence": "A lack of understanding can _______ to arguments in the family.", "answer": "lead", "hint": "Starts with 'l'" },
        { "id": 9, "sentence": "Teens and parents should discuss things without _______ each other.", "answer": "judging", "hint": "Starts with 'j'" },
        { "id": 10, "sentence": "Calm communication helps families build a stronger _______.", "answer": "bond", "hint": "Starts with 'b'" }
      ]
    }
  ]
};

export const UNIT2_READING_DATA: ReadingData = {
  "module_id": "u2_reading",
  "title": "READING: VIETNAM IN ASEAN",
  "unit_context": "Unit 2: Vietnam and ASEAN",
  "reading_text": {
    "title": "Vietnam: A Cultural Gem in ASEAN",
    "content": "Vietnam is an active member of ASEAN, an organization that values solidarity and development in Southeast Asia. The country is famous for its stunning landscapes and long-standing history. Ha Long Bay, with its picturesque limestone islands and emerald waters, attracts millions of tourists every year. Another highlight is the Imperial Citadel of Thang Long in Hanoi, a UNESCO World Heritage Site. Apart from sightseeing, visitors should pay attention to local etiquette. For example, it is customary to remove your shoes before entering a house and to greet elders politely to show respect. These small actions help foreigners connect with the locals. Through tourism and youth programs, Vietnam introduces its unique traditions to the world while strengthening ties with other ASEAN nations."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Read the text and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "Vietnam is a member of an organization called ASEAN.", "answer": true, "explanation": "True. The text states 'Vietnam is an active member of ASEAN'." },
        { "id": 2, "question": "Ha Long Bay is famous for its red sand dunes.", "answer": false, "explanation": "False. It is famous for 'picturesque limestone islands'." },
        { "id": 3, "question": "The Imperial Citadel mentioned in the text is located in UI Hanoi.", "answer": false, "explanation": "False. The text mentions 'the Imperial Citadel of Thang Long in Hanoi'." },
        { "id": 4, "question": "Removing shoes before entering a house is a common custom in Vietnam.", "answer": true, "explanation": "True. It says 'it is customary to remove your shoes'." },
        { "id": 5, "question": "Tourism helps Vietnam strengthen relationships with other countries.", "answer": true, "explanation": "True. It helps in 'strengthening ties with other ASEAN nations'." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Fill in each blank with a suitable word from the text.",
      "questions": [
        { "id": 6, "sentence": "ASEAN is an organization that values _______ and development.", "answer": "solidarity", "hint": "Starts with 's'" },
        { "id": 7, "sentence": "Ha Long Bay has many _______ limestone islands.", "answer": "picturesque", "hint": "Starts with 'p' (meaning beautiful)" },
        { "id": 8, "sentence": "Visitors should learn about local _______ to behave correctly.", "answer": "etiquette", "hint": "Starts with 'e'" },
        { "id": 9, "sentence": "Greeting elders politely is a way to show _______.", "answer": "respect", "hint": "Starts with 'r'" },
        { "id": 10, "sentence": "Vietnam introduces its _______ traditions to the world through tourism.", "answer": "unique", "hint": "Starts with 'u'" }
      ]
    }
  ]
};

export const UNIT3_READING_DATA: ReadingData = {
  "module_id": "u3_reading",
  "title": "READING: PROTECTING OUR PLANET",
  "unit_context": "Unit 3: Global Warming",
  "reading_text": {
    "title": "Global Warming and Its Consequences",
    "content": "Global warming is a serious environmental issue that affects the entire ecosystem. It refers to the gradual rise in the earth's average temperature due to the increase of greenhouse gases in the atmosphere. Human activities, such as burning fossil fuels and deforestation, are the main causes of this problem. The consequences of global warming are severe and visible. Polar ice caps are melting, which leads to rising sea levels and threatens coastal cities. Extreme weather events, such as heatwaves, droughts, and floods, are becoming more frequent and dangerous. These changes destroy natural habitats, putting many animal species in danger of becoming extinct. To save our planet, we must reduce our carbon footprint by saving energy, recycling waste, and planting more trees."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Read the text and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "Global warming refers to the decrease in the earth's temperature.", "answer": false, "explanation": "False. It refers to the 'gradual rise' (increase) in temperature." },
        { "id": 2, "question": "Burning fossil fuels is one of the main causes of global warming.", "answer": true, "explanation": "True. The text mentions 'burning fossil fuels' as a main cause." },
        { "id": 3, "question": "Melting ice caps help protect coastal cities.", "answer": false, "explanation": "False. Melting ice caps lead to rising sea levels which 'threatens' coastal cities." },
        { "id": 4, "question": "Droughts and floods are examples of extreme weather events.", "answer": true, "explanation": "True. The text lists 'heatwaves, droughts, and floods' as extreme weather events." },
        { "id": 5, "question": "Planting more trees can help reduce our carbon footprint.", "answer": true, "explanation": "True. The text suggests 'planting more trees' to reduce our carbon footprint." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Fill in each blank with a suitable word from the text.",
      "questions": [
        { "id": 6, "sentence": "Global warming is caused by the increase of _______ gases.", "answer": "greenhouse", "hint": "Starts with 'g'" },
        { "id": 7, "sentence": "Human activities like _______ result in fewer trees.", "answer": "deforestation", "hint": "Starts with 'd'" },
        { "id": 8, "sentence": "Global warming makes extreme weather events more _______.", "answer": "frequent", "hint": "Starts with 'f' (meaning happening often)" },
        { "id": 9, "sentence": "Many animals are in danger of becoming _______ due to habitat loss.", "answer": "extinct", "hint": "Starts with 'e'" },
        { "id": 10, "sentence": "We can help by reducing our _______ footprint.", "answer": "carbon", "hint": "Starts with 'c'" }
      ]
    }
  ]
};

export const UNIT4_READING_DATA: ReadingData = {
  "module_id": "u4_reading",
  "title": "READING: SAVING OUR HERITAGE",
  "unit_context": "Unit 4: World Heritage",
  "reading_text": {
    "title": "The Challenge of Preserving World Heritage",
    "content": "World Heritage Sites are places of outstanding value to humanity. They can be cultural sites like ancient monuments, temples, and castles, or natural sites like stunning landscapes. These places connect us to our history and identity. However, many sites are facing serious threats. Time and harsh weather can turn magnificent buildings into ruins. Furthermore, human activities such as pollution and mass tourism often damage these locations. For example, overfishing and climate change are causing coral bleaching, which destroys marine ecosystems. To save these treasures, we must take action to preserve them. Governments should restore and repair damaged structures, while individuals must raise awareness. Protecting our heritage ensures that future generations can appreciate the beauty of the past."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Read the text and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "World Heritage Sites include only cultural buildings like castles and temples.", "answer": false, "explanation": "False. They can be 'natural sites like stunning landscapes' as well." },
        { "id": 2, "question": "Bad weather and time can destroy ancient buildings.", "answer": true, "explanation": "True. The text says 'Time and harsh weather can turn magnificent buildings into ruins'." },
        { "id": 3, "question": "Human activities do not affect World Heritage Sites.", "answer": false, "explanation": "False. 'Human activities... often damage these locations'." },
        { "id": 4, "question": "Coral bleaching is a problem affecting marine ecosystems.", "answer": true, "explanation": "True. The text mentions 'coral bleaching, which destroys marine ecosystems'." },
        { "id": 5, "question": "Only governments are responsible for protecting heritage sites.", "answer": false, "explanation": "False. The text says 'individuals must raise awareness' as well." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Fill in each blank with a suitable word from the text.",
      "questions": [
        { "id": 6, "sentence": "Ancient _______ and temples are examples of cultural heritage sites.", "answer": "monuments", "hint": "Starts with 'm'" },
        { "id": 7, "sentence": "Without care, old buildings can become _______.", "answer": "ruins", "hint": "Starts with 'r' (meaning destroyed buildings)" },
        { "id": 8, "sentence": "_______ is a threat to marine life caused by catching too many fish.", "answer": "Overfishing", "hint": "Starts with 'o'" },
        { "id": 9, "sentence": "It is important to _______ these sites for future generations.", "answer": "preserve", "hint": "Starts with 'p' (meaning protect)" },
        { "id": 10, "sentence": "We need to _______ damaged structures to keep them safe.", "answer": "repair", "hint": "Starts with 'r' (meaning fix)" }
      ]
    }
  ]
};

// Listening Modules
export const UNIT1_LISTENING_DATA: ListeningData = {
  "module_id": "u1_listening",
  "title": "LISTENING: BRIDGING THE GAP",
  "unit_context": "Unit 1: Generation Gap",
  "audio_source": "assets/audio/u1_listening_monologue.mp3",
  "transcript": {
    "title": "My Experience with the Generation Gap",
    "speakers": ["Minh (Student)"],
    "content": "Hello everyone, my name is Minh. Today, I would like to share my personal experience with the generation gap. Like many teenagers, I love my parents, but we often struggle to understand each other. The biggest difference is in our lifestyles. My parents prefer traditional values and want me to focus only on studying to become a doctor. However, I am passionate about digital art and want to become a graphic designer. They also worry a lot about my use of technology. They think social media is a waste of time, while I see it as a way to connect and learn. These differences used to cause many arguments. But lately, I realized that getting angry doesn't help. I started to sit down and explain my viewpoints calmly. I also try to listen to their worries. I think the key to bridging this gap is mutual respect. When parents and children respect each other's opinions, the family bond becomes much stronger."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Listen to the talk and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "Minh says that he and his parents always understand each other perfectly.", "answer": false, "explanation": "False. He says 'we often struggle to understand each other'." },
        { "id": 2, "question": "Minh's parents want him to pursue a career in medicine.", "answer": true, "explanation": "True. They want him to 'become a doctor'." },
        { "id": 3, "question": "Minh believes that social media is a complete waste of time.", "answer": false, "explanation": "False. His parents think so, but he sees it as 'a way to connect and learn'." },
        { "id": 4, "question": "Minh realized that getting angry is not a good solution.", "answer": true, "explanation": "True. He stated 'getting angry doesn't help'." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Listen again and fill in the blanks with the correct word (ONE word only).",
      "questions": [
        { "id": 5, "sentence": "The biggest difference between Minh and his parents is in their _______.", "answer": "lifestyles", "hint": "Refers to the way a person lives." },
        { "id": 6, "sentence": "Minh is passionate about _______ art and wants to be a designer.", "answer": "digital", "hint": "Related to computers/technology." },
        { "id": 7, "sentence": "Minh tries to explain his _______ calmly to his parents.", "answer": "viewpoints", "hint": "Another word for opinions or perspectives." },
        { "id": 8, "sentence": "He believes that mutual _______ is the key to bridging the gap.", "answer": "respect", "hint": "A feeling of deep admiration for someone." }
      ]
    }
  ]
};

export const UNIT2_LISTENING_DATA: ListeningData = {
  "module_id": "u2_listening",
  "title": "LISTENING: MY ASEAN JOURNEY",
  "unit_context": "Unit 2: Vietnam and ASEAN",
  "audio_source": "assets/audio/u2_listening_monologue.mp3",
  "transcript": {
    "title": "My Experience at the ASEAN Youth Camp",
    "speakers": ["Quan (Student)"],
    "content": "Hi everyone, I'm Quan. Last summer, I had the amazing opportunity to join the ASEAN Youth Camp in Bangkok, Thailand. It was an unforgettable trip where I met friends from Singapore, Indonesia, and the Philippines. Our main goal was to learn about each other's cultures and build solidarity. I was very proud to introduce Vietnam's heritage, specifically the Imperial Citadel of Thang Long, to my new friends. We also learned a lot about local etiquette. For example, in many ASEAN countries, it is customary to take off your shoes before entering a home, and you should never touch someone's head because it is considered rude. Through this trip, I realized that even though we have different languages, we share many values. We promised to stay in touch and visit each other's countries in the future."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Listen to the talk and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "Quan joined the ASEAN Youth Camp in Vietnam last summer.", "answer": false, "explanation": "False. The camp was in 'Bangkok, Thailand'." },
        { "id": 2, "question": "The main goal of the camp was to build solidarity among the youth.", "answer": true, "explanation": "True. Quan says the goal was to 'learn about each other's cultures and build solidarity'." },
        { "id": 3, "question": "Quan introduced the Imperial Citadel of Thang Long to his friends.", "answer": true, "explanation": "True. He was 'proud to introduce... the Imperial Citadel of Thang Long'." },
        { "id": 4, "question": "Touching someone's head is considered polite in ASEAN countries.", "answer": false, "explanation": "False. He says 'you should never touch someone's head because it is considered rude'." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Listen again and fill in the blanks with the correct word (ONE word only).",
      "questions": [
        { "id": 5, "sentence": "Quan met friends from Singapore, Indonesia, and the _______.", "answer": "Philippines", "hint": "A country in Southeast Asia." },
        { "id": 6, "sentence": "They learned about local _______, such as removing shoes.", "answer": "etiquette", "hint": "Rules of polite behavior." },
        { "id": 7, "sentence": "It is _______ to take off your shoes before entering a home.", "answer": "customary", "hint": "Usually done according to custom." },
        { "id": 8, "sentence": "Quan realized that ASEAN countries share many _______ despite different languages.", "answer": "values", "hint": "Important beliefs or standards." }
      ]
    }
  ]
};

export const UNIT3_LISTENING_DATA: ListeningData = {
  "module_id": "u3_listening",
  "title": "LISTENING: MY GREEN PLEDGE",
  "unit_context": "Unit 3: Global Warming",
  "audio_source": "assets/audio/u3_listening_monologue.mp3",
  "transcript": {
    "title": "Small Steps to Save the Planet",
    "speakers": ["Lan (Student)"],
    "content": "Hello everyone, my name is Lan. I used to think that global warming was a distant problem, something that only happened at the North Pole. But last summer, my city experienced a terrible heatwave. It was so hot that we couldn't go outside for days. That scared me, so I decided to learn more. I realized that my daily activities contributed to my carbon footprint. So, I made some changes. First, I stopped using single-use plastic bags and bought a reusable water bottle. Second, instead of asking my dad to drive me to school, I started cycling. It keeps me healthy and produces zero emissions. At school, I also joined a project to plant more trees in our local park. I believe that if we all take small steps to protect the ecosystem, we can make a big difference."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Listen to the talk and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "Lan always believed that global warming was a serious problem near her home.", "answer": false, "explanation": "False. She used to think it was a 'distant problem'." },
        { "id": 2, "question": "A severe heatwave last summer made Lan change her mind.", "answer": true, "explanation": "True. She mentions 'my city experienced a terrible heatwave... That scared me'." },
        { "id": 3, "question": "Lan now travels to school by car to avoid the heat.", "answer": false, "explanation": "False. She 'started cycling' instead of being driven by her dad." },
        { "id": 4, "question": "Lan believes individual actions can create a positive impact.", "answer": true, "explanation": "True. She says 'if we all take small steps... we can make a big difference'." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Listen again and fill in the blanks with the correct word (ONE word only).",
      "questions": [
        { "id": 5, "sentence": "Lan realized her daily activities added to her _______ footprint.", "answer": "carbon", "hint": "The amount of CO2 released." },
        { "id": 6, "sentence": "She stopped using single-use _______ bags.", "answer": "plastic", "hint": "A synthetic material." },
        { "id": 7, "sentence": "Lan joined a school project to plant _______ in the local park.", "answer": "trees", "hint": "Plants that provide oxygen." },
        { "id": 8, "sentence": "We need to protect the _______ to save our planet.", "answer": "ecosystem", "hint": "A community of interacting organisms." }
      ]
    }
  ]
};

export const UNIT4_LISTENING_DATA: ListeningData = {
  "module_id": "u4_listening",
  "title": "LISTENING: RESTORING THE PAST",
  "unit_context": "Unit 4: World Heritage",
  "audio_source": "assets/audio/u4_listening_monologue.mp3",
  "transcript": {
    "title": "A Trip to the Imperial City",
    "speakers": ["Ba (Student)"],
    "content": "Hi everyone, I'm Ba. Last month, my history class took a field trip to the Complex of Hue Monuments in central Vietnam. Walking through the Imperial Citadel, I was amazed by the beautiful architecture, but I also felt sad seeing some parts lying in ruins. Our tour guide explained that wars and harsh weather had damaged many buildings over time. However, it was inspiring to see the restoration work going on. We saw experts carefully repairing the old walls and gates to bring them back to their original state. It made me realize that preserving our heritage is not easy; it takes a lot of time, money, and effort. As students, we can contribute by raising awareness. We should tell others about the value of these sites and never do things like littering or drawing on the walls."
  },
  "tasks": [
    {
      "task_id": "task_1_tf",
      "type": "true_false",
      "instruction": "Listen to the talk and decide whether the statements are True (T) or False (F).",
      "questions": [
        { "id": 1, "question": "Ba visited the Imperial Citadel with his family.", "answer": false, "explanation": "False. He went with his 'history class'." },
        { "id": 2, "question": "Some parts of the Citadel were damaged by wars and weather.", "answer": true, "explanation": "True. The guide explained that 'wars and harsh weather had damaged many buildings'." },
        { "id": 3, "question": "Restoring heritage sites is a quick and cheap process.", "answer": false, "explanation": "False. Ba says 'it takes a lot of time, money, and effort'." },
        { "id": 4, "question": "Ba believes students should avoid drawing on the walls of heritage sites.", "answer": true, "explanation": "True. He says we should 'never do things like... drawing on the walls'." }
      ]
    },
    {
      "task_id": "task_2_gapfill",
      "type": "fill_in_blanks",
      "instruction": "Listen again and fill in the blanks with the correct word (ONE word only).",
      "questions": [
        { "id": 5, "sentence": "Ba felt sad seeing some parts of the Citadel lying in _______.", "answer": "ruins", "hint": "The remains of a destroyed building." },
        { "id": 6, "sentence": "Experts were carefully _______ the old walls and gates.", "answer": "repairing", "hint": "Fixing something broken." },
        { "id": 7, "sentence": "Preserving heritage takes a lot of time and _______.", "answer": "effort", "hint": "Physical or mental energy." },
        { "id": 8, "sentence": "Students can help by raising _______ about the value of these sites.", "answer": "awareness", "hint": "Knowledge or perception of a situation." }
      ]
    }
  ]
};

// Pre-Writing Data
export const unit1PreWriting: SentenceScrambleItem[] = [
  {
    id: 1,
    scrambled: ["often", "clothes", "parents", "My", "judge", "my", "and", "hairstyle"],
    correct_sentence: "My parents often judge my clothes and hairstyle.",
    vietnamese_meaning: "Bố mẹ tôi thường phán xét quần áo và kiểu tóc của tôi."
  },
  {
    id: 2,
    scrambled: ["arguments", "curfew", "lead", "Strict", "can", "to", "often"],
    correct_sentence: "Strict curfew can often lead to arguments.",
    vietnamese_meaning: "Giờ giới nghiêm nghiêm ngặt thường có thể dẫn đến tranh cãi."
  }
];

export const unit2PreWriting: SentenceScrambleItem[] = [
  {
    id: 1,
    scrambled: ["famous", "scenery", "Ha Long Bay", "is", "picturesque", "for", "its"],
    correct_sentence: "Ha Long Bay is famous for its picturesque scenery.",
    vietnamese_meaning: "Vịnh Hạ Long nổi tiếng với phong cảnh đẹp như tranh vẽ."
  },
  {
    id: 2,
    scrambled: ["ancient", "walking", "was", "I", "town", "around", "the"],
    correct_sentence: "I was walking around the ancient town.",
    vietnamese_meaning: "Tôi đang đi dạo quanh khu phố cổ."
  }
];

export const unit3PreWriting: SentenceScrambleItem[] = [
  {
    id: 1,
    scrambled: ["city", "deserted", "Local", "people", "the", "tourists", "as", "arrived"],
    correct_sentence: "Local people deserted the city as tourists arrived.",
    vietnamese_meaning: "Người dân địa phương rời bỏ thành phố khi du khách đến."
  }
];

export const unit4PreWriting: SentenceScrambleItem[] = [
  {
    id: 1,
    scrambled: ["monument", "is", "both", "ancient", "and", "The", "well-known"],
    correct_sentence: "The monument is both ancient and well-known.",
    vietnamese_meaning: "Di tích này vừa cổ kính vừa nổi tiếng."
  }
];

// Practice Tests
export const UNIT1_PRACTICE_TEST: PracticeTestData = {
  module_id: "u1_practice_test",
  title: "Unit 1: GENERATION GAP AND INDEPENDENT LIFE",
  unit_context: "Unit 1: Generation Gap",
  type: "gamified_test",
  total_questions: 20,
  time_limit_minutes: 45,
  description: "Vocabulary (Family & Independence), Present Simple, Continuous & Stative Verbs",
  sections: [
    {
      "section_name": "Mixed Skills Assessment",
      "questions": [
        {"id": 1, "type": "multiple_choice", "question": "The ______ is the difference in attitudes or behavior between younger and older age groups.", "options": ["generation gap", "school performance", "future career", "body image"], "answer": "generation gap", "explanation": "Generation gap: Khoảng cách thế hệ."},
        {"id": 2, "type": "multiple_choice", "question": "My parents are very ______. They have a lot of rules and expect me to follow them strictly.", "options": ["easy-going", "old-fashioned", "strict", "independent"], "answer": "strict", "explanation": "Strict: Nghiêm khắc."},
        {"id": 3, "type": "multiple_choice", "question": "She is an ______ girl. She can cook, clean, and take care of herself without help.", "options": ["independent", "dependent", "old-fashioned", "unreliable"], "answer": "independent", "explanation": "Independent: Tự lập."},
        {"id": 4, "type": "multiple_choice", "question": "I get some ______ from my parents every week to buy snacks or books.", "options": ["relationship", "pocket money", "manners", "trends"], "answer": "pocket money", "explanation": "Pocket money: Tiền tiêu vặt."},
        {"id": 5, "type": "multiple_choice", "question": "My grandmother is a bit ______. She doesn't like using smartphones or social media.", "options": ["trendy", "on trend", "old-fashioned", "reliable"], "answer": "old-fashioned", "explanation": "Old-fashioned: Lỗi thời/Cổ hủ."},
        {"id": 6, "type": "multiple_choice", "question": "It's important to have good ______ when you talk to older people.", "options": ["manners", "gaps", "breaks", "trends"], "answer": "manners", "explanation": "Good manners: Cách hành xử tốt/Có lễ phép."},
        {"id": 7, "type": "multiple_choice", "question": "He is so ______. He only thinks about himself and never shares anything with others.", "options": ["unselfish", "reliable", "selfish", "powerful"], "answer": "selfish", "explanation": "Selfish: Ích kỷ."},
        {"id": 8, "type": "multiple_choice", "question": "We can always ______ on him because he is a very ______ person.", "options": ["rely / unreliable", "depend / independent", "rely / reliable", "relate / related"], "answer": "rely / reliable", "explanation": "Rely on someone (tin tưởng ai) - Reliable person (người đáng tin cậy)."},
        {"id": 9, "type": "multiple_choice", "question": "My mother often ______ me about cleaning my room, which makes me feel annoyed.", "options": ["sets", "nags", "carries on", "breaks"], "answer": "nags", "explanation": "Nag someone about something: Cằn nhằn ai về việc gì."},
        {"id": 10, "type": "multiple_choice", "question": "Many students are worried about their ______ and want to find a good job.", "options": ["body image", "school performance", "future career", "generation gap"], "answer": "future career", "explanation": "Future career: Sự nghiệp tương lai."},
        {"id": 11, "type": "grammar", "question": "I ______ up at 6 o'clock every morning.", "options": ["wake", "wakes", "am waking", "waking"], "answer": "wake", "explanation": "Thói quen hàng ngày -> Hiện tại đơn."},
        {"id": 12, "type": "grammar", "question": "Look! The bus ______ for Hồ Chí Minh City.", "options": ["leave", "leaves", "is leaving", "has left"], "answer": "is leaving", "explanation": "Hành động đang diễn ra tại thời điểm nói (Look!) -> Hiện tại tiếp diễn."},
        {"id": 13, "type": "grammar", "question": "We ______ to school by bus this week because our bikes are broken.", "options": ["don't go", "aren't going", "doesn't go", "isn't going"], "answer": "aren't going", "explanation": "Tình huống tạm thời (this week) -> Hiện tại tiếp diễn."},
        {"id": 14, "type": "grammar", "question": "______ you ______ swimming twice a week?", "options": ["Do / go", "Are / going", "Does / go", "Is / going"], "answer": "Do / go", "explanation": "Hỏi về tần suất/thói quen -> Hiện tại đơn."},
        {"id": 15, "type": "grammar", "question": "I ______ a film with my friends tonight. I've already bought the tickets.", "options": ["watch", "watches", "am watching", "watched"], "answer": "am watching", "explanation": "Kế hoạch chắc chắn trong tương lai gần -> Hiện tại tiếp diễn."},
        {"id": 16, "type": "grammar", "question": "He ______ always ______ my computer without asking!", "options": ["is / using", "does / use", "has / used", "was / using"], "answer": "is / using", "explanation": "S + is + always + V-ing: Phàn nàn về một thói quen gây khó chịu."},
        {"id": 17, "type": "grammar", "question": "What ______ she ______ this evening?", "options": ["does / do", "is / doing", "do / do", "are / doing"], "answer": "is / doing", "explanation": "Hỏi về kế hoạch tối nay -> Hiện tại tiếp diễn."},
        {"id": 18, "type": "grammar", "question": "Tuan ______ in Hà Nội with his relatives.", "options": ["live", "lives", "is living", "living"], "answer": "lives", "explanation": "Sự thật lâu dài/ổn định -> Hiện tại đơn."},
        {"id": 19, "type": "grammar", "question": "I ______ my parents don't like my friends.", "options": ["am thinking", "think", "thinks", "thought"], "answer": "think", "explanation": "Think (tin rằng/quan điểm) là động từ trạng thái -> Không chia tiếp diễn."},
        {"id": 20, "type": "grammar", "question": "Tom ______ of hanging out with his friends this afternoon.", "options": ["thinks", "is thinking", "think", "are thinking"], "answer": "is thinking", "explanation": "Think (cân nhắc/suy nghĩ nảy ra trong đầu) -> Có thể chia tiếp diễn."}
      ]
    }
  ]
};

export const UNIT2_PRACTICE_TEST: PracticeTestData = {
  module_id: "u2_practice_test",
  title: "Unit 2: VIETNAM AND ASEAN",
  unit_context: "Unit 2: Vietnam and ASEAN",
  type: "gamified_test",
  total_questions: 20,
  time_limit_minutes: 45,
  description: "Pronunciation (-ed), Vocabulary (Culture/Geography) & Past Tenses",
  sections: [
    {
      "section_name": "Mixed Skills Assessment",
      "questions": [
        {"id": 1, "type": "multiple_choice", "question": "Choose the word whose underlined part is pronounced differently: -ed ending", "options": ["stopped", "watched", "cleaned", "talked"], "answer": "cleaned", "explanation": "Quy tắc đuôi -ed: 'cleaned' phát âm là /d/, các từ còn lại là /t/."},
        {"id": 2, "type": "multiple_choice", "question": "Choose the word whose underlined part is pronounced differently: -ed ending", "options": ["wanted", "needed", "visited", "played"], "answer": "played", "explanation": "Quy tắc đuôi -ed: 'played' phát âm là /d/, các từ còn lại là /id/."},
        {"id": 3, "type": "multiple_choice", "question": "Choose the word whose underlined part is pronounced differently: -ed ending", "options": ["lived", "loved", "cooked", "joined"], "answer": "cooked", "explanation": "Quy tắc đuôi -ed: 'cooked' phát âm là /t/, các từ còn lại là /d/."},
        {"id": 4, "type": "multiple_choice", "question": "A ______ is a large hole in the side of a hill or under the ground.", "options": ["dune", "cave", "valley", "waterfall"], "answer": "cave", "explanation": "Cave: Hang động."},
        {"id": 5, "type": "multiple_choice", "question": "The Temple of Literature is a famous ______ attraction in Hanoi.", "options": ["tourist", "tour", "tourism", "touring"], "answer": "tourist", "explanation": "Tourist attraction: Điểm thu hút khách du lịch."},
        {"id": 6, "type": "multiple_choice", "question": "Hoi An Ancient Town is known for its ______ architecture.", "options": ["modern", "picturesque", "noisy", "high-tech"], "answer": "picturesque", "explanation": "Picturesque: Đẹp như tranh vẽ."},
        {"id": 7, "type": "multiple_choice", "question": "People go to the pagoda to ______ Buddha.", "options": ["blame", "worship", "annoy", "confuse"], "answer": "worship", "explanation": "Worship: Thờ cúng/bái lạy."},
        {"id": 8, "type": "multiple_choice", "question": "In many cultures, a ______ is a common way to greet someone formally.", "options": ["handshake", "push", "jump", "hit"], "answer": "handshake", "explanation": "Handshake: Cái bắt tay."},
        {"id": 9, "type": "multiple_choice", "question": "It is considered ______ to point your finger at someone in some countries.", "options": ["acceptable", "social", "impolite", "picturesque"], "answer": "impolite", "explanation": "Impolite: Bất lịch sự (không thể chấp nhận được)."},
        {"id": 10, "type": "multiple_choice", "question": "Before entering a Japanese house, you should take ______ your shoes.", "options": ["away", "off", "in", "up"], "answer": "off", "explanation": "Take off: Cởi ra (giày, dép)."},
        {"id": 11, "type": "multiple_choice", "question": "The Imperial City of Hue is a massive ______ with many palaces and temples.", "options": ["skyscraper", "citadel", "dune", "valley"], "answer": "citadel", "explanation": "Citadel: Thành quách/Kinh thành."},
        {"id": 12, "type": "word_form", "question": "She felt extremely ______ because she failed the exam. (DISAPPOINT)", "options": ["disappointing", "disappointment", "disappointed", "disappoints"], "answer": "disappointed", "explanation": "Tính từ chỉ cảm xúc con người: Disappointed."},
        {"id": 13, "type": "word_form", "question": "The instructions were very ______, so I didn't know what to do. (CONFUSE)", "options": ["confused", "confusing", "confusion", "confuses"], "answer": "confusing", "explanation": "Tính từ chỉ đặc điểm sự việc: Confusing (gây khó hiểu)."},
        {"id": 14, "type": "grammar", "question": "We ______ to France last year.", "options": ["move", "moved", "were moving", "have moved"], "answer": "moved", "explanation": "Last year -> Quá khứ đơn."},
        {"id": 15, "type": "grammar", "question": "At 8 p.m. last night, I ______ TV while my sister was reading a book.", "options": ["watched", "was watching", "watch", "am watching"], "answer": "was watching", "explanation": "Thời điểm cụ thể trong quá khứ -> Quá khứ tiếp diễn."},
        {"id": 16, "type": "grammar", "question": "The light ______ out while we were having dinner.", "options": ["went", "was going", "goes", "has gone"], "answer": "went", "explanation": "Hành động xen vào (điện tắt) dùng Quá khứ đơn."},
        {"id": 17, "type": "grammar", "question": "What ______ you doing when I called you yesterday?", "options": ["did", "are", "were", "was"], "answer": "were", "explanation": "Cấu trúc câu hỏi quá khứ tiếp diễn: were + S + V-ing."},
        {"id": 18, "type": "grammar", "question": "He ______ his leg when he was playing football.", "options": ["break", "broke", "was breaking", "breaks"], "answer": "broke", "explanation": "Hành động xen vào (gãy chân) dùng Quá khứ đơn."},
        {"id": 19, "type": "grammar", "question": "While my mom was cooking, my dad ______ the car.", "options": ["washed", "washes", "was washing", "is washing"], "answer": "was washing", "explanation": "Hai hành động song song trong quá khứ cùng dùng quá khứ tiếp diễn."},
        {"id": 20, "type": "grammar", "question": "I saw him at the park two days ______.", "options": ["ago", "last", "yesterday", "in"], "answer": "ago", "explanation": "Dấu hiệu nhận biết thì Quá khứ đơn: ago (cách đây)."}
      ]
    }
  ]
};

export const UNIT3_PRACTICE_TEST: PracticeTestData = {
  module_id: "u3_practice_test",
  title: "Unit 3: GLOBAL WARMING AND ECOLOGICAL SYSTEMS",
  unit_context: "Unit 3: Global Warming",
  type: "gamified_test",
  total_questions: 20,
  time_limit_minutes: 45,
  description: "Vocabulary (Ecosystems & Weather), Phrasal Verbs & Word Forms",
  sections: [
    {
      "section_name": "Part 1: Ecosystems & Grammar",
      "questions": [
        {"id": 1, "type": "multiple_choice", "question": "A ______ is a large area of land that has very little water and very few plants.", "options": ["jungle", "swamp", "desert", "pond"], "answer": "desert", "explanation": "Desert: Sa mạc."},
        {"id": 2, "type": "multiple_choice", "question": "The Amazon is the world's largest tropical ______.", "options": ["ocean", "jungle", "desert", "grassland"], "answer": "jungle", "explanation": "Jungle: Rừng nhiệt đới (Amazon)."},
        {"id": 3, "type": "multiple_choice", "question": "Due to ______, the Earth's average temperature is rising every year.", "options": ["extreme weather", "global warming", "sea level", "ecosystem"], "answer": "global warming", "explanation": "Global warming: Sự nóng lên toàn cầu."},
        {"id": 4, "type": "multiple_choice", "question": "Many species are in danger of ______ because their habitats are being destroyed.", "options": ["extinct", "extinction", "extincted", "extinctive"], "answer": "extinction", "explanation": "In danger of extinction: Có nguy cơ tuyệt chủng."},
        {"id": 5, "type": "multiple_choice", "question": "A ______ is a long period of time when there is little or no rain.", "options": ["flood", "hurricane", "drought", "heatwave"], "answer": "drought", "explanation": "Drought: Hạn hán."},
        {"id": 6, "type": "multiple_choice", "question": "When the ______ melt, the sea level will rise significantly.", "options": ["ice caps", "grasslands", "deserts", "ponds"], "answer": "ice caps", "explanation": "Ice caps: Chỏm băng/Băng vĩnh cửu tan chảy làm nước biển dâng."},
        {"id": 7, "type": "multiple_choice", "question": "The heavy rain caused a ______ that buried several houses under mud and rocks.", "options": ["wildfire", "landslide", "heatwave", "drought"], "answer": "landslide", "explanation": "Landslide: Sạt lở đất."},
        {"id": 8, "type": "multiple_choice", "question": "Animals and plants living in the ______ ecosystem are affected by plastic pollution.", "options": ["marine", "desert", "jungle", "grassland"], "answer": "marine", "explanation": "Marine ecosystem: Hệ sinh thái biển."},
        {"id": 9, "type": "multiple_choice", "question": "We should ______ plastic bottles and cans to protect the environment.", "options": ["desert", "recycle", "affect", "put off"], "answer": "recycle", "explanation": "Recycle: Tái chế."},
        {"id": 10, "type": "multiple_choice", "question": "It is better to use ______ bags instead of plastic ones.", "options": ["recyclable", "reusable", "organic", "flooded"], "answer": "reusable", "explanation": "Reusable bags: Túi có thể tái sử dụng."},
        {"id": 11, "type": "grammar", "question": "Please ______ the lights before you leave the room to save energy.", "options": ["put off", "put on", "get rid of", "take off"], "answer": "put off", "explanation": "Trong ngữ cảnh này, 'put off' thường mang nghĩa trì hoãn, tuy nhiên câu này thường dùng 'turn off'. Dựa trên lựa chọn, 'put off' có thể hiểu là tắt/ngừng (ít phổ biến hơn turn off)."},
        {"id": 12, "type": "grammar", "question": "The football match was ______ until next Sunday because of the hurricane.", "options": ["put on", "put off", "taken off", "gotten rid of"], "answer": "put off", "explanation": "Put off: Trì hoãn."},
        {"id": 13, "type": "grammar", "question": "We need to ______ all the old furniture before moving to the new house.", "options": ["get rid of", "put on", "put off", "take away"], "answer": "get rid of", "explanation": "Get rid of: Loại bỏ/Vứt bỏ."},
        {"id": 14, "type": "word_form", "question": "The streets were ______ after the heavy storm last night.", "options": ["flood", "flooding", "flooded", "floods"], "answer": "flooded", "explanation": "Be flooded: Bị ngập lụt."},
        {"id": 15, "type": "word_form", "question": "Parents' love for their children is often ______.", "options": ["condition", "conditional", "unconditionally", "unconditional"], "answer": "unconditional", "explanation": "Unconditional love: Tình yêu vô điều kiện."},
        {"id": 16, "type": "word_form", "question": "How does pollution ______ our health?", "options": ["effect", "affect", "effective", "affective"], "answer": "affect", "explanation": "Affect (v): Gây ảnh hưởng."},
        {"id": 17, "type": "grammar", "question": "I ______ here for 15 minutes and I'm still waiting.", "options": ["was", "am", "have been", "had been"], "answer": "have been", "explanation": "Hành động bắt đầu trong quá khứ kéo dài đến hiện tại (for 15 minutes) -> Hiện tại hoàn thành."},
        {"id": 18, "type": "grammar", "question": "Last week, the volunteers ______ 10 sea turtles.", "options": ["save", "saved", "have saved", "were saving"], "answer": "saved", "explanation": "Last week -> Quá khứ đơn."},
        {"id": 19, "type": "grammar", "question": "So far, they ______ 10 sea turtles from the polluted beach.", "options": ["save", "saved", "have saved", "saving"], "answer": "have saved", "explanation": "So far -> Hiện tại hoàn thành."},
        {"id": 20, "type": "grammar", "question": "______ you ever ______ to India?", "options": ["Did / go", "Have / been", "Were / been", "Have / gone"], "answer": "Have / been", "explanation": "Hỏi về trải nghiệm (ever) -> Have you ever been to...?"}
      ]
    }
  ]
};

export const UNIT4_PRACTICE_TEST: PracticeTestData = {
  module_id: "u4_practice_test",
  title: "Unit 4: PRESERVING WORLD HERITAGE",
  unit_context: "Unit 4: World Heritage",
  type: "gamified_test",
  total_questions: 20,
  time_limit_minutes: 45,
  description: "Heritage Vocabulary, Construction Materials & Paired Conjunctions",
  sections: [
    {
      "section_name": "Mixed Skills Mastery",
      "questions": [
        {"id": 1, "type": "multiple_choice", "question": "A ______ is a tower with a powerful light that guides ships at sea.", "options": ["castle", "monument", "lighthouse", "pyramid"], "answer": "lighthouse", "explanation": "Lighthouse: Ngọn hải đăng."},
        {"id": 2, "type": "multiple_choice", "question": "Ha Long Bay is a famous ______ Site in Vietnam recognized by UNESCO.", "options": ["World Heritage", "Local Heritage", "Monumental", "Residential"], "answer": "World Heritage", "explanation": "World Heritage Site: Di sản thế giới."},
        {"id": 3, "type": "multiple_choice", "question": "We need to ______ our historical buildings for future generations.", "options": ["ruin", "preserve", "develop", "trade"], "answer": "preserve", "explanation": "Preserve: Bảo tồn."},
        {"id": 4, "type": "multiple_choice", "question": "The ______ of the ancient city include broken walls and destroyed temples.", "options": ["statue", "castle", "ruins", "terrace"], "answer": "ruins", "explanation": "Ruins: Tàn tích/Phế tích."},
        {"id": 5, "type": "multiple_choice", "question": "Many ancient statues were carved out of ______ or stone.", "options": ["steel", "concrete", "glass", "marble"], "answer": "marble", "explanation": "Marble: Đá cẩm thạch."},
        {"id": 6, "type": "multiple_choice", "question": "Sapa is famous for its beautiful green rice ______.", "options": ["dunes", "terraces", "valleys", "mountains"], "answer": "terraces", "explanation": "Rice terraces: Ruộng bậc thang."},
        {"id": 7, "type": "multiple_choice", "question": "The ______ of this new technology has improved communication.", "options": ["preservation", "development", "repair", "selection"], "answer": "development", "explanation": "Development: Sự phát triển."},
        {"id": 8, "type": "multiple_choice", "question": "This bridge is made of reinforced ______ and steel.", "options": ["clay", "marble", "concrete", "glass"], "answer": "concrete", "explanation": "Reinforced concrete: Bê tông cốt thép."},
        {"id": 9, "type": "multiple_choice", "question": "The statue was so badly damaged that the harm was ______.", "options": ["reparable", "irreparable", "repaired", "repairable"], "answer": "irreparable", "explanation": "Irreparable: Không thể sửa chữa/cứu vãn được."},
        {"id": 10, "type": "multiple_choice", "question": "Hoi An was an important ______ port in Southeast Asia centuries ago.", "options": ["trading", "developing", "residential", "communicative"], "answer": "trading", "explanation": "Trading port: Thương cảng."},
        {"id": 11, "type": "grammar", "question": "The monument is ______ ancient ______ well-known.", "options": ["either / or", "both / and", "neither / and", "not only / or"], "answer": "both / and", "explanation": "Cặp liên từ: Both ... and ... (Vừa ... vừa ...)."},
        {"id": 12, "type": "grammar", "question": "Both the ancient city and the pyramid ______ from the first century.", "options": ["is", "was", "are", "has been"], "answer": "are", "explanation": "Với 'Both...and...', động từ luôn chia ở số nhiều (are)."},
        {"id": 13, "type": "grammar", "question": "Not only my brothers but also my dad ______ excited about the trip.", "options": ["are", "is", "were", "be"], "answer": "is", "explanation": "Với 'Not only...but also...', động từ chia theo chủ ngữ gần nhất (my dad - số ít)."},
        {"id": 14, "type": "grammar", "question": "We can ______ go to the handicraft market ______ go to the museum.", "options": ["neither / nor", "both / and", "either / or", "not only / and"], "answer": "either / or", "explanation": "Either ... or ... (Hoặc cái này hoặc cái kia)."},
        {"id": 15, "type": "grammar", "question": "Neither the teacher nor the volunteers ______ at the temple right now.", "options": ["is", "was", "are", "am"], "answer": "are", "explanation": "Với 'Neither...nor...', động từ chia theo chủ ngữ gần nhất (the volunteers - số nhiều)."},
        {"id": 16, "type": "grammar", "question": "She ______ baked the cake herself ______ bought a bouquet of flowers.", "options": ["not only / but also", "either / nor", "both / or", "neither / but also"], "answer": "not only / but also", "explanation": "Cặp liên từ: Not only ... but also ... (Không những ... mà còn ...)."},
        {"id": 17, "type": "grammar", "question": "______ does the ancient city have a palace, but also three large temples.", "options": ["Not only", "Both", "Either", "Neither"], "answer": "Not only", "explanation": "Cấu trúc đảo ngữ với 'Not only' khi đứng đầu câu nhấn mạnh."},
        {"id": 18, "type": "grammar", "question": "Either Nancy or you ______ the walking tour.", "options": ["book", "books", "booking", "has booked"], "answer": "book", "explanation": "Động từ chia theo chủ ngữ 'you' -> dùng 'book'."},
        {"id": 19, "type": "grammar", "question": "He likes ______ the city ______ the country. He prefers the beach.", "options": ["both / and", "either / or", "neither / nor", "not only / but also"], "answer": "neither / nor", "explanation": "Dựa vào câu sau (Thích biển), suy ra anh ta không thích cả thành phố lẫn nông thôn (neither...nor)."},
        {"id": 20, "type": "grammar", "question": "I drank ______ beer ______ wine last night. I only had water.", "options": ["either / or", "both / and", "neither / nor", "not only / but also"], "answer": "neither / nor", "explanation": "Vì chỉ uống nước nên không uống cả bia lẫn rượu (neither...nor)."}
      ]
    }
  ]
};

// Ranking Data
export const UNIT_RANKING_DATA: RankingData = {
  module_id: "unit_class_ranking",
  label: "Class Ranking",
  vietnamese_label: "Bảng Xếp Hạng Lớp",
  icon: "trophy",
  unit_context: "Unit 1: The Generation Gap",
  user_performance: {
    student_id: "student53",
    student_name: "Nguyen Thi Thu Ha",
    current_rank: 5,
    total_students: 45,
    total_score: 850,
    progress_percentage: 75,
    trend: "up",
    message: "Bạn đang nằm trong Top 15% của lớp! Cố lên!"
  },
  top_students: [],
  nearby_competitors: []
};

// Error Correction Data
export const UNIT1_ERROR_CORRECTION: ErrorCorrectionData = {
  module_id: "u1_grammar_error_correction",
  title: "Error Stream (Find the Error)",
  description: "Find and correct the mistakes in the sentences related to Tenses and Stative Verbs.",
  questions: [
    {
      "id": 1,
      "sentence": "I [A] am thinking [B] that you [C] are right [D] about the generation gap.",
      "error_part": "A",
      "correction": "think",
      "explanation": "'Think' (quan điểm) là động từ trạng thái -> Dùng hiện tại đơn."
    },
    {
      "id": 2,
      "sentence": "She [A] is looking [B] very tired [C] after [D] the long trip.",
      "error_part": "A",
      "correction": "looks",
      "explanation": "'Look' (trông có vẻ) là động từ liên kết -> Không chia tiếp diễn."
    },
    {
      "id": 3,
      "sentence": "My parents [A] are owning [B] a large [C] house in [D] the countryside.",
      "error_part": "A",
      "correction": "own",
      "explanation": "'Own' (sở hữu) là động từ trạng thái -> Không chia tiếp diễn."
    },
    {
      "id": 4,
      "sentence": "Normally, he [A] is going [B] to school [C] by bus, [D] but today he cycles.",
      "error_part": "A",
      "correction": "goes",
      "explanation": "'Normally' chỉ thói quen -> Dùng hiện tại đơn."
    },
    {
      "id": 5,
      "sentence": "This soup [A] is tasting [B] delicious! [C] Who [D] cooked it?",
      "error_part": "A",
      "correction": "tastes",
      "explanation": "'Taste' (có vị) chỉ tính chất -> Dùng hiện tại đơn."
    }
  ]
};

export const UNIT2_ERROR_CORRECTION: ErrorCorrectionData = {
  module_id: "u2_grammar_error_correction",
  title: "Unit 2: Error Identification",
  description: "Find the mistake in each sentence (Past Simple, Past Continuous, Cleft Sentences)",
  questions: [
    {
      id: 1,
      sentence: "While we [A] were walking around Hoan Kiem Lake, we [B] see a group of [C] foreign [D] tourists.",
      error_part: "B",
      correction: "saw",
      explanation: "Hành động chen ngang trong quá khứ: dùng Past Simple (saw) thay vì hiện tại."
    },
    {
      id: 2,
      sentence: "It [A] was in Hanoi [B] where the 31st SEA Games [C] took [D] place.",
      error_part: "B",
      correction: "that",
      explanation: "Cấu trúc câu chẻ nhấn mạnh trạng ngữ: It was + place + THAT + clause."
    },
    {
      id: 3,
      sentence: "They [A] were listening to the presentation [B] when the electricity [C] was going [D] out.",
      error_part: "C",
      correction: "went",
      explanation: "Hành động cắt ngang (điện tắt) dùng Past Simple, hành động đang xảy ra (nghe) dùng Past Continuous."
    },
    {
      id: 4,
      sentence: "It was [A] my students [B] which actively [C] participated in the [D] cultural exchange.",
      error_part: "B",
      correction: "who",
      explanation: "Câu chẻ nhấn mạnh danh từ chỉ người (students) phải dùng 'who' hoặc 'that', không dùng 'which'."
    },
    {
      id: 5,
      sentence: "At this time [A] last week, we [B] prepared for the [C] English festival [D] at school.",
      error_part: "B",
      correction: "were preparing",
      explanation: "Dấu hiệu 'At this time last week' (giờ cụ thể trong quá khứ) yêu cầu dùng Past Continuous."
    }
  ]
};

export const UNIT3_ERROR_CORRECTION: ErrorCorrectionData = {
  module_id: "u3_grammar_error_correction",
  title: "Unit 3: Error Identification",
  description: "Distinguish between Present Perfect and Past Simple Tenses",
  questions: [
    {
      id: 1,
      sentence: "We [A] have visited our grandparents [B] in the countryside [C] two weeks [D] ago.",
      error_part: "A",
      correction: "visited",
      explanation: "Có mốc thời gian cụ thể trong quá khứ 'two weeks ago' -> Phải dùng Quá khứ đơn (visited)."
    },
    {
      id: 2,
      sentence: "She [A] has lived [B] in Ho Chi Minh City [C] since [D] five years.",
      error_part: "C",
      correction: "for",
      explanation: "Khoảng thời gian (five years) đi với 'for', mốc thời gian đi với 'since'."
    },
    {
      id: 3,
      sentence: "[A] When [B] have you started [C] learning English? - [D] About 10 years ago.",
      error_part: "B",
      correction: "did you start",
      explanation: "Câu hỏi với 'When' hỏi về thời điểm xác định trong quá khứ -> Dùng Quá khứ đơn."
    },
    {
      id: 4,
      sentence: "Tom [A] didn't meet his family [B] since he [C] left [D] for the US.",
      error_part: "A",
      correction: "hasn't met",
      explanation: "Dấu hiệu 'since' diễn tả hành động kéo dài từ quá khứ đến hiện tại -> Mệnh đề chính dùng Hiện tại hoàn thành."
    },
    {
      id: 5,
      sentence: "This is the [A] first time I [B] ate such [C] delicious [D] Pho in Hanoi.",
      error_part: "B",
      correction: "have eaten",
      explanation: "Cấu trúc 'This is the first time...' luôn đi with thì Hiện tại hoàn thành."
    }
  ]
};

export const UNIT4_ERROR_CORRECTION: ErrorCorrectionData = {
  module_id: "u4_grammar_error_correction",
  title: "Unit 4: Error Identification",
  description: "Paired Conjunctions (Both...and, Not only...but also, Either...or, Neither...nor)",
  questions: [
    {
      id: 1,
      sentence: "[A] Both the husband [B] and the wife [C] wants to travel [D] to Da Lat.",
      error_part: "C",
      correction: "want",
      explanation: "Cấu trúc 'Both ... and ...' luôn đi với động từ số nhiều."
    },
    {
      id: 2,
      sentence: "You can [A] choose [B] either to go to the cinema [C] nor to stay [D] at home.",
      error_part: "C",
      correction: "or",
      explanation: "Sai cặp liên từ: 'Either' đi với 'or'. 'Neither' mới đi với 'nor'."
    },
    {
      id: 3,
      sentence: "[A] Not only the students [B] but also the teacher [C] are excited about [D] the trip.",
      error_part: "C",
      correction: "is",
      explanation: "Quy tắc hòa hợp chủ ngữ: Với 'Not only... but also', động từ chia theo chủ ngữ thứ 2 (gần động từ nhất). Ở đây 'the teacher' là số ít -> dùng 'is'."
    },
    {
      id: 4,
      sentence: "She is [A] neither beautiful [B] or intelligent, [C] but she is very [D] kind.",
      error_part: "B",
      correction: "nor",
      explanation: "Sai cặp liên từ: 'Neither' phải đi với 'nor'."
    },
    {
      id: 5,
      sentence: "He is [A] both a [B] talented singer [C] and [D] acts very well.",
      error_part: "D",
      correction: "an actor",
      explanation: "Lỗi cấu trúc song hành: Sau 'both' là danh từ (a singer) thì sau 'and' cũng phải là danh từ (an actor) tương ứng, không dùng động từ (acts)."
    }
  ]
};

// Grammar Challenges
export const UNIT1_GRAMMAR_CHALLENGE: GrammarChallengeData = {
  module_id: "u1_grammar_challenge",
  title: "GRAMMAR CHALLENGE",
  unit_context: "Unit 1: Generation Gap",
  description: "Test your knowledge of Present Tenses and Stative Verbs.",
  total_questions: 10,
  questions: [
    { "id": 1, "type": "multiple_choice", "question": "My parents ______ me to be home by 9 p.m. every day.", "options": ["expect", "are expecting", "expects", "is expecting"], "answer": "expect", "explanation": "Thói quen/Sự thật hiển nhiên -> Hiện tại đơn." },
    { "id": 2, "type": "multiple_choice", "question": "I ______ that teenagers need more privacy.", "options": ["am thinking", "think", "thinks", "thought"], "answer": "think", "explanation": "'Think' mang nghĩa quan điểm (cho rằng) là động từ trạng thái -> Hiện tại đơn." },
    { "id": 3, "type": "multiple_choice", "question": "Look! The children ______ in the garden.", "options": ["play", "plays", "are playing", "played"], "answer": "are playing", "explanation": "Dấu hiệu 'Look!' -> Hành động đang diễn ra -> Hiện tại tiếp diễn." },
    { "id": 4, "type": "multiple_choice", "question": "She ______ very tired today. She needs some rest.", "options": ["seems", "is seeming", "seem", "seemed"], "answer": "seems", "explanation": "'Seem' là động từ nối (linking verb) chỉ trạng thái -> Không chia tiếp diễn." },
    { "id": 5, "type": "multiple_choice", "question": "We ______ of buying a new house next year.", "options": ["think", "are thinking", "thinks", "thought"], "answer": "are thinking", "explanation": "'Think of' mang nghĩa cân nhắc/suy nghĩ về việc gì (hành động) -> Có thể chia tiếp diễn." },
    { "id": 6, "type": "multiple_choice", "question": "Why ______ you ______ at me like that? Is there something on my face?", "options": ["do / look", "are / looking", "did / look", "have / looked"], "answer": "are / looking", "explanation": "Hành động đang diễn ra tại thời điểm nói -> Hiện tại tiếp diễn." },
    { "id": 7, "type": "multiple_choice", "question": "My father ______ working on weekends.", "options": ["isn't minding", "doesn't mind", "don't mind", "not mind"], "answer": "doesn't mind", "explanation": "'Mind' (phiền/ngại) là động từ trạng thái -> Hiện tại đơn." },
    { "id": 8, "type": "multiple_choice", "question": "This soup ______ delicious! Can I have the recipe?", "options": ["tastes", "is tasting", "taste", "tasted"], "answer": "tastes", "explanation": "'Taste' chỉ tính chất/vị của món ăn -> Động từ trạng thái -> Hiện tại đơn." },
    { "id": 9, "type": "multiple_choice", "question": "Normally, I ______ to school by bus, but today I am walking.", "options": ["go", "am going", "goes", "went"], "answer": "go", "explanation": "'Normally' chỉ thói quen thường xuyên -> Hiện tại đơn." },
    { "id": 10, "type": "multiple_choice", "question": "He ______ always ______ about his parents. It's really annoying!", "options": ["is / complaining", "does / complain", "did / complain", "has / complained"], "answer": "is / complaining", "explanation": "Cấu trúc 'always + V-ing' diễn tả sự phàn nàn về một thói quen xấu." }
  ]
};

export const UNIT2_GRAMMAR_CHALLENGE: GrammarChallengeData = {
  module_id: "u2_grammar_challenge",
  title: "Grammar Challenge",
  unit_context: "Unit 2: Vietnam and ASEAN",
  description: "Focus: Past Simple, Past Continuous & Cleft Sentences.",
  total_questions: 10,
  questions: [
    { "id": 1, "type": "multiple_choice", "question": "Vietnam ______ ASEAN in 1995.", "options": ["joined", "was joining", "joins", "has joined"], "answer": "joined", "explanation": "Past Simple: Sự kiện đã xảy ra và kết thúc tại một thời điểm cụ thể trong quá khứ (in 1995)." },
    { "id": 2, "type": "multiple_choice", "question": "At 8 p.m. last night, I ______ a documentary about ASEAN.", "options": ["watched", "was watching", "watch", "am watching"], "answer": "was watching", "explanation": "Past Continuous: Hành động đang diễn ra tại một thời điểm cụ thể trong quá khứ (At 8 p.m. last night)." },
    { "id": 3, "type": "multiple_choice", "question": "It was in Hanoi ______ the SEA Games took place.", "options": ["that", "where", "when", "which"], "answer": "that", "explanation": "Cleft Sentence (Câu chẻ): Nhấn mạnh trạng ngữ chỉ nơi chốn. Cấu trúc: It was + ... + that..." },
    { "id": 4, "type": "multiple_choice", "question": "We ______ dinner when the lights went out.", "options": ["had", "were having", "have", "are having"], "answer": "were having", "explanation": "Past Continuous: Hành động đang xảy ra (ăn tối) thì hành động khác cắt ngang (đèn tắt)." },
    { "id": 5, "type": "multiple_choice", "question": "It ______ the local people who helped the tourists.", "options": ["is", "was", "were", "are"], "answer": "was", "explanation": "Cleft Sentence: Động từ tobe chia theo thì của câu gốc (helped -> quá khứ -> was)." },
    { "id": 6, "type": "multiple_choice", "question": "While my mother was cooking, my father ______ the newspaper.", "options": ["read", "was reading", "is reading", "reads"], "answer": "was reading", "explanation": "Past Continuous: Hai hành động xảy ra song song cùng lúc trong quá khứ (dùng với While)." },
    { "id": 7, "type": "multiple_choice", "question": "It is the traditional costume ______ she likes best.", "options": ["that", "who", "whom", "where"], "answer": "that", "explanation": "Cleft Sentence: Nhấn mạnh tân ngữ chỉ vật (traditional costume) -> dùng 'that'." },
    { "id": 8, "type": "multiple_choice", "question": "He ______ to Singapore for a meeting last week.", "options": ["travels", "traveled", "was traveling", "has traveled"], "answer": "traveled", "explanation": "Past Simple: Dấu hiệu nhận biết 'last week'." },
    { "id": 9, "type": "multiple_choice", "question": "It was my close friend ______ sent me this postcard.", "options": ["which", "who", "whom", "whose"], "answer": "who", "explanation": "Cleft Sentence: Nhấn mạnh chủ ngữ chỉ người (my close friend) -> có thể dùng 'who' hoặc 'that'." },
    { "id": 10, "type": "multiple_choice", "question": "What were you doing when I ______ you yesterday?", "options": ["call", "called", "was calling", "am calling"], "answer": "called", "explanation": "Past Simple: Hành động cắt ngang (gọi điện) chia quá khứ đơn." }
  ]
};

export const UNIT3_GRAMMAR_CHALLENGE: GrammarChallengeData = {
  module_id: "u3_grammar_challenge",
  title: "Grammar Challenge",
  unit_context: "Unit 3: Global Warming",
  description: "Focus: Present Perfect vs Past Simple.",
  total_questions: 10,
  questions: [
    { "id": 1, "type": "multiple_choice", "question": "We _______ (clean) up the beach since early morning.", "options": ["cleaned", "have cleaned", "clean", "are cleaning"], "answer": "have cleaned", "explanation": "Có 'since' (kể từ khi) -> Hiện tại hoàn thành." }
  ]
};

export const UNIT4_GRAMMAR_CHALLENGE: GrammarChallengeData = {
  module_id: "u4_grammar_challenge",
  title: "Grammar Challenge",
  unit_context: "Unit 4: World Heritage",
  description: "Focus: Paired Conjunctions & Compound Nouns.",
  total_questions: 10,
  questions: [
    { "id": 1, "type": "multiple_choice", "question": "_______ the teacher and the students are visiting the museum.", "options": ["Both", "Either", "Neither", "Not only"], "answer": "Both", "explanation": "Cấu trúc 'Both... and...' đi với động từ số nhiều." }
  ]
};

// Word Form Data
export const UNIT1_WORD_FORMS: WordFormData = {
  module_id: "u1_word_forms",
  unit_context: "Unit 1: Generation Gap",
  forms: [
    {
      root_word: "Generate",
      derivatives: [
        { form: "Generation", type: "noun", meaning: "Thế hệ" },
        { form: "Generational", type: "adj", meaning: "Thuộc thế hệ" }
      ]
    },
    {
      root_word: "Depend",
      derivatives: [
        { form: "Independent", type: "adj", meaning: "Độc lập" },
        { form: "Independence", type: "noun", meaning: "Sự độc lập" },
        { form: "Dependable", type: "adj", meaning: "Đáng tin cậy" }
      ]
    },
    {
      root_word: "Reliable",
      derivatives: [
        { form: "Reliability", type: "noun", meaning: "Sự đáng tin cậy" },
        { form: "Rely", type: "verb", meaning: "Tin cậy, dựa vào" }
      ]
    },
    {
      root_word: "Decide",
      derivatives: [
        { form: "Decision", type: "noun", meaning: "Quyết định" },
        { form: "Decisive", type: "adj", meaning: "Quyết đoán" }
      ]
    },
    {
      root_word: "Honest",
      derivatives: [
        { form: "Honesty", type: "noun", meaning: "Sự trung thực" },
        { form: "Dishonest", type: "adj", meaning: "Không trung thực" }
      ]
    }
  ]
};

export const UNIT2_WORD_FORMS: WordFormData = {
  module_id: "u2_word_forms",
  unit_context: "Unit 2: Vietnam and ASEAN",
  forms: [
    {
      root_word: "Culture",
      derivatives: [
        { form: "Cultural", type: "adj", meaning: "Thuộc về văn hóa" },
        { form: "Cultured", type: "adj", meaning: "Có văn hóa, có học thức" }
      ]
    },
    {
      root_word: "Attract",
      derivatives: [
        { form: "Attraction", type: "noun", meaning: "Điểm thu hút, sự hấp dẫn" },
        { form: "Attractive", type: "adj", meaning: "Hấp dẫn, lôi cuốn" }
      ]
    },
    {
      root_word: "Polite",
      derivatives: [
        { form: "Politeness", type: "noun", meaning: "Sự lịch sự" },
        { form: "Impolite", type: "adj", meaning: "Bất lịch sự" }
      ]
    },
    {
      root_word: "Tradition",
      derivatives: [
        { form: "Traditional", type: "adj", meaning: "Truyền thống" },
        { form: "Traditionally", type: "adv", meaning: "Theo truyền thống" }
      ]
    },
    {
      root_word: "Modern",
      derivatives: [
        { form: "Modernise", type: "verb", meaning: "Hiện đại hóa" },
        { form: "Modernisation", type: "noun", meaning: "Sự hiện đại hóa" }
      ]
    }
  ]
};

export const UNIT3_WORD_FORMS: WordFormData = {
  module_id: "u3_word_forms",
  unit_context: "Unit 3: Global Warming",
  forms: [
    {
      root_word: "Warm",
      derivatives: [
        { form: "Warmth", type: "noun", meaning: "Sự ấm áp" },
        { form: "Warming", type: "adj/noun", meaning: "Sự làm nóng lên" }
      ]
    },
    { root_word: "Dry", derivatives: [{ form: "Drought", type: "noun", meaning: "Hạn hán" }] },
    { root_word: "Flood", derivatives: [{ form: "Flooded", type: "adj", meaning: "Bị ngập lụt" }] },
    { root_word: "Heat", derivatives: [{ form: "Heatwave", type: "noun", meaning: "Đợt nóng" }] },
    { root_word: "Extinct", derivatives: [{ form: "Extinction", type: "noun", meaning: "Sự tuyệt chủng" }] },
    { root_word: "Condition", derivatives: [{ form: "Conditional", type: "adj", meaning: "Có điều kiện" }, { form: "Unconditional", type: "adj", meaning: "Vô điều kiện" }] },
    { root_word: "Effect", derivatives: [{ form: "Affect", type: "verb", meaning: "Tác động" }, { form: "Effective", type: "adj", meaning: "Hi quả" }] },
    { root_word: "Forest", derivatives: [{ form: "Deforestation", type: "noun", meaning: "Nạn phá rừng" }] },
    { root_word: "Recycle", derivatives: [{ form: "Recyclable", type: "adj", meaning: "Có thể tái chế" }, { form: "Recycling", type: "noun", meaning: "Việc tái chế" }] },
    { root_word: "Reuse", derivatives: [{ form: "Reusable", type: "adj", meaning: "Có thể tái sử dụng" }] },
    { root_word: "Pollute", derivatives: [{ form: "Pollution", type: "noun", meaning: "Sự ô nhiễm" }, { form: "Pollutant", type: "noun", meaning: "Chất gây ô nhiễm" }] },
    { root_word: "Waste", derivatives: [{ form: "Wasteful", type: "adj", meaning: "Lãng phí" }] },
    { root_word: "Ice", derivatives: [{ form: "Icy", type: "adj", meaning: "Băng giá" }] }
  ]
};

export const UNIT4_WORD_FORMS: WordFormData = {
  module_id: "u4_word_forms",
  unit_context: "Unit 4: World Heritage",
  forms: [
    { root_word: "Preserve", derivatives: [{ form: "Preservation", type: "noun", meaning: "Sự bảo tồn" }, { form: "Preservative", type: "adj/noun", meaning: "Chất bảo quản" }] },
    { root_word: "Monument", derivatives: [{ form: "Monumental", type: "adj", meaning: "Mang tính kỷ niệm, đồ sộ" }] },
    { root_word: "Light", derivatives: [{ form: "Lighthouse", type: "noun", meaning: "Ngọn hải đăng" }] },
    { root_word: "Ruin", derivatives: [{ form: "Ruins", type: "noun", meaning: "Tàn tích" }] },
    { root_word: "Develop", derivatives: [{ form: "Development", type: "noun", meaning: "Sự phát triển" }, { form: "Developed", type: "adj", meaning: "Đã phát triển" }, { form: "Developing", type: "adj", meaning: "Đang phát triển" }] },
    { root_word: "Repair", derivatives: [{ form: "Reparable", type: "adj", meaning: "Có thể sửa chữa" }, { form: "Irreparable", type: "adj", meaning: "Không thể cứu vãn" }] },
    { root_word: "Communicate", derivatives: [{ form: "Communication", type: "noun", meaning: "Sự giao tiếp" }, { form: "Communicative", type: "adj", meaning: "Cởi mở" }] },
    { root_word: "Resident", derivatives: [{ form: "Residence", type: "noun", meaning: "Nơi cư trú" }, { form: "Residential", type: "adj", meaning: "Thuộc về khu dân cư" }] },
    { root_word: "Organise", derivatives: [{ form: "Organisation", type: "noun", meaning: "Tổ chức" }, { form: "Organised", type: "adj", meaning: "Ngăn nắp, có tổ chức" }] },
    { root_word: "Select", derivatives: [{ form: "Selection", type: "noun", meaning: "Sự lựa chọn" }, { form: "Selective", type: "adj", meaning: "Có chọn lọc" }] },
    { root_word: "Trade", derivatives: [{ form: "Trader", type: "noun", meaning: "Thương nhân" }, { form: "Trading", type: "noun", meaning: "Việc giao thương" }] },
    { root_word: "Bleach", derivatives: [{ form: "Coral bleaching", type: "noun", meaning: "Hiện tượng san hô tẩy trắng" }] },
    { root_word: "Fish", derivatives: [{ form: "Overfishing", type: "noun", meaning: "Đánh bắt quá mức" }] },
    { root_word: "Custom", derivatives: [{ form: "Customary", type: "adj", meaning: "Theo phong tục" }] }
  ]
};

// Course Data
export const COURSE_DATA: UnitData[] = [
  {
    id: "u1",
    title: "Unit 1: Generation Gap and Independent Life",
    vocab: [
      { id: 'u1-1', english: "Nuclear family", vietnamese: "Gia đình hạt nhân", example: "A family consisting of only parents and their children." },
      { id: 'u1-2', english: "Extended family", vietnamese: "Gia đình đa thế hệ", example: "A family that includes grandparents, aunts, uncles, and cousins." },
      { id: 'u1-3', english: "Generation gap", vietnamese: "Khoảng cách thế hệ", example: "The difference in attitudes and behavior between young and old people." },
      { id: 'u1-4', english: "Curfew", vietnamese: "Giờ giới nghiêm", example: "A rule that someone must be home by a specific time." },
      { id: 'u1-5', english: "Conflict", vietnamese: "Xung đột", example: "A serious disagreement or argument." },
      { id: 'u1-6', english: "Privacy", vietnamese: "Sự riêng tư", example: "The state of being free from public attention." },
      { id: 'u1-7', english: "Table manners", vietnamese: "Phép tắc ăn uống", example: "Having good table manners is important when dining with relatives." },
      { id: 'u1-8', english: "Conservative", vietnamese: "Bảo thủ", example: "My grandfather is quite conservative; he dislikes modern trends." },
      { id: 'u1-9', english: "Strict", vietnamese: "Nghiêm khắc", example: "Expecting people to obey rules completely." },
      { id: 'u1-10', english: "Independent", vietnamese: "Tự lập", example: "Confident and able to do things by oneself." },
      { id: 'u1-11', english: "Viewpoints", vietnamese: "Quan điểm", example: "We should respect the different viewpoints and opinions of each family member." },
      { id: 'u1-12', english: "Follow in footsteps", vietnamese: "Theo bước chân (nối nghiệp)", example: "He decided to follow in his father's footsteps and become a teacher." },
      { id: 'u1-13', english: "Soft skills", vietnamese: "Kỹ năng mềm", example: "Parents usually worry about their children's lack of soft skills." },
      { id: 'u1-14', english: "Childcare", vietnamese: "Chăm sóc trẻ em", example: "Who is responsible for childcare and housework in your family?" },
      { id: 'u1-15', english: "Impose", vietnamese: "Áp đặt", example: "Parents should avoid trying to impose their opinions on their children." }
    ],
    grammar: { topic: "Present Tenses & Stative Verbs", questions: [], games: [] },
    speaking: {
      drills: [
        { text: "I have a conflict with my parents.", translation: "Tôi có xung đột với bố mẹ mình.", focus: "Consonants" },
        { text: "They are very conservative.", translation: "Họ rất bảo thủ.", focus: "Vowels" },
        { text: "I want to be independent.", translation: "Tôi muốn được độc lập.", focus: "Word Stress" }
      ],
      interview: [
        { question: "How do you resolve conflicts with your parents?", keywords: ["talk", "understand", "listen", "respect"] },
        { question: "Do you live in a nuclear or extended family?", keywords: ["nuclear", "extended", "grandparents", "parents"] }
      ]
    },
    writing: { topic: "Generation Gap", prompt: "Write causes of generation gap.", preWriting: unit1PreWriting },
    reading: UNIT1_READING_DATA,
    listening: UNIT1_LISTENING_DATA
  },
  {
    id: "u2",
    title: "Unit 2: Vietnam and ASEAN",
    vocab: [
      { id: 'v2-1', english: "Cave", vietnamese: "Hang động", example: "Phong Nha is a famous cave in Vietnam." },
      { id: 'v2-2', english: "Dune", vietnamese: "Đụn cát", example: "Mui Ne is famous for its white and red sand dunes." },
      { id: 'v2-3', english: "Valley", vietnamese: "Thung lũng", example: "The valley was covered in a thick mist." },
      { id: 'v2-4', english: "Architecture", vietnamese: "Công trình kiến trúc", example: "I admire the ancient architecture of the temple." },
      { id: 'v2-5', english: "Tourist attraction", vietnamese: "Địa điểm tham quan du lịch", example: "Ha Long Bay is a major tourist attraction." },
      { id: 'v2-6', english: "Worship", vietnamese: "Thờ cúng, tôn thờ", example: "People come here to worship their ancestors." },
      { id: 'v2-7', english: "Cathedral", vietnamese: "Nhà thờ lớn", example: "Notre-Dame is a famous cathedral in Paris." },
      { id: 'v2-8', english: "Citadel", vietnamese: "Thành trì", example: "The Imperial Citadel of Thang Long is a UNESCO site." },
      { id: 'v2-9', english: "Pagoda", vietnamese: "Chùa", example: "Bai Dinh is the largest pagoda in Vietnam." },
      { id: 'v2-10', english: "Tomb", vietnamese: "Lăng mộ", example: "Many tourists visit the Royal Tombs in Hue." },
      { id: 'v2-11', english: "Crowded", vietnamese: "Đông đúc", example: "The city center is always crowded during the holidays." },
      { id: 'v2-12', english: "Historical", vietnamese: "Có liên quan đến lịch sử", example: "We visited many historical sites in Hanoi." },
      { id: 'v2-13', english: "Modern", vietnamese: "Hiện đại", example: "The hotel has a very modern design." },
      { id: 'v2-14', english: "Picturesque", vietnamese: "Đẹp như tranh, cổ kính", example: "The village is situated in a picturesque setting." },
      { id: 'v2-15', english: "Traditional", vietnamese: "Truyền thống", example: "Ao Dai is the traditional dress of Vietnam." },
      { id: 'v2-16', english: "Etiquette", vietnamese: "Nghi thức, phép tắc xã giao", example: "Local etiquette is important to understand when traveling." },
      { id: 'v2-17', english: "Social", vietnamese: "Xã hội", example: "She is a very social person who loves meeting new people." },
      { id: 'v2-18', english: "Accept", vietnamese: "Chấp nhận", example: "He decided to accept the challenge." },
      { id: 'v2-19', english: "Annoyed", vietnamese: "Khó chịu, bực mình", example: "I was annoyed by the loud noise." },
      { id: 'v2-20', english: "Anxious", vietnamese: "Lo âu, lo lắng", example: "She felt anxious about the upcoming exam." },
      { id: 'v2-21', english: "Confused", vietnamese: "Khó hiểu, lúng túng", example: "The instructions were so unclear that I felt confused." },
      { id: 'v2-22', english: "Disappointed", vietnamese: "Thất vọng", example: "He was disappointed that he didn't win the prize." },
      { id: 'v2-23', english: "ASEAN", vietnamese: "Hiệp hội các quốc gia ĐNA", example: "Vietnam became a member of ASEAN in 1995." },
      { id: 'v2-24', english: "Charter", vietnamese: "Hiến chương", example: "The ASEAN Charter is a legal agreement among the member states." },
      { id: 'v2-25', english: "Identity", vietnamese: "Bản sắc", example: "The motto is 'One Vision, One Identity, One Community'." },
      { id: 'v2-26', english: "Solidarity", vietnamese: "Đoàn kết", example: "ASEAN members work together in solidarity." },
      { id: 'v2-27', english: "Diverse", vietnamese: "Đa dạng", example: "The region has a diverse culture and religion." },
      { id: 'v2-28', english: "Integrate", vietnamese: "Hội nhập", example: "We want to integrate into the global economy." },
      { id: 'v2-29', english: "Cooperation", vietnamese: "Hợp tác", example: "ASEAN focuses on economic cooperation." },
      { id: 'v2-30', english: "Stability", vietnamese: "Sự ổn định", example: "A main goal is to maintain regional stability." }
    ],
    grammar: { topic: "Past Tenses & Cleft Sentences", questions: [], games: [] },
    speaking: {
      drills: [
        { text: "Hoi An is a World Heritage Site.", translation: "Hội An là di sản thế giới.", focus: "Vowel sounds" },
        { text: "I love the local cuisine.", translation: "Tôi yêu ẩm thực địa phương.", focus: "Intonation" },
        { text: "The architecture is stunning.", translation: "Kiến trúc thật lộng lẫy.", focus: "Word stress" }
      ],
      interview: [
        { question: "What is your favorite Vietnamese landmark?", keywords: ["landmark", "history", "beautiful", "visit"] },
        { question: "Have you ever visited a Citadel?", keywords: ["citadel", "imperial", "Hue", "history"] }
      ]
    },
    writing: { topic: "Cultural Heritage", prompt: "Write about a famous landmark.", preWriting: unit2PreWriting },
    reading: UNIT2_READING_DATA,
    listening: UNIT2_LISTENING_DATA
  },
  {
    id: "u3",
    title: "Unit 3: Global Warming and Ecological Systems",
    vocab: [
      { id: 'u3-1', english: "Desert", vietnamese: "Sa mạc", example: "The Sahara is the largest hot desert in the world." },
      { id: 'u3-2', english: "Ecosystem", vietnamese: "Hệ sinh thái", example: "Protecting the ecosystem is vital for our planet's future." },
      { id: 'u3-3', english: "Global warming", vietnamese: "Sự nóng lên toàn cầu", example: "Scientists agree that global warming is a major threat." },
      { id: 'u3-4', english: "Grassland", vietnamese: "Đồng cỏ", example: "The vast grassland provides food for many wild animals." },
      { id: 'u3-5', english: "Jungle", vietnamese: "Rừng nhiệt đới", example: "The explorers spent weeks trekking through the dense jungle." },
      { id: 'u3-6', english: "Swamp", vietnamese: "Đầm lầy", example: "Many unique species live in the coastal swamp areas." },
      { id: 'u3-7', english: "Conditions", vietnamese: "Điều kiện (sống)", example: "Harsh weather conditions can make travel dangerous." },
      { id: 'u3-8', english: "Effect", vietnamese: "Sự tác động, ảnh hưởng", example: "Pollution has a negative effect on human health." },
      { id: 'u3-9', english: "Affect", vietnamese: "Tác động, ảnh hưởng", example: "Climate change will affect agriculture worldwide." },
      { id: 'u3-10', english: "Extinct", vietnamese: "Tuyệt chủng", example: "The dodo is an example of an extinct bird." },
      { id: 'u3-11', english: "Extinction", vietnamese: "Sự tuyệt chủng", example: "Habitat loss is a primary cause of animal extinction." },
      { id: 'u3-12', english: "Extreme weather", vietnamese: "Thời tiết khắc nghiệt", example: "Extreme weather events like floods are becoming more frequent." },
      { id: 'u3-13', english: "Marine", vietnamese: "Thuộc biển", example: "Marine biology is the study of organisms in the ocean." },
      { id: 'u3-14', english: "Drought", vietnamese: "Hạn hán", example: "The long drought led to a severe water shortage." },
      { id: 'u3-15', english: "Flood", vietnamese: "Lũ lụt", example: "Heavy rain caused the river to overflow and flood the town." },
      { id: 'u3-16', english: "Heatwave", vietnamese: "Đợt nóng", example: "During the heatwave, people were advised to stay indoors." },
      { id: 'u3-17', english: "Hurricane", vietnamese: "Bão nhiệt đới", example: "The hurricane caused massive destruction along the coast." },
      { id: 'u3-18', english: "Ice caps", vietnamese: "Các chỏm băng", example: "Melting ice caps contribute to rising sea levels." },
      { id: 'u3-19', english: "Landslide", vietnamese: "Sạt lở đất", example: "A sudden landslide blocked the mountain road." },
      { id: 'u3-20', english: "Sea level", vietnamese: "Mực nước biển", example: "Rising sea levels threaten low-lying coastal cities." },
      { id: 'u3-21', english: "Wildfire", vietnamese: "Cháy rừng", example: "A wildfire destroyed thousands of acres of forest land." },
      { id: 'u3-22', english: "Food waste", vietnamese: "Thức ăn thừa", example: "Reducing food waste is a key part of sustainable living." },
      { id: 'u3-23', english: "Get rid of", vietnamese: "Loại bỏ", example: "We should get rid of single-use plastics to help the environment." },
      { id: 'u3-24', english: "Organic", vietnamese: "Hữu cơ", example: "Many people prefer buying organic vegetables." },
      { id: 'u3-25', english: "Recycle", vietnamese: "Tái chế", example: "It is important to recycle glass and paper products." },
      { id: 'u3-26', english: "Reusable", vietnamese: "Có thể tái sử dụng", example: "Always bring a reusable bag when you go shopping." },
      { id: 'u3-27', english: "Put off", vietnamese: "Trì hoãn", example: "We shouldn't put off taking action on climate change." },
      { id: 'u3-28', english: "Put on", vietnamese: "Bật (thiết bị), mặc vào", example: "Please put on the light so we can see better." }
    ],
    grammar: { topic: "Present Perfect vs Past Simple", questions: [], games: [] },
    speaking: {
      drills: [
        { text: "Global warming is a major threat.", translation: "Sự nóng lên toàn cầu là mối đe dọa chính.", focus: "Vowels" },
        { text: "We must protect the ecosystem.", translation: "Chúng ta phải bảo vệ hệ sinh thái.", focus: "Ending sounds" },
        { text: "Deforestation causes landslides.", translation: "Nạn phá rừng gây ra sạt lở đất.", focus: "S/Z ending" }
      ],
      interview: [
        { question: "How can we reduce food waste?", keywords: ["reuse", "recycle", "compost", "buy less"] },
        { question: "What are the effects of rising sea levels?", keywords: ["flood", "coastal", "environment", "global warming"] }
      ]
    },
    writing: { topic: "Environment", prompt: "Write about global warming.", preWriting: unit3PreWriting },
    reading: UNIT3_READING_DATA,
    listening: UNIT3_LISTENING_DATA
  },
  {
    id: "u4",
    title: "Unit 4: World Heritage",
    vocab: [
      { id: 'u4-1', english: "World Heritage Site", vietnamese: "Di sản thế giới", example: "Ha Long Bay was recognized as a World Heritage Site by UNESCO." },
      { id: 'u4-2', english: "Castle", vietnamese: "Lâu đài", example: "The royal family lives in a magnificent castle." },
      { id: 'u4-3', english: "Citadel", vietnamese: "Thành lũy, hoàng thành", example: "The Imperial Citadel of Thang Long is a historic site in Hanoi." },
      { id: 'u4-4', english: "Lighthouse", vietnamese: "Ngọn hải đăng", example: "The lighthouse guided ships safely to the shore." },
      { id: 'u4-5', english: "Monument", vietnamese: "Công trình kỷ niệm, di tích", example: "A monument was built to honor the heroes of the war." },
      { id: 'u4-6', english: "Pyramid", vietnamese: "Kim tự tháp", example: "The Great Pyramid of Giza is one of the Seven Wonders of the Ancient World." },
      { id: 'u4-7', english: "Statue", vietnamese: "Bức tượng", example: "A large bronze statue stands in the center of the square." },
      { id: 'u4-8', english: "Terrace", vietnamese: "Ruộng bậc thang", example: "The rice terraces in Mu Cang Chai are stunningly beautiful." },
      { id: 'u4-9', english: "Preserve", vietnamese: "Bảo tồn", example: "It is important to preserve our cultural traditions." },
      { id: 'u4-10', english: "Preservation", vietnamese: "Sự bảo tồn", example: "The preservation of wildlife is a global concern." },
      { id: 'u4-11', english: "Repair", vietnamese: "Sửa chữa, trùng tu", example: "Workers are trying to repair the damaged bridge." },
      { id: 'u4-12', english: "Restoration", vietnamese: "Sự phục dựng, trùng tu", example: "The restoration of the temple took many years to complete." },
      { id: 'u4-13', english: "Restore", vietnamese: "Phục dựng, khôi phục", example: "They hope to restore the old building to its original beauty." },
      { id: 'u4-14', english: "Ruins", vietnamese: "Tàn tích, đống đổ nát", example: "The ruins of the ancient city attract many tourists." },
      { id: 'u4-15', english: "Archaeological", vietnamese: "Thuộc khảo cổ học", example: "Archaeological excavations revealed a lost civilization." },
      { id: 'u4-16', english: "Excavation", vietnamese: "Sự khai quật", example: "The excavation site is protected by guards." },
      { id: 'u4-17', english: "Intangible", vietnamese: "Phi vật thể", example: "Music and folk tales are forms of intangible heritage." },
      { id: 'u4-18', english: "Tangible", vietnamese: "Hữu hình, vật thể", example: "Monuments and artifacts are tangible pieces of history." },
      { id: 'u4-19', english: "Masterpiece", vietnamese: "Kiệt tác", example: "The Mona Lisa is considered a masterpiece of art." },
      { id: 'u4-20', english: "Sanctuary", vietnamese: "Thánh địa", example: "My Son Sanctuary is a sacred site of the Champa Kingdom." },
      { id: 'u4-21', english: "Dynasty", vietnamese: "Triều đại", example: "The Nguyen Dynasty was the last imperial dynasty of Vietnam." },
      { id: 'u4-22', english: "Geological", vietnamese: "Thuộc địa chất", example: "The cave has unique geological features." },
      { id: 'u4-23', english: "Landscape", vietnamese: "Phong cảnh", example: "The landscape of the northern mountains is breathtaking." },
      { id: 'u4-24', english: "Custom", vietnamese: "Phong tục, tập quán", example: "Every country has its own unique customs and traditions." },
      { id: 'u4-25', english: "Resident", vietnamese: "Cư dân", example: "The local residents were very helpful to the tourists." },
      { id: 'u4-26', english: "Organise", vietnamese: "Tổ chức", example: "The school will organise a field trip to the museum." },
      { id: 'u4-27', english: "Sustainable", vietnamese: "Bền vững", example: "We need to promote sustainable tourism to protect heritage sites." },
      { id: 'u4-28', english: "Promote", vietnamese: "Quảng bá, thúc đẩy", example: "Tourism helps promote the local culture to the world." }
    ],
    grammar: { topic: "Paired Conjunctions & Compound Nouns", questions: [], games: [] },
    speaking: {
      drills: [
        { text: "We must preserve historic monuments.", translation: "Chúng ta phải bảo tồn các di tích lịch sử.", focus: "Compound Stress" },
        { text: "The lighthouse guides the ships.", translation: "Ngọn hải đăng dẫn lối những con tàu.", focus: "Vowels" },
        { text: "Neither the temple nor the castle was safe.", translation: "Cả ngôi đền lẫn lâu đài đều không an toàn.", focus: "Rhythm" }
      ],
      interview: [
        { question: "Why should we protect world heritage?", keywords: ["history", "culture", "identity", "future"] },
        { question: "What material is the statue made of?", keywords: ["marble", "bronze", "stone", "statue"] }
      ]
    },
    writing: { topic: "Culture", prompt: "Write why we should preserve heritage.", preWriting: unit4PreWriting },
    reading: UNIT4_READING_DATA,
    listening: UNIT4_LISTENING_DATA
  }
];
