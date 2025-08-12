export interface RIASECQuestion {
  id: number;
  text: string;
  scenario?: string;
  type: 'likert' | 'choice' | 'ranking';
  options?: string[];
  category: 'R' | 'I' | 'A' | 'S' | 'E' | 'C';
  categoryName: 'Realistic' | 'Investigative' | 'Artistic' | 'Social' | 'Enterprising' | 'Conventional';
  reverseScore?: boolean; // New for reverse-coded questions
}

export const riasecQuestions: RIASECQuestion[] = [
  // --- Realistic (R) ---
  { id:  1, text: "I consider myself to be athletic.", type: "likert", category: "R", categoryName: "Realistic" },
  { id:  2, text: "I am a nature lover.", type: "likert", category: "R", categoryName: "Realistic" },
  { id:  3, text: "I am curious about the physical world (nature, space, living things).", type: "likert", category: "R", categoryName: "Realistic" },
  { id:  4, text: "I am independent.", type: "likert", category: "R", categoryName: "Realistic" },
  { id:  5, text: "I like to fix things.", type: "likert", category: "R", categoryName: "Realistic" },
  // { id:  6, text: "I like to use my hands (plant a garden, help with fixing up the house).", type: "likert", category: "R", categoryName: "Realistic" },
  // { id:  7, text: "I enjoy exercising.", type: "likert", category: "R", categoryName: "Realistic" },
  // { id:  8, text: "I like to save money.", type: "likert", category: "R", categoryName: "Realistic" },
  // { id:  9, text: "I like to work until the job gets done.", type: "likert", category: "R", categoryName: "Realistic" },
  // { id: 10, text: "I like working on my own.", type: "likert", category: "R", categoryName: "Realistic" },

  // --- Investigative (I) ---
  { id: 6, text: "I am very cautious and careful.", type: "likert", category: "I", categoryName: "Investigative" },
  { id: 7, text: "I am curious about everything.", type: "likert", category: "I", categoryName: "Investigative" },
  { id: 8, text: "I can do complex calculations.", type: "likert", category: "I", categoryName: "Investigative" },
  { id: 9, text: "I like to solve math problems.", type: "likert", category: "I", categoryName: "Investigative" },
  { id: 10, text: "I like to use computers.", type: "likert", category: "I", categoryName: "Investigative" },
  // { id: 16, text: "I like to read books all the time.", type: "likert", category: "I", categoryName: "Investigative" },
  // { id: 17, text: "I like collecting things (rocks, stamps, coins).", type: "likert", category: "I", categoryName: "Investigative" },
  // { id: 18, text: "I like crossword puzzles.", type: "likert", category: "I", categoryName: "Investigative" },
  // { id: 19, text: "I like science class or science subjects.", type: "likert", category: "I", categoryName: "Investigative" },
  // { id: 20, text: "I like to be challenged.", type: "likert", category: "I", categoryName: "Investigative" },

  // --- Artistic (A) ---
  { id: 11, text: "I am very creative.", type: "likert", category: "A", categoryName: "Artistic" },
  { id: 12, text: "I like to draw and paint.", type: "likert", category: "A", categoryName: "Artistic" },
  { id: 13, text: "I can play a musical instrument.", type: "likert", category: "A", categoryName: "Artistic" },
  { id: 14, text: "I like designing my own clothing or wearing exciting fashions.", type: "likert", category: "A", categoryName: "Artistic" },
  { id: 15, text: "I like to read fiction, plays, and poetry.", type: "likert", category: "A", categoryName: "Artistic" },
  // { id: 26, text: "I like arts and crafts.", type: "likert", category: "A", categoryName: "Artistic" },
  // { id: 27, text: "I attend lots of movies.", type: "likert", category: "A", categoryName: "Artistic" },
  // { id: 28, text: "I like to take pictures of everything (birds, people, landmarks).", type: "likert", category: "A", categoryName: "Artistic" },
  // { id: 29, text: "I enjoy learning a foreign language.", type: "likert", category: "A", categoryName: "Artistic" },
  // { id: 30, text: "I like to sing, act, and dance.", type: "likert", category: "A", categoryName: "Artistic" },

  // --- Social (S) ---
  { id: 16, text: "I am very friendly.", type: "likert", category: "S", categoryName: "Social" },
  { id: 17, text: "I like tutoring or teaching others.", type: "likert", category: "S", categoryName: "Social" },
  { id: 18, text: "I like talking in front of people.", type: "likert", category: "S", categoryName: "Social" },
  { id: 19, text: "I work well with classmates and friends.", type: "likert", category: "S", categoryName: "Social" },
  { id: 20, text: "I enjoy leading discussions.", type: "likert", category: "S", categoryName: "Social" },
  // { id: 36, text: "I like helping people with problems.", type: "likert", category: "S", categoryName: "Social" },
  // { id: 37, text: "I play team sports.", type: "likert", category: "S", categoryName: "Social" },
  // { id: 38, text: "I like going to parties.", type: "likert", category: "S", categoryName: "Social" },
  // { id: 39, text: "I like making new friends.", type: "likert", category: "S", categoryName: "Social" },
  // { id: 40, text: "I like working with social groups at my church.", type: "likert", category: "S", categoryName: "Social" },

  // --- Enterprising (E) ---
  { id: 21, text: "I like learning about money.", type: "likert", category: "E", categoryName: "Enterprising" },
  { id: 22, text: "I enjoy selling products (school candy drives, church fundraisers).", type: "likert", category: "E", categoryName: "Enterprising" },
  { id: 23, text: "I consider myself to be popular in school.", type: "likert", category: "E", categoryName: "Enterprising" },
  { id: 24, text: "I like to lead groups and discussions.", type: "likert", category: "E", categoryName: "Enterprising" },
  { id: 25, text: "I am often elected to officer positions in groups or clubs.", type: "likert", category: "E", categoryName: "Enterprising" },
  // { id: 46, text: "I like having power and leadership.", type: "likert", category: "E", categoryName: "Enterprising" },
  // { id: 47, text: "I want to own a small business.", type: "likert", category: "E", categoryName: "Enterprising" },
  // { id: 48, text: "I like to save money.", type: "likert", category: "E", categoryName: "Enterprising" },
  // { id: 49, text: "I like to work until the job gets done.", type: "likert", category: "E", categoryName: "Enterprising" },
  // { id: 50, text: "I like taking risks and engaging in new adventures.", type: "likert", category: "E", categoryName: "Enterprising" },

  // --- Conventional (C) ---
  { id: 26, text: "I am very organized and neat.", type: "likert", category: "C", categoryName: "Conventional" },
  { id: 27, text: "I like making sure that my room is neat and clean very often.", type: "likert", category: "C", categoryName: "Conventional" },
  { id: 28, text: "I enjoy collecting newspaper articles about famous events.", type: "likert", category: "C", categoryName: "Conventional" },
  { id: 29, text: "I like keeping lists.", type: "likert", category: "C", categoryName: "Conventional" },
  // { id: 30, text: "I like using the computer.", type: "likert", category: "C", categoryName: "Conventional" },
  { id: 30, text: "I am very practical and consider all costs when buying something.", type: "likert", category: "C", categoryName: "Conventional" },
  // { id: 57, text: "I would rather type a school assignment than turn it in long-hand.", type: "likert", category: "C", categoryName: "Conventional" },
  // { id: 58, text: "I like being the secretary in my clubs or groups.", type: "likert", category: "C", categoryName: "Conventional" },
  // { id: 59, text: "I double-check all mathematics assignments.", type: "likert", category: "C", categoryName: "Conventional" },
  // { id: 60, text: "I like writing letters.", type: "likert", category: "C", categoryName: "Conventional" },
];

