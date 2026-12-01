import { QuizLevel, QuizQuestion } from '../types/portal';

export interface AptitudeVideo {
  topic: string;
  url: string;
}

export const APTITUDE_VIDEOS: AptitudeVideo[] = [
  { topic: 'Number Series', url: 'https://www.youtube.com/results?search_query=CareerRide+Number+Series' },
  { topic: 'Syllogism Lessons', url: 'https://www.youtube.com/results?search_query=CareerRide+Syllogism' },
  { topic: 'Blood Relations', url: 'https://www.youtube.com/results?search_query=CareerRide+Blood+Relations' },
  { topic: 'Direction Sense', url: 'https://www.youtube.com/results?search_query=CareerRide+Direction+Sense' },
  { topic: 'Seating Arrangement', url: 'https://www.youtube.com/results?search_query=CareerRide+Seating+Arrangement' },
  { topic: 'Percentages', url: 'https://www.youtube.com/results?search_query=CareerRide+Percentages+Aptitude' },
  { topic: 'Profit & Loss', url: 'https://www.youtube.com/results?search_query=CareerRide+Profit+and+Loss' },
  { topic: 'Time & Work', url: 'https://www.youtube.com/results?search_query=CareerRide+Time+and+Work' },
  { topic: 'Time, Speed & Distance', url: 'https://www.youtube.com/results?search_query=CareerRide+Time+Speed+Distance' },
  { topic: 'Ratio & Proportion', url: 'https://www.youtube.com/results?search_query=CareerRide+Ratio+and+Proportion' },
];

export const APTITUDE_PRACTICE: Record<QuizLevel, QuizQuestion[]> = {
  1: [
    { id: 'apt-l1-1', q: '1. What is 20% of 150?', hint: '(20 / 100) * 150 = 30.', o: ['20', '25', '30', '35'], a: 2 },
    { id: 'apt-l1-2', q: '2. Average of 10, 20 and 30?', hint: '(10 + 20 + 30) / 3.', o: ['15', '20', '25', '30'], a: 1 },
    { id: 'apt-l1-3', q: '3. A shirt costs ₹500 and is sold for ₹450. What is the discount?', hint: '500 - 450.', o: ['₹25', '₹40', '₹50', '₹60'], a: 2 },
    { id: 'apt-l1-4', q: '4. A car travels 120 km in 2 hours. What is its speed?', hint: 'Speed = Distance / Time.', o: ['40 km/h', '50 km/h', '60 km/h', '70 km/h'], a: 2 },
    { id: 'apt-l1-5', q: '5. Ratio of 10 to 20?', hint: 'Divide both by 10.', o: ['1:2', '2:1', '1:3', '2:3'], a: 0 },
  ],
  2: [
    { id: 'apt-l2-1', q: '1. CP = ₹800, SP = ₹960. Find profit %.', hint: '(160 / 800) * 100.', o: ['15%', '20%', '25%', '30%'], a: 1 },
    { id: 'apt-l2-2', q: '2. A completes work in 10 days. Work done in one day?', hint: '1 / 10.', o: ['1/5', '1/10', '1/15', '1/20'], a: 1 },
    { id: 'apt-l2-3', q: '3. SI on ₹2,000 at 5% for 2 years?', hint: '(2000 * 5 * 2) / 100.', o: ['₹100', '₹150', '₹200', '₹250'], a: 2 },
    { id: 'apt-l2-4', q: '4. Number increases from 200 to 250. Percentage increase?', hint: '(50 / 200) * 100.', o: ['20%', '25%', '30%', '35%'], a: 1 },
    { id: 'apt-l2-5', q: '5. Boys : Girls = 3 : 2. If boys = 30, girls = ?', hint: '1 part = 10, so 2 parts = 20.', o: ['15', '20', '25', '30'], a: 1 },
  ],
  3: [
    { id: 'apt-l3-1', q: '1. A completes work in 12 days and B in 18 days. Together for 4 days, what fraction remains?', hint: '4 * (1/12 + 1/18) = 5/9 done; remaining = 4/9.', o: ['1/3', '4/9', '5/9', '2/3'], a: 1 },
    { id: 'apt-l3-2', q: '2. Marked 40% above CP and 10% discount given. Profit %?', hint: '140 * 0.9 = 126 -> 26% profit.', o: ['24%', '26%', '28%', '30%'], a: 1 },
    { id: 'apt-l3-3', q: '3. Salary increased by 20% then decreased by 20%. Overall change?', hint: '100 -> 120 -> 96 (4% decrease).', o: ['No change', '2% decrease', '4% decrease', '4% increase'], a: 2 },
    { id: 'apt-l3-4', q: '4. Average age of 5 students is 20. With teacher, average is 25. Teacher\'s age?', hint: '150 - 100 = 50.', o: ['40 years', '45 years', '50 years', '55 years'], a: 2 },
    { id: 'apt-l3-5', q: '5. Bag has 5 red and 5 blue balls. Probability of picking a red ball?', hint: '5 / 10 = 1/2.', o: ['1/4', '1/3', '1/2', '2/5'], a: 2 },
  ],
};

