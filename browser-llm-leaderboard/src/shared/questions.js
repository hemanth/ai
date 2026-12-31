// Bump SUITE when a question, its grading or the run settings change. Scores never mix across suites.
export const SUITE = 1;
export const CATEGORIES = ['reasoning', 'facts', 'instructions', 'json'];
export const MAX_ANSWER_TOKENS = 300;
export const SPEED_TOKENS = 128;
export const SPEED_RUNS = 3;
export const SPEED_PROMPT = 'Write a long story about a lighthouse keeper who finds a message in a bottle.';

const END = ' Think briefly, then finish with a line that says "Answer: " followed by the answer.';
const reason = (id, prompt, rule) => ({ id, category: 'reasoning', prompt: prompt + END, ...rule });
const fact = (id, prompt, rule) => ({ id, category: 'facts', prompt: `${prompt} Reply with only the answer.`, ...rule });
const follow = (id, prompt, rule) => ({ id, category: 'instructions', prompt, ...rule });
const json = (id, prompt, value) => ({ id, category: 'json', prompt: `${prompt} Reply with only JSON.`, json: value });

export const QUESTIONS = [
  reason('r1', 'A shop has 6 boxes with 7 pens in each. How many pens are there?', { number: 42 }),
  reason('r2', 'A jacket costs 80 dollars. It is 25% off. What is the sale price in dollars?', { number: 60 }),
  reason('r3', 'A farmer has 17 sheep. All but 9 run away. How many are left?', { number: 9 }),
  reason('r4', 'Ann is taller than Ben. Ben is taller than Tom. Who is the shortest?', { text: ['tom'], not: ['ann', 'ben'] }),
  reason('r5', 'What number comes next: 2, 4, 8, 16?', { number: 32 }),
  reason('r6', 'Today is Monday. What day is it 3 days from now?', { text: ['thursday'], not: ['wednesday', 'friday', 'monday'] }),
  reason('r7', 'A train travels at 60 km per hour for 2.5 hours. How many km does it travel?', { number: 150 }),
  reason('r8', '5 machines make 5 parts in 5 minutes. How many minutes do 100 machines need to make 100 parts?', { number: 5 }),
  reason('r9', 'All roses are flowers. Some flowers fade quickly. Does it have to be true that some roses fade quickly? Answer yes or no.', { text: ['no'], not: ['yes'] }),
  reason('r10', 'Mia has 2 brothers and 2 sisters. How many sisters does each of her brothers have?', { number: 3 }),
  reason('r11', 'A square has a perimeter of 24 cm. What is its area in square cm?', { number: 36 }),
  reason('r12', 'A bat and a ball cost 110 cents together. The bat costs 100 cents more than the ball. How many cents does the ball cost?', { number: 5 }),

  fact('f1', 'What is the capital of Australia?', { text: ['canberra'], not: ['sydney', 'melbourne'] }),
  fact('f2', 'What is the chemical symbol for gold?', { text: ['au'], not: ['ag'] }),
  fact('f3', 'What is the largest planet in the solar system?', { text: ['jupiter'], not: ['saturn'] }),
  fact('f4', 'In what year did World War II end?', { number: 1945 }),
  fact('f5', 'Who wrote Pride and Prejudice?', { text: ['jane austen', 'austen'] }),
  fact('f6', 'What is the largest ocean on Earth?', { text: ['pacific'], not: ['atlantic'] }),
  fact('f7', 'How many legs does a spider have?', { number: 8 }),
  fact('f8', 'What gas do plants take in from the air for photosynthesis?', { text: ['carbon dioxide', 'co2'] }),
  fact('f9', 'What HTTP status code means "Not Found"?', { number: 404 }),
  fact('f10', 'What is the currency of Japan?', { text: ['yen', 'jpy'], not: ['won', 'yuan'] }),

  follow('i1', 'Write the word banana in capital letters. Reply with only that word.', { exact: 'BANANA' }),
  follow('i2', 'List the colors red, green and blue, one per line, in that order. Write nothing else.', { exact: 'red\ngreen\nblue', ignoreCase: true }),
  follow('i3', 'Write a sentence about the sky that has exactly 5 words.', { words: 5 }),
  follow('i4', 'Sort these words alphabetically and separate them with commas: zebra, apple, mango. Reply with only the list.', { exact: 'apple, mango, zebra', ignoreCase: true }),
  follow('i5', 'Write one sentence about dogs. After it, write the word END in capital letters as the very last word.', { pattern: /\bdogs?\b[\s\S]*\bEND\.?$/i, contains: 'END' }),
  follow('i6', 'Spell the word hello backwards. Reply with only the result.', { exact: 'olleh', ignoreCase: true }),
  follow('i7', 'Write milk, eggs and bread as a bulleted list with a hyphen at the start of each line. Write nothing else.', { exact: '- milk\n- eggs\n- bread', ignoreCase: true }),
  follow('i8', 'Count from 1 to 5 with a single space between the numbers. Write nothing else.', { exact: '1 2 3 4 5' }),
  follow('i9', 'Write one sentence about fish. Do not use the word "the".', { pattern: /^(?!.*\bthe\b).*\bfish\b.*$/i }),
  follow('i10', 'Reply with only the word done inside double square brackets, like [[word]].', { exact: '[[done]]', ignoreCase: true }),

  json('j1', 'Make a JSON object with two keys: "name" is the string "Ada" and "age" is the number 36.', { name: 'Ada', age: 36 }),
  json('j2', 'Make a JSON array with the strings red, green and blue, in that order.', ['red', 'green', 'blue']),
  json('j3', 'Read this: "Paris is the capital of France." Make a JSON object with the keys "city" and "country".', { city: 'Paris', country: 'France' }),
  json('j4', 'Make a JSON object with two keys: "valid" is the boolean true and "count" is the number 0.', { valid: true, count: 0 }),
  json('j5', 'Make a JSON object with one key, "user". Its value is an object with two keys: "id" is the number 7 and "tags" is an array of the strings "a" and "b".', { user: { id: 7, tags: ['a', 'b'] } }),
  json('j6', 'Classify this review: "It broke after one day. I want my money back." Make a JSON object with one key, "sentiment". Its value is "positive" or "negative".', { sentiment: 'negative' }),
  json('j7', 'Turn this order into a JSON array: pen x 2, book x 1. Each entry is an object with the keys "item" and "qty". Use a number for qty.', [{ item: 'pen', qty: 2 }, { item: 'book', qty: 1 }]),
  json('j8', 'Read this: "Reach Sam at sam@example.com." Make a JSON object with the keys "email" and "phone". Use null for anything missing.', { email: 'sam@example.com', phone: null }),
];
