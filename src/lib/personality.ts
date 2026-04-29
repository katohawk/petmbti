export const AXES = [
  {
    left: "S",
    right: "I",
    leftLabel: "Social",
    rightLabel: "Independent",
    description: "where your pet gets emotional energy"
  },
  {
    left: "A",
    right: "C",
    leftLabel: "Adventurous",
    rightLabel: "Cozy",
    description: "how your pet responds to novelty and routine"
  },
  {
    left: "P",
    right: "M",
    leftLabel: "Playful",
    rightLabel: "Mindful",
    description: "how your pet expresses energy and emotion"
  },
  {
    left: "B",
    right: "T",
    leftLabel: "Bold",
    rightLabel: "Tender",
    description: "how your pet handles pressure and stimulation"
  }
] as const;

export type AxisLetter = "S" | "I" | "A" | "C" | "P" | "M" | "B" | "T";
export type PersonalityType = `${"S" | "I"}${"A" | "C"}${"P" | "M"}${"B" | "T"}`;
export type ScoreMap = Record<AxisLetter, number>;

export type QuizOption = {
  text: string;
  detail: string;
  scores: Partial<ScoreMap>;
};

export type QuizQuestion = {
  id: string;
  text: string;
  image: string;
  options: QuizOption[];
};

export type AxisBreakdown = {
  axis: string;
  left: AxisLetter;
  right: AxisLetter;
  leftLabel: string;
  rightLabel: string;
  leftScore: number;
  rightScore: number;
  winner: AxisLetter;
  confidence: number;
};

export type ScoreResult = {
  type: PersonalityType;
  scores: ScoreMap;
  breakdown: AxisBreakdown[];
};

export type FullReport = {
  headline: string;
  opening: string;
  sections: Array<{
    title: string;
    body: string;
  }>;
  trainingPlan: string[];
  carePlan: string[];
  environmentPlan: string[];
};

export type PersonalityProfile = {
  type: PersonalityType;
  name: string;
  tagline: string;
  image: string;
  freeSummary: string;
  strengths: string[];
  careTips: string[];
  report: FullReport;
};

const initialScores = (): ScoreMap => ({
  S: 0,
  I: 0,
  A: 0,
  C: 0,
  P: 0,
  M: 0,
  B: 0,
  T: 0
});

