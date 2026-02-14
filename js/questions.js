/**
 * Jeopardy Kids - Question Database
 * 9 categories in pool, 5 randomly chosen per game.
 * 3 difficulty levels (1-star, 2-star, 3-star) per category.
 * Each clue: { clue, answer, decoys: [3 wrong answers] }
 * All content age-appropriate for children 7 and under.
 * Clues are written as statements (Jeopardy style).
 */

var CATEGORIES = [
    {
        name: "Animals",
        icon: "\uD83D\uDC3B",
        clues: [
            // 1-star (easy)
            [
                {
                    clue: "This animal says \"Moo\" and gives us milk.",
                    answer: "What is a cow?",
                    decoys: ["What is a horse?", "What is a pig?", "What is a sheep?"]
                },
                {
                    clue: "This pet likes to chase mice and purrs when happy.",
                    answer: "What is a cat?",
                    decoys: ["What is a dog?", "What is a hamster?", "What is a fish?"]
                },
                {
                    clue: "This animal has long ears and hops around.",
                    answer: "What is a rabbit?",
                    decoys: ["What is a frog?", "What is a mouse?", "What is a squirrel?"]
                }
            ],
            // 2-star (medium)
            [
                {
                    clue: "This is the tallest animal in the world with a very long neck.",
                    answer: "What is a giraffe?",
                    decoys: ["What is an elephant?", "What is an ostrich?", "What is a horse?"]
                },
                {
                    clue: "This black and white bear eats bamboo all day.",
                    answer: "What is a panda?",
                    decoys: ["What is a zebra?", "What is a penguin?", "What is a skunk?"]
                },
                {
                    clue: "This ocean animal has eight arms and squirts ink.",
                    answer: "What is an octopus?",
                    decoys: ["What is a jellyfish?", "What is a squid?", "What is a starfish?"]
                }
            ],
            // 3-star (harder)
            [
                {
                    clue: "This is the fastest land animal and has spots.",
                    answer: "What is a cheetah?",
                    decoys: ["What is a leopard?", "What is a lion?", "What is a horse?"]
                },
                {
                    clue: "This animal hangs upside down in trees and moves very slowly.",
                    answer: "What is a sloth?",
                    decoys: ["What is a bat?", "What is a monkey?", "What is a koala?"]
                },
                {
                    clue: "This bird cannot fly but is a great swimmer and lives where it is very cold.",
                    answer: "What is a penguin?",
                    decoys: ["What is a duck?", "What is an eagle?", "What is a seagull?"]
                }
            ]
        ]
    },
    {
        name: "Colors & Shapes",
        icon: "\uD83C\uDF08",
        clues: [
            [
                {
                    clue: "Mixing red and white paint makes this color.",
                    answer: "What is pink?",
                    decoys: ["What is orange?", "What is purple?", "What is peach?"]
                },
                {
                    clue: "A stop sign has this many sides.",
                    answer: "What is eight?",
                    decoys: ["What is six?", "What is four?", "What is five?"]
                },
                {
                    clue: "The sky on a sunny day is this color.",
                    answer: "What is blue?",
                    decoys: ["What is white?", "What is yellow?", "What is gray?"]
                }
            ],
            [
                {
                    clue: "Mixing blue and yellow paint makes this color.",
                    answer: "What is green?",
                    decoys: ["What is purple?", "What is orange?", "What is brown?"]
                },
                {
                    clue: "A triangle has this many corners.",
                    answer: "What is three?",
                    decoys: ["What is four?", "What is two?", "What is five?"]
                },
                {
                    clue: "This shape is round with no corners at all.",
                    answer: "What is a circle?",
                    decoys: ["What is an oval?", "What is a square?", "What is a sphere?"]
                }
            ],
            [
                {
                    clue: "Mixing red and blue paint makes this color.",
                    answer: "What is purple?",
                    decoys: ["What is brown?", "What is green?", "What is maroon?"]
                },
                {
                    clue: "This shape has four equal sides and four corners.",
                    answer: "What is a square?",
                    decoys: ["What is a rectangle?", "What is a diamond?", "What is a triangle?"]
                },
                {
                    clue: "A rainbow has this many colors.",
                    answer: "What is seven?",
                    decoys: ["What is six?", "What is five?", "What is eight?"]
                }
            ]
        ]
    },
    {
        name: "Yummy Food",
        icon: "\uD83C\uDF55",
        clues: [
            [
                {
                    clue: "This yellow fruit that monkeys love to eat has a peel.",
                    answer: "What is a banana?",
                    decoys: ["What is a mango?", "What is a lemon?", "What is a pineapple?"]
                },
                {
                    clue: "This food is round, has cheese on top, and comes in slices.",
                    answer: "What is pizza?",
                    decoys: ["What is a pie?", "What is a cake?", "What is a pancake?"]
                },
                {
                    clue: "This cold treat comes in a cone and melts on a hot day.",
                    answer: "What is ice cream?",
                    decoys: ["What is a popsicle?", "What is yogurt?", "What is frozen juice?"]
                }
            ],
            [
                {
                    clue: "This orange vegetable helps you see better and rabbits love it.",
                    answer: "What is a carrot?",
                    decoys: ["What is an orange?", "What is a sweet potato?", "What is a pumpkin?"]
                },
                {
                    clue: "You need bread, peanut butter, and jelly to make this lunch.",
                    answer: "What is a PB&J sandwich?",
                    decoys: ["What is a burrito?", "What is a wrap?", "What is toast?"]
                },
                {
                    clue: "This breakfast food comes from chickens and can be scrambled.",
                    answer: "What are eggs?",
                    decoys: ["What is bacon?", "What is cereal?", "What are pancakes?"]
                }
            ],
            [
                {
                    clue: "This Italian food is long, thin, and covered in sauce.",
                    answer: "What is spaghetti?",
                    decoys: ["What is lasagna?", "What is rice?", "What is bread?"]
                },
                {
                    clue: "This fruit is red on the inside, green on the outside, and very juicy in summer.",
                    answer: "What is a watermelon?",
                    decoys: ["What is a strawberry?", "What is an apple?", "What is a tomato?"]
                },
                {
                    clue: "Popcorn is made from this vegetable that grows on a cob.",
                    answer: "What is corn?",
                    decoys: ["What is wheat?", "What is rice?", "What are peas?"]
                }
            ]
        ]
    },
    {
        name: "Numbers",
        icon: "\uD83D\uDD22",
        clues: [
            [
                {
                    clue: "If you have 2 apples and get 1 more, you have this many.",
                    answer: "What is 3?",
                    decoys: ["What is 4?", "What is 2?", "What is 5?"]
                },
                {
                    clue: "This is how many fingers you have on one hand.",
                    answer: "What is 5?",
                    decoys: ["What is 4?", "What is 6?", "What is 10?"]
                },
                {
                    clue: "This number comes right after 9.",
                    answer: "What is 10?",
                    decoys: ["What is 8?", "What is 11?", "What is 19?"]
                }
            ],
            [
                {
                    clue: "A dozen cookies means you have this many.",
                    answer: "What is 12?",
                    decoys: ["What is 10?", "What is 20?", "What is 15?"]
                },
                {
                    clue: "If you have 5 toys and give away 2, you have this many left.",
                    answer: "What is 3?",
                    decoys: ["What is 7?", "What is 2?", "What is 4?"]
                },
                {
                    clue: "Two groups of 3 stars equals this many stars.",
                    answer: "What is 6?",
                    decoys: ["What is 5?", "What is 9?", "What is 8?"]
                }
            ],
            [
                {
                    clue: "If you count by twos starting from 2, the fifth number you say is this.",
                    answer: "What is 10?",
                    decoys: ["What is 8?", "What is 12?", "What is 5?"]
                },
                {
                    clue: "This number of days are in one week.",
                    answer: "What is 7?",
                    decoys: ["What is 5?", "What is 6?", "What is 10?"]
                },
                {
                    clue: "If one hand has 5 fingers, two hands have this many altogether.",
                    answer: "What is 10?",
                    decoys: ["What is 15?", "What is 8?", "What is 12?"]
                }
            ]
        ]
    },
    {
        name: "Fun Facts",
        icon: "\uD83C\uDF1F",
        clues: [
            [
                {
                    clue: "This star keeps the Earth warm and gives us light during the day.",
                    answer: "What is the Sun?",
                    decoys: ["What is the Moon?", "What is a lamp?", "What is fire?"]
                },
                {
                    clue: "You use this body part to smell flowers.",
                    answer: "What is your nose?",
                    decoys: ["What are your eyes?", "What are your ears?", "What is your mouth?"]
                },
                {
                    clue: "Water turns into this when it gets very cold.",
                    answer: "What is ice?",
                    decoys: ["What is snow?", "What is fog?", "What is rain?"]
                }
            ],
            [
                {
                    clue: "This planet is where we all live.",
                    answer: "What is Earth?",
                    decoys: ["What is Mars?", "What is the Moon?", "What is Jupiter?"]
                },
                {
                    clue: "Dinosaurs lived a very long time ago. We can learn about them from their bones called this.",
                    answer: "What are fossils?",
                    decoys: ["What are rocks?", "What are shells?", "What are crystals?"]
                },
                {
                    clue: "Clouds are made of tiny drops of this.",
                    answer: "What is water?",
                    decoys: ["What is air?", "What is snow?", "What is smoke?"]
                }
            ],
            [
                {
                    clue: "This force keeps us on the ground and stops us from floating away.",
                    answer: "What is gravity?",
                    decoys: ["What is wind?", "What is magnetism?", "What is air?"]
                },
                {
                    clue: "The Moon does not make its own light. It reflects light from this.",
                    answer: "What is the Sun?",
                    decoys: ["What are the stars?", "What is Earth?", "What is a flashlight?"]
                },
                {
                    clue: "A caterpillar turns into this beautiful insect with colorful wings.",
                    answer: "What is a butterfly?",
                    decoys: ["What is a ladybug?", "What is a dragonfly?", "What is a moth?"]
                }
            ]
        ]
    },
    {
        name: "Science",
        icon: "\uD83D\uDD2C",
        clues: [
            // 1-star (easy)
            [
                {
                    clue: "This falls from the sky when clouds get too heavy with water.",
                    answer: "What is rain?",
                    decoys: ["What is snow?", "What is wind?", "What is sunshine?"]
                },
                {
                    clue: "Plants need water, sunlight, and soil to do this.",
                    answer: "What is grow?",
                    decoys: ["What is sleep?", "What is sing?", "What is fly?"]
                },
                {
                    clue: "You can see your own face when you look into this shiny surface.",
                    answer: "What is a mirror?",
                    decoys: ["What is a window?", "What is a picture?", "What is a screen?"]
                }
            ],
            // 2-star (medium)
            [
                {
                    clue: "This part of a plant grows underground and drinks up water.",
                    answer: "What are roots?",
                    decoys: ["What are leaves?", "What are petals?", "What are seeds?"]
                },
                {
                    clue: "A baby frog that lives in water and has a tail is called this.",
                    answer: "What is a tadpole?",
                    decoys: ["What is a guppy?", "What is a minnow?", "What is a shrimp?"]
                },
                {
                    clue: "When you push a ball, it moves because of this.",
                    answer: "What is force?",
                    decoys: ["What is magic?", "What is air?", "What is light?"]
                }
            ],
            // 3-star (harder)
            [
                {
                    clue: "Earth spins around once every day, giving us daytime and this.",
                    answer: "What is nighttime?",
                    decoys: ["What is winter?", "What is a rainbow?", "What is a storm?"]
                },
                {
                    clue: "A magnet can pull things made of this metal toward it.",
                    answer: "What is iron?",
                    decoys: ["What is wood?", "What is plastic?", "What is glass?"]
                },
                {
                    clue: "The three states of water are liquid, ice, and this floaty form.",
                    answer: "What is steam?",
                    decoys: ["What is fog?", "What is smoke?", "What is dust?"]
                }
            ]
        ]
    },
    {
        name: "Math",
        icon: "\u2795",
        clues: [
            // 1-star (easy)
            [
                {
                    clue: "1 plus 1 equals this number.",
                    answer: "What is 2?",
                    decoys: ["What is 3?", "What is 1?", "What is 11?"]
                },
                {
                    clue: "This shape has three sides and three corners.",
                    answer: "What is a triangle?",
                    decoys: ["What is a square?", "What is a circle?", "What is a star?"]
                },
                {
                    clue: "If you have 4 cookies and eat 1, you have this many left.",
                    answer: "What is 3?",
                    decoys: ["What is 5?", "What is 4?", "What is 2?"]
                }
            ],
            // 2-star (medium)
            [
                {
                    clue: "3 plus 4 equals this number.",
                    answer: "What is 7?",
                    decoys: ["What is 6?", "What is 8?", "What is 34?"]
                },
                {
                    clue: "This coin is worth 5 cents.",
                    answer: "What is a nickel?",
                    decoys: ["What is a dime?", "What is a penny?", "What is a quarter?"]
                },
                {
                    clue: "If you share 6 stickers equally with a friend, you each get this many.",
                    answer: "What is 3?",
                    decoys: ["What is 2?", "What is 4?", "What is 6?"]
                }
            ],
            // 3-star (harder)
            [
                {
                    clue: "5 plus 5 plus 5 equals this number.",
                    answer: "What is 15?",
                    decoys: ["What is 10?", "What is 20?", "What is 12?"]
                },
                {
                    clue: "This is half of 10.",
                    answer: "What is 5?",
                    decoys: ["What is 4?", "What is 6?", "What is 2?"]
                },
                {
                    clue: "If a toy costs 10 cents and you pay with a quarter, your change is this many cents.",
                    answer: "What is 15?",
                    decoys: ["What is 10?", "What is 5?", "What is 20?"]
                }
            ]
        ]
    },
    {
        name: "Geography",
        icon: "\uD83C\uDF0D",
        clues: [
            // 1-star (easy)
            [
                {
                    clue: "The big blue areas on a map or globe are filled with this.",
                    answer: "What is water?",
                    decoys: ["What is sky?", "What is sand?", "What is paint?"]
                },
                {
                    clue: "A very tall piece of land with snow on top is called this.",
                    answer: "What is a mountain?",
                    decoys: ["What is a hill?", "What is a building?", "What is a cloud?"]
                },
                {
                    clue: "This sandy, hot, and dry place has very little rain and sometimes camels.",
                    answer: "What is a desert?",
                    decoys: ["What is a beach?", "What is a park?", "What is a farm?"]
                }
            ],
            // 2-star (medium)
            [
                {
                    clue: "There are this many continents on Earth.",
                    answer: "What is seven?",
                    decoys: ["What is five?", "What is six?", "What is four?"]
                },
                {
                    clue: "The biggest ocean on Earth has this peaceful-sounding name.",
                    answer: "What is the Pacific?",
                    decoys: ["What is the Atlantic?", "What is the Arctic?", "What is the Indian?"]
                },
                {
                    clue: "This frozen continent at the bottom of the Earth is home to penguins.",
                    answer: "What is Antarctica?",
                    decoys: ["What is the Arctic?", "What is Alaska?", "What is Iceland?"]
                }
            ],
            // 3-star (harder)
            [
                {
                    clue: "This very long wall in China was built to keep people safe a long time ago.",
                    answer: "What is the Great Wall?",
                    decoys: ["What is a castle?", "What is a fence?", "What is a bridge?"]
                },
                {
                    clue: "This big river in Africa has the same name as a country and is the longest in the world.",
                    answer: "What is the Nile?",
                    decoys: ["What is the Amazon?", "What is the Mississippi?", "What is the Congo?"]
                },
                {
                    clue: "This island country shaped like a boot is famous for pizza and pasta.",
                    answer: "What is Italy?",
                    decoys: ["What is France?", "What is Spain?", "What is Greece?"]
                }
            ]
        ]
    },
    {
        name: "History",
        icon: "\uD83C\uDFF0",
        clues: [
            // 1-star (easy)
            [
                {
                    clue: "These giant reptiles lived on Earth long before people but are gone now.",
                    answer: "What are dinosaurs?",
                    decoys: ["What are dragons?", "What are crocodiles?", "What are lizards?"]
                },
                {
                    clue: "People who sailed the seas long ago looking for treasure were called this.",
                    answer: "What are pirates?",
                    decoys: ["What are cowboys?", "What are knights?", "What are ninjas?"]
                },
                {
                    clue: "Kings and queens lived in big stone buildings called this.",
                    answer: "What are castles?",
                    decoys: ["What are houses?", "What are schools?", "What are towers?"]
                }
            ],
            // 2-star (medium)
            [
                {
                    clue: "The ancient Egyptians built these giant triangle-shaped buildings out of stone.",
                    answer: "What are pyramids?",
                    decoys: ["What are castles?", "What are temples?", "What are bridges?"]
                },
                {
                    clue: "A person in armor who fought for a king was called this.",
                    answer: "What is a knight?",
                    decoys: ["What is a soldier?", "What is a prince?", "What is a wizard?"]
                },
                {
                    clue: "Before cars were invented, people rode on the back of this animal to travel.",
                    answer: "What is a horse?",
                    decoys: ["What is a donkey?", "What is an elephant?", "What is a camel?"]
                }
            ],
            // 3-star (harder)
            [
                {
                    clue: "This explorer sailed across the ocean and reached America in 1492.",
                    answer: "Who is Columbus?",
                    decoys: ["Who is Magellan?", "Who is Marco Polo?", "Who is Captain Cook?"]
                },
                {
                    clue: "The first person to walk on the Moon had this famous last name.",
                    answer: "Who is Armstrong?",
                    decoys: ["Who is Aldrin?", "Who is Glenn?", "Who is Shepard?"]
                },
                {
                    clue: "This famous American president wore a tall black hat and helped free enslaved people.",
                    answer: "Who is Lincoln?",
                    decoys: ["Who is Washington?", "Who is Jefferson?", "Who is Roosevelt?"]
                }
            ]
        ]
    }
];
