// Questions from Open Trivia DB (https://opentdb.com)

const questions = [
    {
        question: "What do sailors call the back of a boat?",
        answers: ["Bow", "Stern", "Starboard", "Port"],
        correct: "Stern",
    },
    {
        question: 'The American company "Campbell\'s" is most well known for making what food product?',
        answers: ["Chocolate", "Soft drinks", "Canned soups", "Sausages"],
        correct: "Canned soups",
    },
    {
        question: "Which of the following blood components forms a plug at the site of injuries?",
        answers: ["Red blood cells", "White blood cells", "Blood plasma", "Platelets"],
        correct: "Platelets",
    },
    {
        question: "What airline was the owner of the plane that crashed off the coast of Nova Scotia in 1998?",
        answers: ["Swiss Air", "Air France", "British Airways", "TWA"],
        correct: "Swiss Air",
    },
    {
        question: "When someone is inexperienced they are said to be what color?",
        answers: ["Red", "Green", "Blue", "Yellow"],
        correct: "Green",
    },
    {
        question: "Who invented the first ever chocolate bar, in 1847?",
        answers: ["Andrew Johnson", "John Cadbury", "Joseph Fry", "John Tyler"],
        correct: "Joseph Fry",
    },
    {
        question: "What do sailors call the left side of a boat?",
        answers: ["Starboard", "Bow", "Stern", "Port"],
        correct: "Port",
    },
    {
        question: "When someone is cowardly, they are said to have what color belly?",
        answers: ["Yellow", "Green", "Red", "Blue"],
        correct: "Yellow",
    },
    {
        question: 'What was the name of Squidward\'s bad painting in the SpongeBob episode "Artist Unknown"?',
        answers: ["Squidward en Repose", "Bold and Brash", "Rippy Bits", "Tilted Perspectives"],
        correct: "Bold and Brash",
    },
    {
        question: "The buried remains of which English explorer of Australia were found in London in January 2019?",
        answers: ["William Bourke", "Abel Tasman", "Matthew Flinders", "Dirk Hartog"],
        correct: "Matthew Flinders",
    },
    {
        question: "Which restaurant's mascot is a clown?",
        answers: ["Whataburger", "Burger King", "Sonic", "McDonald's"],
        correct: "McDonald's",
    },
    {
        question: "What does the F stand for in the FBI?",
        answers: ["Federal", "Foreign", "Formal", "First"],
        correct: "Federal",
    },
    {
        question: 'The file hosting service "Google Drive" was launched on what day?',
        answers: ["January 12, 2014", "April 24, 2012", "November 14, 2008", "January 20, 2010"],
        correct: "April 24, 2012",
    },
    {
        question: "Which is the capital of Spain?",
        answers: ["Paris", "Barcelona", "Madrid", "Lisboa"],
        correct: "Madrid",
    },
    {
        question: 'In "Katamari Damacy", you control a character known as:',
        answers: ["Fujio", "Ichigo", "Foomin", "The Prince"],
        correct: "The Prince",
    },
    {
        question: "What is the name of NASA's most famous space telescope?",
        answers: ["Hubble Space Telescope", "Big Eye", "Death Star", "Millennium Falcon"],
        correct: "Hubble Space Telescope",
    },
    {
        question: 'In the English language, what is the name of the "&" character?',
        answers: ["Eightslash", "Ampersand", "And Sign", "Obelus"],
        correct: "Ampersand",
    },
    {
        question: "Which of these Marvel games was released on the PlayStation 2?",
        answers: ["Silver Surfer", "Howard the Duck", "Spider-Man 2", "Wolverine: Adamantium Rage"],
        correct: "Spider-Man 2",
    },
    {
        question: "Which sign of the zodiac comes between Virgo and Scorpio?",
        answers: ["Gemini", "Taurus", "Capricorn", "Libra"],
        correct: "Libra",
    },
    {
        question: "The Canadian $1 coin is colloquially known as a what?",
        answers: ["Loonie", "Boolie", "Foolie", "Moodie"],
        correct: "Loonie",
    },
    {
        question: "What do sailors call the right side of a boat?",
        answers: ["Port", "Starboard", "Stern", "Bow"],
        correct: "Starboard",
    },
    {
        question: "In blood typing, the (+) and (-) marker after an A, B, AB, or O is called Rh factor. Which of the following is the source of its discovery?",
        answers: ["Rheumatism Patients", "Red-Haired People", "Rhesus Monkeys", "Rhizomes"],
        correct: "Rhesus Monkeys",
    },
    {
        question: "What is Tasmania?",
        answers: ["A flavor of Ben and Jerry's ice cream", "A Psychological Disorder", "The Name of a Warner Brothers Cartoon Character", "An Australian State"],
        correct: "An Australian State",
    },
    {
        question: 'If you are caught "Goldbricking", what are you doing wrong?',
        answers: ["Slacking", "Smoking", "Stealing", "Cheating"],
        correct: "Slacking",
    },
    {
        question: "What is the nickname of the US state of California?",
        answers: ["Sunshine State", "Golden State", "Bay State", "Treasure State"],
        correct: "Golden State",
    },
    {
        question: 'A criminal who has "cooked the books" has engaged in what kind of illegal behavior?',
        answers: ["Money Laundering", "Extortion", "Accounting Fraud", "Blackmail"],
        correct: "Accounting Fraud",
    },
    {
        question: "Which one of these is not a typical European sword design?",
        answers: ["Falchion", "Ulfberht", "Flamberge", "Scimitar"],
        correct: "Scimitar",
    },
    {
        question: "What are Panama hats made out of?",
        answers: ["Straw", "Silk", "Hemp", "Flax"],
        correct: "Straw",
    },
    {
        question: "Who was the 1st President of Mexico?",
        answers: ["Benito Juárez", "Guadalupe Victoria", "Miguel Hidalgo Y Costilla", "Vicente Guerrero"],
        correct: "Guadalupe Victoria",
    },
    {
        question: 'When one is "envious", they are said to be what color?',
        answers: ["Red", "Blue", "Green", "Yellow"],
        correct: "Green",
    },
    {
        question: "When was the website Reddit founded?",
        answers: ["2008", "2004", "2006", "2005"],
        correct: "2005",
    },
    {
        question: "What does a funambulist walk on?",
        answers: ["A Tight Rope", "Broken Glass", "Balls", "The Moon"],
        correct: "A Tight Rope",
    },
    {
        question: "Why is the night sky dark?",
        answers: ["Dust clouds absorb light", "The universe is finite in age and size", "Redshift doesn't let us see distant stars", "Quantum mechanics"],
        correct: "The universe is finite in age and size",
    },
    {
        question: "What organ of the body produces bile?",
        answers: ["Gallbladder", "Pancreas", "Liver", "Stomach"],
        correct: "Liver",
    },
    {
        question: "Of the following months, which has the most amount of days?",
        answers: ["April", "September", "November", "December"],
        correct: "December",
    },
    {
        question: "What was the first ever London Underground line to be built?",
        answers: ["Metropolitan Line", "Circle Line", "Bakerloo Line", "Victoria Line"],
        correct: "Metropolitan Line",
    },
    {
        question: "What is the largest organ of the human body?",
        answers: ["Heart", "Skin", "Large Intestine", "Liver"],
        correct: "Skin",
    },
    {
        question: 'The "fairy" type made its debut in which generation of the Pokemon core series games?',
        answers: ["2nd", "7th", "6th", "4th"],
        correct: "6th",
    },
    {
        question: "Which of the three astronauts of the Apollo 11 spaceflight did NOT walk on the moon?",
        answers: ["Buzz Aldrin", "Neil Armstrong", "None of them", "Michael Collins"],
        correct: "Michael Collins",
    },
    {
        question: "What kind of aircraft was developed by Igor Sikorsky in the United States in 1942?",
        answers: ["Helicopter", "Stealth Blimp", "Jet", "Space Capsule"],
        correct: "Helicopter",
    },
    {
        question: "The New York Times slogan is, \"All the News That's Fit to...\"",
        answers: ["Digest", "Print", "Look", "Read"],
        correct: "Print",
    },
    {
        question: "Trypophobia is the fear of:",
        answers: ["Swimming in deep water", "Public speaking", "Groups of holes", "Eating too much"],
        correct: "Groups of holes",
    },
    {
        question: "Which country developed the AK-47 assault rifle?",
        answers: ["Iran", "Israel", "Poland", "Soviet Union"],
        correct: "Soviet Union",
    },
    {
        question: "Which chemical element, number 11 in the Periodic table, has the symbol Na?",
        answers: ["Sodium", "Carbon", "Lead", "Nitrogen"],
        correct: "Sodium",
    },
    {
        question: "Which of these is NOT considered to be a colour that makes up the rainbow?",
        answers: ["Blue", "Pink", "Violet", "Orange"],
        correct: "Pink",
    },
    {
        question: "How would one say goodbye in Spanish?",
        answers: ["Hola", "Au Revoir", "Adiós", "Salir"],
        correct: "Adiós",
    },
    {
        question: "In which fast food chain can you order a Jamocha Shake?",
        answers: ["McDonald's", "Burger King", "Wendy's", "Arby's"],
        correct: "Arby's",
    },
    {
        question: "Which of these holidays is NOT usually celebrated in the month of December?",
        answers: ["Thanksgiving", "Christmas", "Kwanzaa", "Hanukkah"],
        correct: "Thanksgiving",
    },
    {
        question: "In which cardinal direction does the Sun rise?",
        answers: ["West", "East", "North", "South"],
        correct: "East",
    },
    {
        question: "Which type of cutlery is most suited for eating soup?",
        answers: ["Fork", "Knife", "Spoon", "Chopsticks"],
        correct: "Spoon",
    },
];

export default questions;