export const QUESTIONS: QuizQuestion[] = [
  {
    id: "guest-arrives",
    text: "When a new person visits your home, what does your pet usually do first?",
    image: "/images/pet-01.svg",
    options: [
      { text: "Runs over to greet them", detail: "They want contact, attention, and a quick read of the visitor.", scores: { S: 3, B: 1, P: 1 } },
      { text: "Watches before deciding", detail: "They prefer a little distance before joining in.", scores: { I: 2, M: 2, T: 1 } },
      { text: "Moves to a safe spot", detail: "They feel best when they can control the space around them.", scores: { I: 2, C: 2, T: 2 } },
      { text: "Brings a toy or starts a game", detail: "They turn social moments into play.", scores: { S: 2, A: 1, P: 2, B: 1 } }
    ]
  },
  {
    id: "new-toy",
    text: "You bring out a toy your pet has never seen before. What happens?",
    image: "/images/pet-02.svg",
    options: [
      { text: "They jump in immediately", detail: "Unknown things are exciting, not suspicious.", scores: { A: 3, P: 2, B: 1 } },
      { text: "They circle and sniff first", detail: "Curious, but they want more information.", scores: { A: 1, M: 2, T: 1 } },
      { text: "They prefer an old favorite", detail: "Familiar texture and scent feel better.", scores: { C: 3, M: 1, T: 1 } },
      { text: "They wait for you to show them", detail: "Shared interaction matters more than the object.", scores: { S: 2, C: 1, P: 1 } }
    ]
  },
  {
    id: "walk-route",
    text: "If a walk or activity route changes, your pet is most likely to:",
    image: "/images/pet-03.svg",
    options: [
      { text: "Explore the new route eagerly", detail: "Every corner is worth checking.", scores: { A: 3, B: 2, P: 1 } },
      { text: "Accept it, but slow down", detail: "They need time to build a new mental map.", scores: { A: 1, M: 2, T: 1 } },
      { text: "Try to return to the usual path", detail: "Predictable routes help them relax.", scores: { C: 3, T: 1 } },
      { text: "Follow your mood", detail: "If you seem calm, they can adapt.", scores: { S: 1, C: 1, T: 1 } }
    ]
  },
  {
    id: "alone-time",
    text: "When you are busy and cannot play, what does your pet do?",
    image: "/images/pet-04.svg",
    options: [
      { text: "Keeps asking for attention", detail: "They use sound, movement, or eye contact to pull you back in.", scores: { S: 2, P: 3, B: 1 } },
      { text: "Finds something to do alone", detail: "They can explore a window, bed, or toy by themselves.", scores: { I: 2, A: 1, M: 1 } },
      { text: "Stays quietly nearby", detail: "They do not interrupt, but they want connection.", scores: { S: 1, C: 2, T: 2 } },
      { text: "Goes straight to rest", detail: "They are good at managing their own recovery time.", scores: { I: 2, C: 2, M: 2 } }
    ]
  },
  {
    id: "food-change",
    text: "How does your pet respond to a new food or treat?",
    image: "/images/pet-05.svg",
    options: [
      { text: "Tastes it right away", detail: "Novel flavor is part of the fun.", scores: { A: 2, B: 2, P: 1 } },
      { text: "Sniffs for a long time", detail: "They evaluate scent and texture carefully.", scores: { M: 2, T: 2 } },
      { text: "Prefers the usual food", detail: "A stable menu keeps life simple.", scores: { C: 3, T: 1 } },
      { text: "Tries it when you offer it", detail: "Trust makes the new thing easier.", scores: { S: 2, C: 1, T: 1 } }
    ]
  },
  {
    id: "other-pets",
    text: "When your pet meets another animal, what is most common?",
    image: "/images/pet-06.svg",
    options: [
      { text: "They invite interaction", detail: "They quickly move into social or play mode.", scores: { S: 3, P: 2, B: 1 } },
      { text: "They keep polite distance", detail: "They can share space without rushing contact.", scores: { I: 1, M: 2, T: 1 } },
      { text: "They only engage with familiar animals", detail: "Their trust list is stable and selective.", scores: { C: 2, I: 1, T: 2 } },
      { text: "They read the other animal first", detail: "They adjust based on the other pet's energy.", scores: { M: 2, B: 1, T: 1 } }
    ]
  },
  {
    id: "training",
    text: "What training style works best for your pet?",
    image: "/images/pet-07.svg",
    options: [
      { text: "Fast, playful mini-sessions", detail: "The lighter the rhythm, the more engaged they become.", scores: { P: 3, S: 1, A: 1 } },
      { text: "Quiet repetition", detail: "Structure helps them understand faster.", scores: { M: 2, C: 2 } },
      { text: "Clear rewards and goals", detail: "They focus when the target is obvious.", scores: { B: 2, C: 1, M: 1 } },
      { text: "Safety before challenge", detail: "They try more when they feel encouraged.", scores: { T: 3, S: 1 } }
    ]
  },
  {
    id: "noise",
    text: "A sudden loud sound happens. Your pet usually:",
    image: "/images/pet-08.svg",
    options: [
      { text: "Goes to investigate", detail: "Curiosity is stronger than worry.", scores: { A: 2, B: 3 } },
      { text: "Freezes and observes", detail: "They collect information before moving.", scores: { M: 2, T: 1 } },
      { text: "Comes to you for reassurance", detail: "Your reaction helps them decide if things are safe.", scores: { S: 2, T: 2 } },
      { text: "Returns to a bed or hiding spot", detail: "They need a stable place to buffer the stimulus.", scores: { C: 2, I: 1, T: 3 } }
    ]
  },
  {
    id: "favorite-day",
    text: "Which day would your pet probably love most?",
    image: "/images/pet-09.svg",
    options: [
      { text: "Visitors, attention, and activity", detail: "A lively room lifts their mood.", scores: { S: 3, P: 1 } },
      { text: "A new place to explore", detail: "Fresh experiences are the highlight.", scores: { A: 3, B: 1 } },
      { text: "Meals, naps, and walks on schedule", detail: "A predictable day is a good day.", scores: { C: 3, M: 1 } },
      { text: "Quiet companionship with you", detail: "Low stimulation and close presence feel best.", scores: { S: 1, M: 2, T: 1 } }
    ]
  },
  {
    id: "attention",
    text: "When your pet wants attention, how do they ask?",
    image: "/images/pet-10.svg",
    options: [
      { text: "They vocalize or paw at you", detail: "Their needs are easy to read.", scores: { S: 2, P: 1, B: 2 } },
      { text: "They bring a toy", detail: "Play is their bridge to connection.", scores: { S: 2, P: 3 } },
      { text: "They sit inside your line of sight", detail: "They use presence instead of pressure.", scores: { M: 2, T: 1 } },
      { text: "They rarely interrupt", detail: "You may need to notice their state first.", scores: { I: 3, C: 1, T: 1 } }
    ]
  },
  {
    id: "vet",
    text: "At the vet, groomer, or another unfamiliar service setting, your pet is:",
    image: "/images/pet-11.svg",
    options: [
      { text: "Nervous but cooperative with you", detail: "Your presence is their stabilizer.", scores: { S: 1, T: 3, C: 1 } },
      { text: "Busy exploring the room", detail: "Sniffing and looking around lower uncertainty.", scores: { A: 2, B: 1, M: 1 } },
      { text: "Clearly resistant", detail: "They need slower handling and better consent cues.", scores: { I: 2, T: 2 } },
      { text: "Quickly adapts to the process", detail: "Clear rules help them settle.", scores: { C: 2, B: 2, M: 1 } }
    ]
  },
  {
    id: "sleep",
    text: "Where does your pet choose to rest?",
    image: "/images/pet-12.svg",
    options: [
      { text: "Beside you or near the family", detail: "Closeness helps them sleep deeply.", scores: { S: 3, T: 1 } },
      { text: "A high or watchful spot", detail: "They like to understand the room.", scores: { I: 1, A: 1, M: 2, B: 1 } },
      { text: "A fixed bed or familiar blanket", detail: "Known scent helps them switch off.", scores: { C: 3, M: 1 } },
      { text: "A different place each day", detail: "Their comfort rules are flexible.", scores: { A: 2, P: 1, B: 1 } }
    ]
  },
  {
    id: "problem-solving",
    text: "When a toy is stuck or a door will not open, your pet tends to:",
    image: "/images/pet-13.svg",
    options: [
      { text: "Keep trying alone", detail: "They act first and wait less.", scores: { I: 1, A: 2, B: 3 } },
      { text: "Ask you for help", detail: "They know humans can be part of the solution.", scores: { S: 3, P: 1 } },
      { text: "Try a gentler method", detail: "They adjust instead of forcing it.", scores: { M: 2, T: 1 } },
      { text: "Drop it and return to a familiar activity", detail: "They do not over-spend energy on frustration.", scores: { C: 2, T: 1 } }
    ]
  },
  {
    id: "affection",
    text: "How does your pet show affection?",
    image: "/images/pet-14.svg",
    options: [
      { text: "Big, physical greetings", detail: "Their affection is easy to see.", scores: { S: 2, P: 2, B: 1 } },
      { text: "Quietly leaning or settling near you", detail: "Low-drama closeness is still closeness.", scores: { S: 1, M: 2, T: 1 } },
      { text: "Sharing the room without touching", detail: "Together does not always mean contact.", scores: { I: 3, C: 1 } },
      { text: "Small gestures that check your response", detail: "They watch for whether you welcome interaction.", scores: { T: 2, M: 1, S: 1 } }
    ]
  },
  {
    id: "routine-change",
    text: "If the daily routine changes, such as meal or walk time, your pet:",
    image: "/images/pet-15.svg",
    options: [
      { text: "Clearly reminds you of the schedule", detail: "They remember rhythm well.", scores: { C: 3, B: 1 } },
      { text: "Feels uneasy but can wait", detail: "Clear signals help them settle.", scores: { C: 2, T: 2 } },
      { text: "Looks for a new activity", detail: "Change is not automatically bad.", scores: { A: 2, P: 2 } },
      { text: "Follows your lead", detail: "Relationship cues matter more than the clock.", scores: { S: 2, M: 1 } }
    ]
  },
  {
    id: "energy",
    text: "What is your pet's daily energy pattern?",
    image: "/images/pet-16.svg",
    options: [
      { text: "Bursts of play, then fast recharge", detail: "Joy arrives directly and visibly.", scores: { P: 3, B: 1 } },
      { text: "Steady and predictable", detail: "A reliable rhythm suits them best.", scores: { C: 2, M: 2 } },
      { text: "Most excited outside or with guests", detail: "Environmental energy lights them up.", scores: { S: 2, A: 2, P: 1 } },
      { text: "Better with more quiet time", detail: "Rest and solitude rebuild their battery.", scores: { I: 3, M: 2, T: 1 } }
    ]
  }
];

