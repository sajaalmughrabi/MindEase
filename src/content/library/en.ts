import type { ArticleContent, ArticleSlug } from "./types";

/**
 * English article text. `evidence` items must only state what the named source reports
 * (see sources.ts). `strategies` are general educational suggestions.
 */
export const en: Record<ArticleSlug, ArticleContent> = {
  "exam-anxiety": {
    title: "Managing Academic Stress and Exam Anxiety",
    summary: "Why exams and heavy workloads can feel so stressful, and practical ways to prepare without letting worry take over.",
    keywords: ["exams", "tests", "study", "deadlines", "assignments", "grades", "anxiety", "pressure", "nursing", "relaxation"],
    intro:
      "Exams, assignments, and clinical training are a normal part of university life, and so is feeling some pressure around them. This article looks at what academic stress is and how you can respond to it in helpful ways.",
    explanation: [
      "Academic stress is the tension you may feel when the demands of your studies seem bigger than the time, energy, or support you have. Exam anxiety is a related experience: worry, nervousness, or physical tension before or during a test. You might notice racing thoughts, trouble sleeping the night before, a fast heartbeat, or finding it hard to remember things you studied.",
      "A certain amount of nervousness is common and can even help you focus. Everyone feels anxious sometimes. It becomes more of a problem when worry is intense, lasts a long time, or makes it hard to study, sit exams, or take part in daily life.",
    ],
    evidence: [
      {
        source: "zujCoping",
        text: "A study of 271 nursing students at Al-Zaytoonah University of Jordan, using the Perceived Stress Scale, found that 84.5% of participants reported a moderate level of stress. The authors highlighted the importance of identifying sources of stress early and offering early support.",
      },
      {
        source: "zujPmr",
        text: "A study co-authored by a member of Al-Zaytoonah University's Faculty of Nursing taught progressive muscle relaxation to 48 male nursing students during maternity clinical training. Their anxiety scores were lower after the exercise program than before. The study had a single group and no comparison group, so it cannot show on its own that the exercise caused the change.",
      },
      {
        source: "whoAnxiety",
        text: "The World Health Organization notes that everyone can feel anxious sometimes, while people with anxiety disorders experience fear and worry that is intense and excessive. WHO lists learning relaxation techniques, such as slow breathing and progressive muscle relaxation, among self-care steps.",
      },
    ],
    strategies: [
      {
        title: "Break studying into smaller sessions",
        text: "List your topics, split them into small pieces, and plan realistic sessions with short breaks. A plan you can actually follow is more useful than an ideal one.",
      },
      {
        title: "Start early and review regularly",
        text: "Spreading review over several days usually feels more manageable than trying to cover everything the night before.",
      },
      {
        title: "Practise a relaxation technique",
        text: "Slow breathing or progressive muscle relaxation (gently tensing and then releasing muscle groups) are simple techniques you can try before studying or before an exam. You can try guided breathing in SOS Relief.",
      },
      {
        title: "Protect your sleep before exams",
        text: "Staying up all night can leave you more tired and less focused. Try to keep a regular bedtime during exam periods.",
      },
      {
        title: "Ask for help early",
        text: "If you are falling behind or struggling to understand material, talking to your instructor, academic advisor, or classmates early can make the situation easier to handle.",
      },
    ],
    example:
      "Omar, a second-year student, has three exams in one week. He feels his chest tighten whenever he opens his notes and keeps putting off studying. He writes down every topic, splits them across the days before each exam, and plans 40-minute sessions with short breaks. Before each session he takes a few slow breaths. He still feels nervous, but the plan helps him start, and he asks a classmate to review difficult topics together.",
    whenToSeekHelp: [
      "Consider speaking with a university counselor or a health-care professional if worry about studies feels intense most of the time, continues for weeks, causes panic, or stops you from attending classes or exams.",
      "If you ever feel unable to stay safe, contact local emergency services right away or go to the nearest emergency department.",
    ],
  },

  "sleep-and-routines": {
    title: "Sleep and Healthy Routines During University",
    summary: "How university life can affect sleep, and simple routine changes that may help you rest better.",
    keywords: ["sleep", "insomnia", "tired", "night", "routine", "bedtime", "screens", "caffeine", "work", "rest"],
    intro:
      "Late-night studying, part-time work, and busy schedules can make it hard to get enough good-quality sleep. This article explains why sleep matters during your studies and offers practical ideas for healthier routines.",
    explanation: [
      "Sleep helps your body and mind recover. When sleep is short or disturbed, you may feel tired during the day, find it harder to concentrate, or feel more irritable or stressed. Stress and sleep often affect each other: worry can make it hard to fall asleep, and poor sleep can make stress feel heavier.",
      "University students often have irregular schedules, which can shift sleep times from day to day. Small, consistent habits around bedtime can make a difference over time.",
    ],
    evidence: [
      {
        source: "zujSleep",
        text: "A study of 119 Arabic-speaking nursing students at Al-Zaytoonah University of Jordan measured sleep with the Pittsburgh Sleep Quality Index. The average score was 8.01, and the authors concluded that the students had poor sleep quality. Good and poor sleepers differed in employment, mental functioning, social functioning, and bodily pain, but not in gender, age, or grade point average. The authors described the study as preliminary.",
      },
      {
        source: "whoStress",
        text: "The World Health Organization includes getting plenty of sleep among its suggestions for managing stress. Its tips include keeping consistent sleep and wake times, a quiet, dark, and cool sleeping space, limiting screen use before bed, and avoiding large meals, caffeine, and alcohol before bedtime.",
      },
    ],
    strategies: [
      {
        title: "Keep similar sleep and wake times",
        text: "Try to go to bed and wake up at roughly the same times, including on weekends where possible.",
      },
      {
        title: "Create a calm wind-down routine",
        text: "Spend the last 30 minutes before bed doing something quiet, such as reading or light stretching, and put your phone away.",
      },
      {
        title: "Make your room sleep-friendly",
        text: "A quiet, dark, and cool room can help. If you share a room, an eye mask or earplugs may be useful.",
      },
      {
        title: "Watch caffeine and late meals",
        text: "Coffee, tea, and energy drinks late in the day can make it harder to fall asleep, as can large meals close to bedtime.",
      },
      {
        title: "Plan around work shifts",
        text: "If you work while studying, plan your study time and sleep around your shifts, and protect at least a regular block of sleep.",
      },
    ],
    example:
      "Rana studies during the day and works evening shifts three times a week. She often studies on her phone in bed after work and falls asleep after 2 a.m. She decides to stop using her phone 30 minutes before bed, keeps a fixed wake-up time, and moves heavy studying to the free afternoons. Some nights are still short, but her sleep becomes more regular.",
    whenToSeekHelp: [
      "If sleep problems continue for several weeks, leave you exhausted during the day, or come with low mood or strong worry, consider speaking with a health-care professional or your university's health or counseling services.",
    ],
  },

  "everyday-stress": {
    title: "Understanding and Managing Everyday Stress",
    summary: "What stress is, how it can show up, and everyday steps that may help you cope.",
    keywords: ["stress", "pressure", "tension", "worry", "coping", "routine", "exercise", "overwhelmed", "balance"],
    intro:
      "Stress is something everyone experiences. Learning to notice it early and respond to it with care can make daily life feel more manageable.",
    explanation: [
      "The World Health Organization describes stress as a state of worry or mental tension caused by a difficult situation. For students, this might come from studies, money, family responsibilities, relationships, or the future.",
      "Stress can show up in your thoughts (constant worrying), your body (headaches, tight muscles, tiredness), your emotions (irritability, feeling low), and your behavior (avoiding tasks, changes in eating or sleep). Noticing your personal signs is a useful first step.",
      "People cope with stress in different ways. Some ways bring short-term relief, while others help over the longer term. Noticing how you usually respond can help you choose what works for you.",
    ],
    evidence: [
      {
        source: "whoStress",
        text: "WHO's suggestions for managing stress include keeping a daily routine, getting plenty of sleep, connecting with others and sharing concerns with people you trust, eating regular, balanced meals, being physically active, and limiting time spent following news that increases stress.",
      },
      {
        source: "whoDwm",
        text: "WHO's illustrated self-help guide, Doing What Matters in Times of Stress, offers practical skills for coping with stress, including grounding, unhooking from difficult thoughts and feelings, acting on your values, being kind, and making room for difficult feelings.",
      },
      {
        source: "zujCoping",
        text: "In the study of nursing students at Al-Zaytoonah University, venting, self-distraction, and denial were identified as predictors of coping. The authors recommended early identification of stressors.",
      },
    ],
    strategies: [
      {
        title: "Name your main stressors",
        text: "Write down what is weighing on you. Separate what you can influence now from what you cannot.",
      },
      {
        title: "Keep a simple daily routine",
        text: "Regular times for meals, study, movement, and rest can give your day structure when things feel uncertain.",
      },
      {
        title: "Move your body",
        text: "A short walk or some stretching can help release tension. It doesn't need to be intense.",
      },
      {
        title: "Talk to someone you trust",
        text: "Sharing what you are going through with a friend or family member can make problems feel less heavy.",
      },
      {
        title: "Take breaks from stressful news and feeds",
        text: "If news or social media increases your stress, try setting specific times to check them.",
      },
    ],
    example:
      "Yousef is working on a group project, helping at his family's shop, and preparing for a presentation. He feels constantly on edge and snaps at his siblings. He writes down everything on his mind and notices that only two tasks are urgent this week. He talks to his family about reducing his shop hours until the presentation, and goes for a short walk each evening.",
    whenToSeekHelp: [
      "If you find it difficult to cope with stress, WHO suggests seeking help from a trusted health-care provider or another trusted person. Consider reaching out if stress continues for weeks, affects your sleep, studies, or relationships, or if you find yourself relying on alcohol or other substances to cope.",
    ],
  },

  "emotional-awareness": {
    title: "Emotional Awareness: Noticing and Naming What You Feel",
    summary: "How recognizing and naming your emotions can help you respond to them, rather than be carried away by them.",
    keywords: ["emotions", "feelings", "anger", "sadness", "frustration", "awareness", "self-awareness", "expressing feelings"],
    intro:
      "Emotions are a natural part of being human, including difficult ones like anger, sadness, and fear. Emotional awareness means noticing what you feel and giving it a name, which can make it easier to choose how to respond.",
    explanation: [
      "Emotions often show up in the body before we can put them into words: a tight jaw, a heavy chest, or a restless feeling. When you pause and name the emotion (for example, \"I'm feeling frustrated\"), you create a small space between the feeling and your reaction.",
      "Trying to push emotions away completely can make them feel stronger over time. Healthy expression doesn't mean reacting immediately. It can mean talking to someone, writing privately, or waiting until you feel calmer to respond.",
    ],
    evidence: [
      {
        source: "zujActivity",
        text: "Al-Zaytoonah University's Faculty of Nursing held an interactive student activity aimed at helping students understand their emotions, express them in healthy ways rather than suppress them, and learn strategies such as deep breathing, meditation, and time management. This is a description of an educational activity, not a research study.",
      },
      {
        source: "whoDwm",
        text: "WHO's self-help guide Doing What Matters in Times of Stress includes skills for unhooking from difficult thoughts and feelings and for making room for difficult feelings.",
      },
    ],
    strategies: [
      {
        title: "Pause and name it",
        text: "When you notice a strong reaction, pause and silently name the emotion. You can use simple words: angry, worried, sad, hurt, disappointed.",
      },
      {
        title: "Notice where you feel it",
        text: "Check in with your body. Is there tension in your shoulders, stomach, or jaw? Noticing physical signs can help you recognize emotions earlier.",
      },
      {
        title: "Write it down privately",
        text: "A few lines in a private notebook about what happened and how you felt can help you understand patterns.",
      },
      {
        title: "Make room instead of fighting",
        text: "Instead of trying to force a difficult feeling away, acknowledge it: \"This is hard right now.\" Feelings often rise and then ease.",
      },
      {
        title: "Choose your response",
        text: "Once you have named the feeling, ask yourself what would be most helpful now: a break, a conversation, or simply waiting before replying.",
      },
    ],
    example:
      "Huda feels irritated after a group member misses another deadline. She is about to send an angry message, but pauses and notices her clenched jaw. She names the feeling as frustration mixed with worry about her grade. She takes a short walk, then writes a calm message asking the group to agree on a new plan.",
    whenToSeekHelp: [
      "If difficult emotions feel overwhelming most days, if you feel persistently sad, empty, or numb, or if emotions are making it hard to function in your studies or relationships, consider speaking with a counselor or health-care professional.",
    ],
  },

  "self-care-habits": {
    title: "Self-Care and Healthy Habits",
    summary: "Everyday habits that support your well-being, and why self-care complements rather than replaces professional care.",
    keywords: ["self-care", "habits", "food", "water", "exercise", "walking", "relaxation", "mindfulness", "breathing", "well-being"],
    intro:
      "Self-care means the small, regular things you do to look after your body and mind. It is not about being perfect. It's about finding a few habits you can keep up, especially during busy periods.",
    explanation: [
      "Basic needs such as food, water, sleep, movement, and rest are often the first to be neglected during exam periods or stressful weeks. Yet they affect how much energy you have and how you feel.",
      "Self-care can support your well-being, but it does not replace professional care. If you are struggling, self-care and professional support can work together.",
    ],
    evidence: [
      {
        source: "whoStress",
        text: "WHO's suggestions for managing stress include eating a balanced diet at regular intervals, drinking enough fluids, exercising regularly (including walking), keeping a daily routine, and getting plenty of sleep.",
      },
      {
        source: "whoAnxiety",
        text: "WHO's anxiety disorders fact sheet lists self-care steps such as regular exercise (even a short walk), regular eating and sleeping habits, relaxation techniques like slow breathing and progressive muscle relaxation, and mindfulness meditation, even for a few minutes a day. WHO notes that self-care can play an important role in supporting treatment.",
      },
      {
        source: "zujPmr",
        text: "In a study with an Al-Zaytoonah University co-author, male nursing students who practised progressive muscle relaxation during clinical training had lower anxiety scores afterwards. The study had no comparison group.",
      },
    ],
    strategies: [
      {
        title: "Eat regularly and drink water",
        text: "Try not to skip meals during busy days. Keeping a water bottle and simple snacks with you can help.",
      },
      {
        title: "Add small amounts of movement",
        text: "A 10-minute walk between lectures counts. Choose activities you enjoy.",
      },
      {
        title: "Practise a short relaxation technique",
        text: "A few minutes of slow breathing, muscle relaxation, or mindfulness each day can be a gentle way to unwind.",
      },
      {
        title: "Schedule rest like any other task",
        text: "Put short breaks and something you enjoy into your weekly plan, not only study sessions.",
      },
      {
        title: "Avoid harmful ways of coping",
        text: "Alcohol, drugs, or excessive energy drinks may seem to help in the short term but can make things harder.",
      },
    ],
    example:
      "During exam week, Ahmad lives on coffee and skips lunch to keep studying. By the afternoon he has a headache and cannot focus. He starts packing a simple lunch and a water bottle, and takes a 10-minute walk between study blocks. He notices he has more energy in the afternoons.",
    whenToSeekHelp: [
      "If self-care steps don't seem to help, or you're struggling with your mood, anxiety, eating, or sleep for weeks at a time, reach out to a health-care professional or your university's counseling services. Self-care can be part of your support, alongside professional help.",
    ],
  },

  "social-support": {
    title: "Social Support and Communication",
    summary: "Why connection with others matters, and practical ways to ask for and offer support.",
    keywords: ["friends", "family", "support", "loneliness", "communication", "relationships", "talking", "connection", "isolation"],
    intro:
      "Having people you can talk to, rely on, and spend time with can make difficult periods easier to handle. This article explores how to build and use support, even if reaching out feels hard.",
    explanation: [
      "Social support can be emotional (someone who listens), practical (help with a task), or informational (advice or guidance). It can come from friends, family, classmates, teachers, or community groups.",
      "Starting university, moving to a new city, or a busy schedule can make it easy to drift away from others. Reconnecting doesn't need to be dramatic: a short message or a coffee with a classmate is a start.",
    ],
    evidence: [
      {
        source: "whoMentalHealth",
        text: "The World Health Organization lists positive social interactions and strong community ties among the factors that can protect mental health.",
      },
      {
        source: "whoStress",
        text: "WHO's suggestions for managing stress include connecting with others and sharing your concerns with people you trust.",
      },
    ],
    strategies: [
      {
        title: "Identify your people",
        text: "Think of one or two people you feel comfortable with. They don't have to solve your problems; they just need to be safe to talk to.",
      },
      {
        title: "Start small",
        text: "A simple message like \"Do you have time to talk this week?\" can open the door.",
      },
      {
        title: "Use \"I\" statements",
        text: "Describing your own experience (\"I've been feeling overwhelmed\") can make conversations feel less tense than starting with blame.",
      },
      {
        title: "Ask for something specific",
        text: "People often want to help but don't know how. Asking for something concrete, like studying together, can make it easier.",
      },
      {
        title: "Join a group or activity",
        text: "Student clubs, volunteering, or study groups can be low-pressure ways to meet people with shared interests.",
      },
    ],
    example:
      "Laila moved from another city to study and has been eating lunch alone for weeks. She feels homesick and tells herself everyone else already has friends. She sends a message to a classmate asking to compare notes before a quiz, and calls her sister every few days. A few weeks later, she joins a student volunteering club.",
    whenToSeekHelp: [
      "If loneliness continues for a long time, affects your mood or daily life, or if you are experiencing conflict, harassment, or abuse in a relationship, reach out to a counselor, a trusted staff member at your university, or a health-care professional.",
    ],
  },

  "mental-health-stigma": {
    title: "Mental Health Awareness and Stigma",
    summary: "What stigma is, how it can stop people from getting help, and how you can contribute to a more supportive environment.",
    keywords: ["stigma", "awareness", "shame", "judgment", "mental illness", "myths", "respect", "language", "discrimination"],
    intro:
      "Everyone has mental health, just as everyone has physical health. Yet negative attitudes and misconceptions about mental health problems can make people hesitate to talk openly or ask for help.",
    explanation: [
      "Stigma refers to negative beliefs, labels, or treatment directed at people because of mental health difficulties. It can come from others (public stigma) or from within, when a person starts to believe these negative ideas about themselves (self-stigma).",
      "Stigma can lead people to hide what they are going through, avoid seeking help, or feel ashamed. Respectful language, accurate information, and supportive attitudes can help reduce these barriers.",
    ],
    evidence: [
      {
        source: "whoMentalHealth",
        text: "The World Health Organization describes mental health as a state of mental well-being that enables people to cope with the stresses of life, and as a basic human right. WHO also notes that many mental health conditions can be effectively treated, while treatment gaps remain wide around the world.",
      },
      {
        source: "whoAnxiety",
        text: "WHO's anxiety disorders fact sheet lists social stigma among the barriers that can prevent people from receiving care.",
      },
    ],
    strategies: [
      {
        title: "Use respectful language",
        text: "Avoid using diagnoses as insults or jokes. Describe people as people first, not by a condition.",
      },
      {
        title: "Learn from reliable sources",
        text: "Information from trusted health organizations can help correct common myths.",
      },
      {
        title: "Listen without judging",
        text: "If someone shares a difficulty with you, listening and thanking them for trusting you can mean a lot.",
      },
      {
        title: "Respect privacy",
        text: "Don't share another person's mental health experiences without their permission.",
      },
      {
        title: "Be kind to yourself",
        text: "Struggling with your mental health is not a personal failure. Asking for help is a sign of strength.",
      },
    ],
    example:
      "Salma has been feeling low for weeks but hesitates to visit her university's counseling office because she worries about what classmates might think. A friend reminds her that seeking help is like seeing a doctor for any other health concern, and offers to walk with her to the office. Salma decides to book an appointment.",
    whenToSeekHelp: [
      "If worry about what others think is stopping you from getting help you need, remember that health-care professionals and counselors are there to support you, and that seeking help is a normal and healthy step.",
    ],
  },

  "when-to-seek-help": {
    title: "When to Seek Professional Help",
    summary: "Signs that it might be time to talk to a professional, what kinds of help exist, and what to do in an emergency.",
    keywords: ["professional help", "counselor", "counseling", "doctor", "therapy", "support", "emergency", "help-seeking", "psychologist"],
    intro:
      "Self-help strategies can be useful, but sometimes you need more support. Knowing when and where to reach out is an important part of looking after your mental health.",
    explanation: [
      "There is no need to wait until things feel unbearable. Reaching out early, when you first notice that things are getting harder, can make problems easier to manage.",
      "Professional support can come from university counseling services, general health-care providers, or mental health specialists. A professional can listen, help you understand what you are experiencing, and work with you on a plan. Only a qualified professional can provide an assessment or diagnosis.",
    ],
    evidence: [
      {
        source: "whoAnxiety",
        text: "WHO states that people with symptoms of anxiety should seek care, and that self-care can play an important role in supporting treatment.",
      },
      {
        source: "whoStress",
        text: "WHO advises that people who find it difficult to cope with stress seek help from a trusted health-care provider or another trusted person in their community.",
      },
      {
        source: "whoMentalHealth",
        text: "WHO notes that many mental health conditions can be effectively treated at relatively low cost.",
      },
      {
        source: "zujCoping",
        text: "The study of nursing students at Al-Zaytoonah University emphasized early identification of stressors and early interventions.",
      },
    ],
    strategies: [
      {
        title: "Notice warning signs",
        text: "Consider reaching out if difficult feelings last for more than a couple of weeks, make it hard to study, sleep, or eat, affect your relationships, or if you are using alcohol or other substances to cope.",
      },
      {
        title: "Start with someone accessible",
        text: "This might be your university's counseling service, a doctor, or a trusted staff member who can guide you to the right support.",
      },
      {
        title: "Prepare a few notes",
        text: "Writing down what you've noticed, how long it has been happening, and what you'd like help with can make the first conversation easier.",
      },
      {
        title: "Bring a trusted person if it helps",
        text: "Some people find it easier to attend a first appointment with a friend or family member for support.",
      },
      {
        title: "Know what to do in an emergency",
        text: "If you or someone else is in immediate danger, contact local emergency services or go to the nearest emergency department.",
      },
    ],
    example:
      "Malek has been feeling hopeless and unmotivated for over a month. He has stopped attending some lectures and is sleeping much more than usual. After reading about warning signs, he writes down what he has noticed and contacts his university's counseling service. He is nervous before the first appointment, but the counselor listens and they agree on next steps together.",
    whenToSeekHelp: [
      "If you have thoughts of harming yourself or someone else, or feel unable to stay safe, this is an emergency: contact local emergency services, go to the nearest emergency department, and reach out to someone you trust right away.",
      "For non-urgent support, the Safe Referral page offers guidance on reaching professional help.",
    ],
  },
};
