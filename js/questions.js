/**
 * Jeopardy Kids - Question Database
 * 5 categories x 3 difficulty levels (1-star, 2-star, 3-star)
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
    }
];