const axisCopy: Record<AxisLetter, {
  title: string;
  short: string;
  description: string;
  strength: string;
  care: string;
  detail: string;
}> = {
  S: {
    title: "Social",
    short: "connection-seeking",
    description: "They feel secure through attention, response, and shared routines.",
    strength: "Builds close bonds quickly and learns well through interaction.",
    care: "Create dependable daily connection windows instead of relying on random bursts of attention.",
    detail: "Their mood is shaped by the emotional tone of the home. Eye contact, voice, and short interactive rewards often work better than commands alone."
  },
  I: {
    title: "Independent",
    short: "boundary-aware",
    description: "They recharge through personal space and self-directed rhythm.",
    strength: "Handles short separations well and can self-regulate when given space.",
    care: "Protect a quiet rest zone and offer interaction as a choice, not a demand.",
    detail: "They are not distant; they simply value control over distance. Trust deepens through steady presence and low-pressure contact."
  },
  A: {
    title: "Adventurous",
    short: "novelty-loving",
    description: "New routes, scents, objects, and puzzles naturally attract them.",
    strength: "Adapts quickly and brightens in enriched environments.",
    care: "Wrap exploration in safe limits, such as leashes, gates, short trials, and supervised novelty.",
    detail: "They need daily ways to spend curiosity. Sniffing, searching, chasing, and exploring can lower stress better than repetitive routines."
  },
  C: {
    title: "Cozy",
    short: "routine-loving",
    description: "Familiar rhythms, smells, and places help them relax.",
    strength: "Becomes reliable once habits and signals are established.",
    care: "Introduce change in small steps, overlapping old cues with new experiences.",
    detail: "They are not against novelty; they need safety first. Fixed meal, rest, and activity signals reduce uncertainty."
  },
  P: {
    title: "Playful",
    short: "expressive",
    description: "They often show emotion through movement, games, and quick feedback.",
    strength: "High enthusiasm makes new behaviors easy to teach through play.",
    care: "Use short training rounds and clear endings so excitement does not become overload.",
    detail: "Toys, chase, find-it games, and fast rewards help them focus. End sessions with a calm cue so they can downshift."
  },
  M: {
    title: "Mindful",
    short: "observant",
    description: "They often watch first, then respond with lower-intensity signals.",
    strength: "Reads subtle cues well and benefits from patient, consistent training.",
    care: "Give them time to process; avoid stacking fast stimuli or repeated pressure.",
    detail: "Their learning curve may look quiet, but it is sturdy. Calm repetition, clear gestures, and gentle rewards build confidence."
  },
  B: {
    title: "Bold",
    short: "direct",
    description: "They are more willing to investigate, try, and solve under uncertainty.",
    strength: "Recovers quickly from change and brings useful initiative.",
    care: "Give clear rules so confidence turns into cooperation rather than impulsive action.",
    detail: "They need challenges with visible boundaries. The goal is not to suppress energy, but to aim it toward predictable tasks."
  },
  T: {
    title: "Tender",
    short: "sensitive",
    description: "They deeply register sounds, smells, expressions, and environmental shifts.",
    strength: "Highly perceptive and responsive to gentle guidance.",
    care: "Avoid sudden punishment or high-pressure correction; build trust through slow shaping.",
    detail: "Their stress often comes from accumulated stimulation. A safe corner, soft voice, and advance warning make trying easier."
  }
};