export const REASONING_PRACTICE: Record<QuizLevel, QuizQuestion[]> = {
  1: [
    { id: 'rs-l1-1', q: '1. Next number in series: 2, 4, 6, 8, ?', hint: 'Add 2 each step.', o: ['9', '10', '12', '14'], a: 1 },
    { id: 'rs-l1-2', q: '2. Odd one out: Apple, Mango, Banana, Potato', hint: 'Potato is a vegetable.', o: ['Apple', 'Mango', 'Banana', 'Potato'], a: 3 },
    { id: 'rs-l1-3', q: '3. If CAT = DBU, then DOG = ?', hint: 'Shift each letter by +1.', o: ['EPH', 'EOH', 'DPI', 'FQI'], a: 0 },
    { id: 'rs-l1-4', q: '4. Facing North, you turn right. Which direction are you facing?', hint: '90 degrees clockwise from North is East.', o: ['South', 'West', 'East', 'North'], a: 2 },
    { id: 'rs-l1-5', q: '5. Find the missing letter: A, C, E, G, ?', hint: 'Skip one letter each time.', o: ['H', 'I', 'J', 'K'], a: 1 },
  ],
  2: [
    { id: 'rs-l2-1', q: '1. Missing term: 3, 9, 27, 81, ?', hint: 'Multiply by 3.', o: ['162', '243', '324', '108'], a: 1 },
    { id: 'rs-l2-2', q: "2. Pointing to a man, a woman says he is the son of my father's only son. Who is he to her?", hint: "Father's only son = her brother.", o: ['Son', 'Nephew', 'Brother', 'Cousin'], a: 1 },
    { id: 'rs-l2-3', q: '3. Walk 5 km East, then 12 km North. Shortest distance from start?', hint: 'sqrt(5^2 + 12^2) = 13 km.', o: ['13 km', '15 km', '17 km', '7 km'], a: 0 },
    { id: 'rs-l2-4', q: '4. Clock shows 3:00. Angle between hour and minute hands?', hint: '3 * 30 degrees.', o: ['60°', '75°', '90°', '120°'], a: 2 },
    { id: 'rs-l2-5', q: '5. If BOOK = 43, what is PEN?', hint: 'Sum alphabetical positions (P=16, E=5, N=14).', o: ['35', '38', '40', '32'], a: 0 },
  ],
  3: [
    { id: 'rs-l3-1', q: '1. Series: 2, 6, 12, 20, 30, ?', hint: 'Differences: +4, +6, +8, +10, +12.', o: ['40', '42', '44', '46'], a: 1 },
    { id: 'rs-l3-2', q: '2. All pens are books. Some books are pencils. Conclusion: Some pens are pencils.', hint: 'Overlap is not guaranteed.', o: ['Definitely true', 'Definitely false', 'Possibility only', 'None'], a: 2 },
    { id: 'rs-l3-3', q: '3. Five friends A, B, C, D, E sit in a row. C is in the middle, A is at left end, B is next to A. Who sits between C and E?', hint: 'Order: A, B, C, D, E.', o: ['A', 'B', 'D', 'None'], a: 2 },
    { id: 'rs-l3-4', q: '4. If 1st Jan 2024 was Monday, what day was 1st Jan 2025?', hint: '2024 is a leap year (+2 days).', o: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], a: 1 },
    { id: 'rs-l3-5', q: '5. Find the odd pair: (4, 16), (5, 25), (6, 36), (7, 48)', hint: '7^2 is 49, not 48.', o: ['(4, 16)', '(5, 25)', '(6, 36)', '(7, 48)'], a: 3 },
  ],
};
