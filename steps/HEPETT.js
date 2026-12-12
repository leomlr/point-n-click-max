MarlenBrando.GamePaths.HEPETT = [
    {
        id: "HEPETT-corridor",
        img: "histoire2/HEPETT corridor.png",
        ambiance: "SLPPE.mp3",
        level: 2,
        clickZones: [{
            'toStep': "oeuvres",
            'type': 'square',
            'pos': {
                'left': 32.5,
                'top': 77,
                'width': 15,
                'height': 19

            }
        }, {
            'toStep': "statistiques",
            'type': 'square',
            'pos': {
                'left': 55.5,
                'top': 76.5,
                'width': 15,
                'height': 19
            }
        }, {
            'toStep': "credits",
            'type': 'square',
            'pos': {
                'left': 5.5,
                'top': 46.5,
                'width': 13,
                'height': 19
            }
        }, {
            'toStep': "sudoku",
            'type': 'square',
            'pos': {
                'left': 79,
                'top': 20,
                'width': 16,
                'height': 13
            }
        }, {
            'toStep': "SLPPE-corridor",
            'path': 'SLPPE',
            'type': 'oval',
            'spriteId': 'miroir'
        }, {
            'toStep': 'game-over',
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 2,
                'top': 90,
                'width': 23,
                'height': 8.5,
                'rotate': 180
            }
        }, {
            'toStep': "salle-de-jeux",
            'type': 'square',
            'pos': {
                'left': 39,
                'top': 20,
                'width': 16,
                'height': 13
            }
        }, {
            'toStep': "HEPETT-serveur-ascenseur-1",
            'type': 'square',
            'pos': {
                'left': 80,
                'top': 53,
                'width': 16,
                'height': 13
            }
        }]
    }, {
        id: "sudoku",
        img: "histoire2/mur-sudoku.png",
        hideBag: true,

        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 2.5,
                'top': 87.5,
                'width': 22,
                'height': 10,
                'rotate': 180
            }
        }, {
            'toStep': null,
            'resetSudoku': true,
            'type': 'oval',
            'pos': {
                'left': 30,
                'top': 86,
                'width': 22,
                'height': 7
            }
        }, {
            'toStep': null,
            'type': 'oval',
            'pos': {
                'left': 65,
                'top': 83.5,
                'width': 30,
                'height': 8
            }
        }],

        sudoku: {
            gridImage: "sudoku.png",

            left: 2,
            top: 24,
            width: 96,

            stockTop: 15,
            stockWidth: 9.5,

            redGrid: [
                [0, 0, 1, 4, 5, 3, 6, 0, 0],
                [0, 5, 0, 0, 0, 0, 0, 2, 0],
                [8, 0, 4, 2, 0, 7, 1, 0, 9],
                [5, 0, 3, 7, 0, 8, 4, 0, 1],
                [4, 0, 0, 0, 9, 0, 0, 0, 3],
                [9, 0, 7, 0, 0, 0, 2, 0, 8],
                [3, 0, 0, 9, 8, 5, 0, 0, 6],
                [0, 8, 0, 0, 0, 0, 0, 4, 0],
                [0, 0, 9, 6, 4, 2, 8, 0, 0]
            ],
            // redGrid: [
            //     [3, 0, 8, 5, 0, 4, 6, 0, 7],
            //     [0, 4, 0, 0, 8, 0, 0, 2, 0],
            //     [2, 0, 0, 0, 0, 0, 0, 0, 9],

            //     [9, 0, 0, 0, 0, 0, 0, 0, 1],
            //     [4, 0, 0, 0, 5, 0, 0, 0, 6],
            //     [0, 6, 0, 0, 0, 0, 0, 7, 0],

            //     [0, 0, 7, 0, 0, 0, 8, 0, 0],
            //     [0, 0, 0, 9, 0, 1, 0, 0, 0],
            //     [5, 0, 0, 0, 3, 0, 0, 0, 4]
            // ],

            solution: [
                [3, 9, 8, 5, 2, 4, 6, 1, 7],
                [7, 4, 1, 6, 8, 9, 3, 2, 5],
                [2, 5, 6, 7, 1, 3, 4, 8, 9],

                [9, 8, 5, 3, 7, 6, 2, 4, 1],
                [4, 7, 2, 1, 5, 8, 9, 3, 6],
                [1, 6, 3, 4, 9, 2, 5, 7, 8],

                [6, 1, 7, 2, 4, 5, 8, 9, 3],
                [8, 3, 4, 9, 6, 1, 7, 5, 2],
                [5, 2, 9, 8, 3, 7, 1, 6, 4]
            ],

            toStep: null
        }
    }, {
        id: "snakeBrandon",
        img: "histoire2/fond-snake.png",
        hideBag: true,
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "salle-de-jeux",
            'type': 'arrow',
            'pos': {
                'left': 1.5,
                'top': 92,
                'width': 20,
                'height': 8,
                'rotate': 180
            }
        }],

        snakeBrandon: {
            snakeIMG: "Brandon.png",
            gaufreIMG: "gaufre-sacree-snake.png",
            toStep: 'snake-score'
        }
    }, {
        id: "snakeMarlene",
        img: "histoire2/fond-snake.png",
        hideBag: true,
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "salle-de-jeux",
            'type': 'arrow',
            'pos': {
                'left': 1.5,
                'top': 92,
                'width': 20,
                'height': 8,
                'rotate': 180
            }
        }],

        snakeMarlene: {
            snakeIMG: "Marlène.png",
            gaufreIMG: "gaufre-sacree-snake.png",
            toStep: 'snake-score'
        }
    }, {
        id: "statistiques",
        img: "histoire1/Statistiques.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 3.5,
                'top': 89.5,
                'width': 25,
                'height': 8,
                'rotate': 180
            }
        }]
    }, {
        id: "salle-de-jeux",
        img: "histoire2/salledejeux.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "snake-choisir-joueur",
            'type': 'square',
            'pos': {
                'left': 72,
                'top': 74.5,
                'width': 18,
                'height': 5.8
            }
        }, {
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 3,
                'top': 89,
                'width': 24,
                'height': 9,
                'rotate': 180
            }
        }]
    }, {
        id: "snake-choisir-joueur",
        img: "histoire2/snake-choisir-joueur.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "snakeMarlene",
            'type': 'oval',
            'pos': {
                'left': 9.5,
                'top': 26,
                'width': 34.5,
                'height': 9
            }
        }, {
            'toStep': "snakeBrandon",
            'type': 'oval',
            'pos': {
                'left': 11,
                'top': 65,
                'width': 36,
                'height': 11
            }
        }, {
            'toStep': "salle-de-jeux",
            'type': 'arrow',
            'pos': {
                'left': 2.5,
                'top': 90,
                'width': 22,
                'height': 9,
                'rotate': 180
            }
        }]
    }, {
        id: "snake-score",
        img: "histoire2/snake-score.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "snake-choisir-joueur",
            'type': 'oval',
            'pos': {
                'left': 61.5,
                'top': 81,
                'width': 27,
                'height': 8.5
            }
        }, {
            'toStep': "salle-de-jeux",
            'type': 'arrow',
            'pos': {
                'left': 9,
                'top': 83,
                'width': 23,
                'height': 9,
                'rotate': 180
            }
        }]
    }, {
        id: "HEPETT-serveur-ascenseur-1",
        img: "histoire2/HEPETT-serveur-ascenseur-1.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "HEPETT-serveur-ascenseur-1-non",
            'type': 'oval',
            'pos': {
                'left': 61.5,
                'top': 80,
                'width': 25,
                'height': 8
            }
        }, {
            'toStep': "HEPETT-serveur-ascenseur-1-oui",
            'type': 'oval',
            'pos': {
                'left': 62,
                'top': 61.5,
                'width': 23,
                'height': 10
            }
        }]
    }, {
        id: "HEPETT-serveur-ascenseur-1-non",
        img: "histoire2/HEPETT-serveur-ascenseur-1-non.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 54.5,
                'top': 80.5,
                'width': 37,
                'height': 15,
                'rotate': 180
            }
        }]
    }, {
        id: "HEPETT-serveur-ascenseur-1-oui",
        img: "histoire2/HEPETT-serveur-ascenseur-1-oui.png",
        ambiance: "SLPPE.mp3",
        ascenseurOnInput: true,
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'oval',
            'pos': {
                'left': 10,
                'top': 79.5,
                'width': 23.5,
                'height': 10.5
            }
        }, {
            'testascenseurname': {
                'correct': {
                    'toStep': "HEPETT-serveur-ascenseur-1-victoire"
                },
                'incorrect': {
                    'toStep': "HEPETT-serveur-ascenseur-1-retente"
                }
            },
            'type': 'arrow',
            'pos': {
                'left': 61,
                'top': 78,
                'width': 34.5,
                'height': 12
            }
        }]
    }, {
        id: "HEPETT-serveur-ascenseur-1-retente",
        img: "histoire2/HEPETT-serveur-ascenseur-1-retente.png",
        ambiance: "SLPPE.mp3",
        ascenseurOnInput: true,
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'oval',
            'pos': {
                'left': 10,
                'top': 79.5,
                'width': 23.5,
                'height': 10.5
            }
        }, {
            'testascenseurname': {
                'correct': {
                    'toStep': "HEPETT-serveur-ascenseur-1-victoire"
                },
                'incorrect': {
                    'toStep': "HEPETT-serveur-ascenseur-1-retente"
                }
            },
            'type': 'arrow',
            'pos': {
                'left': 61,
                'top': 78,
                'width': 34.5,
                'height': 12
            }
        }]
    }, {
        id: "HEPETT-serveur-ascenseur-1-victoire",
        img: "histoire2/HEPETT-serveur-ascenseur-1-victoire.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 56.5,
                'top': 81.5,
                'width': 36,
                'height': 14,
                'rotate': 0
            }
        }]
    }
]