const typeImageMap = new Map<PersonalityType, string>();

export const PERSONALITY_TYPES: PersonalityType[] = [];

for (const first of ["S", "I"] as const) {
  for (const second of ["A", "C"] as const) {
    for (const third of ["P", "M"] as const) {
      for (const fourth of ["B", "T"] as const) {
        PERSONALITY_TYPES.push(`${first}${second}${third}${fourth}`);
      }
    }
  }
}

PERSONALITY_TYPES.forEach((type, index) => {
  typeImageMap.set(type, `/images/pet-${String(index + 1).padStart(2, "0")}.svg`);
});

export function isPersonalityType(value: string | null | undefined): value is PersonalityType {
  return Boolean(value && /^[SI][AC][PM][BT]$/.test(value));
}

export function scoreAnswers(answerIndexes: number[]): ScoreResult {
  const scores = initialScores();

  answerIndexes.forEach((answerIndex, questionIndex) => {
    const question = QUESTIONS[questionIndex];
    const option = question?.options[answerIndex];

    if (!option) {
      return;
    }

    for (const [letter, value] of Object.entries(option.scores) as Array<[AxisLetter, number]>) {
      scores[letter] += value;
    }
  });

  const type = AXES.map((axis) => (
    scores[axis.left] >= scores[axis.right] ? axis.left : axis.right
  )).join("") as PersonalityType;

  return {
    type,
    scores,
    breakdown: buildBreakdown(scores)
  };
}