export const riasecDescriptions = {
  R: {
    name: "Realistic",
    description: "Prefer concrete problems and working with objects, tools, and machines. Value practical, hands-on approaches.",
    traits: ["Practical", "Straightforward", "Mechanically inclined", "Stable", "Thrifty", "Genuine"]
  },
  I: {
    name: "Investigative", 
    description: "Enjoy abstract problems and theoretical concepts. Value scientific and intellectual activities.",
    traits: ["Analytical", "Curious", "Independent", "Intellectual", "Methodical", "Precise"]
  },
  A: {
    name: "Artistic",
    description: "Prefer creative expression and unstructured environments. Value aesthetic experiences and originality.",
    traits: ["Creative", "Imaginative", "Idealistic", "Intuitive", "Original", "Independent"]
  },
  S: {
    name: "Social",
    description: "Enjoy helping others and working in groups. Value interpersonal relationships and social impact.",
    traits: ["Helpful", "Understanding", "Cooperative", "Sociable", "Tactful", "Empathetic"]
  },
  E: {
    name: "Enterprising",
    description: "Like to lead others and take on responsibility. Value achievement, leadership, and influence.",
    traits: ["Ambitious", "Energetic", "Confident", "Persuasive", "Optimistic", "Sociable"]
  },
  C: {
    name: "Conventional",
    description: "Prefer structured activities and clear guidelines. Value efficiency, organization, and stability.",
    traits: ["Organized", "Reliable", "Practical", "Efficient", "Careful", "Systematic"]
  }
};