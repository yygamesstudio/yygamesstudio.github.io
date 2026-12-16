/* QUIZ QUESTIONS - edit this file to change categories and questions.
   "answer" is the position of the correct option, counting from 0:
   0 = first, 1 = second, 2 = third, 3 = fourth.                     */
const QUIZ_CATEGORIES = [
  {
    id: "general",
    name: "General Knowledge",
    icon: "images/general.svg",
    description: "A little of everything about the world around you.",
    questions: [
      { question: "Which is the largest ocean on Earth?", options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"], answer: 2, explanation: "The Pacific is the largest and deepest ocean." },
      { question: "How many continents are there in the common seven-continent model?", options: ["Five", "Six", "Seven", "Eight"], answer: 2, explanation: "Africa, Antarctica, Asia, Australia/Oceania, Europe, North America and South America." },
      { question: "What is the capital city of Japan?", options: ["Tokyo", "Kyoto", "Osaka", "Hiroshima"], answer: 0, explanation: "Tokyo is the capital. Kyoto was the imperial capital for many centuries." },
      { question: "Who painted the Mona Lisa?", options: ["Michelangelo", "Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci"], answer: 3, explanation: "Leonardo da Vinci painted it in the early 1500s. It hangs in the Louvre in Paris." },
      { question: "How many players from one team are on the field in a football (soccer) match at kick-off, at most?", options: ["9", "11", "12", "15"], answer: 1, explanation: "Each side has up to 11 players, including the goalkeeper." }
    ]
  },
  {
    id: "science",
    name: "Science",
    icon: "images/science.svg",
    description: "Atoms, planets, cells and how nature works.",
    questions: [
      { question: "What is the chemical symbol for water?", options: ["CO2", "H2O", "O2", "NaCl"], answer: 1, explanation: "A water molecule has two hydrogen atoms and one oxygen atom." },
      { question: "Which planet is known as the Red Planet?", options: ["Venus", "Jupiter", "Mars", "Mercury"], answer: 2, explanation: "Iron oxide (rust) on its surface gives Mars its reddish colour." },
      { question: "Which gas do plants mainly absorb for photosynthesis?", options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], answer: 0, explanation: "Plants use carbon dioxide, water and light to make sugar, releasing oxygen." },
      { question: "Which part of a cell is often called its powerhouse?", options: ["Nucleus", "Ribosome", "Cell membrane", "Mitochondrion"], answer: 3, explanation: "Mitochondria release energy from food as a molecule called ATP." },
      { question: "At standard atmospheric pressure, pure water boils at what temperature?", options: ["90 °C", "100 °C", "110 °C", "120 °C"], answer: 1, explanation: "It boils at 100 °C (212 °F) at sea-level pressure." }
    ]
  },
  {
    id: "maths",
    name: "Maths",
    icon: "images/maths.svg",
    description: "Quick sums, shapes and number sense.",
    questions: [
      { question: "What is 15% of 200?", options: ["15", "20", "30", "35"], answer: 2, explanation: "10% of 200 is 20 and 5% is 10, so 15% is 30." },
      { question: "What is the sum of the angles in a triangle (on a flat surface)?", options: ["180°", "90°", "270°", "360°"], answer: 0, explanation: "The three angles of a flat triangle always add up to 180°." },
      { question: "What is 7 + 3 × 4?", options: ["40", "19", "14", "25"], answer: 1, explanation: "Multiply first: 3 × 4 = 12, then add 7 to get 19." },
      { question: "Which of these is a prime number?", options: ["21", "27", "33", "29"], answer: 3, explanation: "29 divides only by 1 and itself. The others are multiples of 3." },
      { question: "If 3x + 5 = 20, what is x?", options: ["3", "4", "5", "6"], answer: 2, explanation: "Subtract 5 to get 3x = 15, then divide by 3." }
    ]
  },
  {
    id: "technology",
    name: "Technology",
    icon: "images/technology.svg",
    description: "Computers, the web and digital basics.",
    questions: [
      { question: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Power Unit", "Central Program Utility", "Control Panel Unit"], answer: 0, explanation: "The CPU carries out the instructions of computer programs." },
      { question: "Which language is mainly used to give a web page its structure?", options: ["CSS", "SQL", "HTML", "Python"], answer: 2, explanation: "HTML defines structure, CSS styles it and JavaScript adds behaviour." },
      { question: "How many bits are in one byte?", options: ["4", "8", "16", "32"], answer: 1, explanation: "A byte is a group of 8 bits." },
      { question: "Which of these loses its contents when the computer is switched off?", options: ["SSD", "Hard disk", "USB flash drive", "RAM"], answer: 3, explanation: "RAM is volatile working memory. The others keep data without power." },
      { question: "What does the S in HTTPS stand for?", options: ["Simple", "Secure", "Server", "Standard"], answer: 1, explanation: "HTTPS encrypts the connection between your browser and the website." }
    ]
  },
  {
    id: "history",
    name: "History",
    icon: "images/history.svg",
    description: "Key events and people that shaped our world.",
    questions: [
      { question: "In which year did the Second World War end?", options: ["1918", "1939", "1945", "1950"], answer: 2, explanation: "The war ended in 1945, with Japan formally surrendering in September." },
      { question: "In which year did India gain independence from British rule?", options: ["1947", "1950", "1942", "1935"], answer: 0, explanation: "India became independent on 15 August 1947 and a republic in 1950." },
      { question: "Which ancient civilisation built the pyramids at Giza?", options: ["Romans", "Greeks", "Maya", "Egyptians"], answer: 3, explanation: "They were built as royal tombs about 4,500 years ago." },
      { question: "Who was the first President of the United States?", options: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"], answer: 1, explanation: "George Washington served from 1789 to 1797." },
      { question: "In which year did humans first walk on the Moon?", options: ["1961", "1965", "1969", "1972"], answer: 2, explanation: "Neil Armstrong and Buzz Aldrin walked on the Moon in July 1969 (Apollo 11)." }
    ]
  },
  {
    id: "aptitude",
    name: "Aptitude",
    icon: "images/aptitude.svg",
    description: "Logic and reasoning practice for tests and interviews.",
    questions: [
      { question: "What comes next: 2, 4, 8, 16, ...?", options: ["18", "24", "30", "32"], answer: 3, explanation: "Each number is double the one before." },
      { question: "A train travels 120 km in 2 hours. What is its average speed?", options: ["60 km/h", "40 km/h", "80 km/h", "240 km/h"], answer: 0, explanation: "Speed = distance ÷ time = 120 ÷ 2." },
      { question: "Book is to Reading as Fork is to ...?", options: ["Kitchen", "Eating", "Metal", "Cooking"], answer: 1, explanation: "A book is used for reading; a fork is used for eating." },
      { question: "5 workers build a wall in 12 days. At the same rate, how many days do 10 workers need?", options: ["24", "10", "6", "4"], answer: 2, explanation: "The job is 60 worker-days, and 60 ÷ 10 = 6." },
      { question: "Which word is the odd one out?", options: ["Apple", "Banana", "Mango", "Carrot"], answer: 3, explanation: "Carrot is a root vegetable; the others are fruits." }
    ]
  }
];