export function buildBreakdown(scores: ScoreMap): AxisBreakdown[] {
  return AXES.map((axis) => {
    const leftScore = scores[axis.left];
    const rightScore = scores[axis.right];
    const total = Math.max(leftScore + rightScore, 1);
    const winner = leftScore >= rightScore ? axis.left : axis.right;

    return {
      axis: `${axis.left}/${axis.right}`,
      left: axis.left,
      right: axis.right,
      leftLabel: axis.leftLabel,
      rightLabel: axis.rightLabel,
      leftScore,
      rightScore,
      winner,
      confidence: Math.round((Math.abs(leftScore - rightScore) / total) * 100)
    };
  });
}

export function getProfile(type: PersonalityType): PersonalityProfile {
  const letters = type.split("") as AxisLetter[];
  const traits = letters.map((letter) => axisCopy[letter]);
  const [energy, novelty, expression, pressure] = traits;
  const name = `${energy.title} ${novelty.title} ${expression.title} ${pressure.title}`;

  return {
    type,
    name,
    tagline: `${energy.short}, ${novelty.short}, ${expression.short}, ${pressure.short}`,
    image: typeImageMap.get(type) ?? "/images/pet-01.svg",
    freeSummary: `${name} pets are shaped by four stable tendencies: ${energy.description} ${novelty.description} ${expression.description} ${pressure.description}`,
    strengths: traits.map((trait) => trait.strength),
    careTips: traits.map((trait) => trait.care),
    report: buildReport(type, name, traits)
  };
}

export function getProfileByValue(value: string | null | undefined): PersonalityProfile | null {
  if (!isPersonalityType(value)) {
    return null;
  }

  return getProfile(value);
}

export function buildFullReportText(params: {
  type: PersonalityType;
  petName?: string;
  species?: string;
}): string {
  const profile = getProfile(params.type);
  const petName = formatPetName(params.petName);
  const species = params.species ? ` (${params.species})` : "";

  return [
    `${petName}${species} Pet MBTI Full Report: ${profile.type} ${profile.name}`,
    "",
    profile.report.opening,
    "",
    ...profile.report.sections.flatMap((section) => [
      `[${section.title}]`,
      section.body,
      ""
    ]),
    "[Training Plan]",
    ...profile.report.trainingPlan.map((item) => `- ${item}`),
    "",
    "[Care Plan]",
    ...profile.report.carePlan.map((item) => `- ${item}`),
    "",
    "[Environment Plan]",
    ...profile.report.environmentPlan.map((item) => `- ${item}`)
  ].join("\n");
}

export function formatPetName(value: string | null | undefined): string {
  const trimmed = value?.trim();
  return trimmed || "Your pet";
}

function buildReport(
  type: PersonalityType,
  name: string,
  traits: Array<(typeof axisCopy)[AxisLetter]>
): FullReport {
  const [energy, novelty, expression, pressure] = traits;

  return {
    headline: `${type} | ${name} Full Personality Report`,
    opening: `${name} is not a single label. It is a practical map of four tendencies: ${energy.short}, ${novelty.short}, ${expression.short}, and ${pressure.short}. Once you understand those tendencies, care shifts from correcting behavior to designing a life rhythm that fits your pet.`,
    sections: [
      {
        title: "Core Temperament",
        body: `${energy.detail} ${novelty.detail}`
      },
      {
        title: "Emotional Expression",
        body: `${expression.detail} ${pressure.detail}`
      },
      {
        title: "Relationship With You",
        body: `${energy.description} ${pressure.description} For this pet, consistent responses matter more than occasional high-intensity attention. Predictable cues around play, rest, and reward make trust easier.`
      },
      {
        title: "Likely Stress Points",
        body: `${novelty.care} ${pressure.care} If appetite, sleep, elimination, or sociability changes suddenly, check environment shifts, physical discomfort, and stimulus buildup before treating it as stubbornness.`
      }
    ],
    trainingPlan: [
      `${expression.short} pets usually do best with 3 to 7 minute sessions and a clear end cue.`,
      `${pressure.short} means training boundaries should be consistent; rewards and corrections should not feel unpredictable.`,
      `Choose 2 or 3 weekly micro-goals, such as recall, waiting, crate comfort, or calm settling, instead of teaching too many behaviors at once.`
    ],
    carePlan: [
      energy.care,
      novelty.care,
      `Track recovery after meals, rest, grooming, guests, and outings. If recovery slows, reduce stimulation before adding harder training.`
    ],
    environmentPlan: [
      `Create a rest zone, an interaction zone, and a sniffing or puzzle task so each space has a clear purpose.`,
      `Introduce new objects, routes, services, and people in small steps while preserving an exit option.`,
      `Use the same words, gestures, and reward rhythm across caregivers to reduce confusion.`
    ]
  };
}

