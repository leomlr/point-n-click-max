MarlenBrando.GamePaths.HEPETT = [
    {
        id: "HEPETT",
        img: "histoire2/HEPETT.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT2",
            'type': 'arrow',
            'pos': {
                left: 2,
                top: 1,
                width: 23.5,
                height: 9,
            }
        }, {
            'toStep': "HEPETT-corridor",
            'type': 'square',
            'pos': {
                left: 3,
                top: 16,
                width: 28.5,
                height: 37,
            }
        }]
    }, {
        id: "HEPETT2",
        img: "histoire2/HEPETT2.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': "game-over",
            'type': 'arrow',
            'pos': {
                left: 2,
                top: 1,
                width: 23.5,
                height: 9,
            }
        }]
    }, {
        id: "HEPETT-victoire",
        img: "histoire2/HEPETT-victoire.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "village-1",
            'path': 'VDN2',
            'type': 'oval',
            'pos': {
                left: 11,
                top: 0.5,
                width: 15.5,
                height: 7,
            }
        }, {
            'toStep': "HEPETT-corridor",
            'type': 'square',
            'pos': {
                left: 3,
                top: 16,
                width: 28.5,
                height: 37,
            }
        }]
    }, {
        id: "HEPETT-losers",
        img: "histoire2/HEPETT-losers.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'oval',
            'pos': {
                left: 2,
                top: 0,
                width: 20.5,
                height: 7,
            }
        }, {
            'toStep': "HEPETT-corridor",
            'type': 'square',
            'pos': {
                left: 3,
                top: 16,
                width: 28.5,
                height: 37,
            }
        }]
    }, {
        id: "HEPETT-corridor",
        img: "histoire2/HEPETT-corridor-etage-0.png",
        sprite: [{
            id: 'fissure',
            left: 71,
            top: -3,
            width: 33,
            condition: currentGame => currentGame.YglorgWin
        }, {
            id: 'fissure',
            left: 51,
            top: 41,
            width: 33,
            rotation: 180,
            condition: currentGame => currentGame.YglorgWin
        }, {
            id: 'fissure',
            left: -3,
            top: 71,
            width: 24,
            rotation: 270,
            condition: currentGame => currentGame.YglorgWin
        }, {
            id: 'HEPETT1-porte-oeuvres',
            left: 2.5,
            top: 47.6,
            width: 18
        }, {
            id: 'miroir',
            left: 51,
            top: 48,
            width: 22
        }, {
            id: 'HEPETT1-porte-salle-des-machines',
            left: 24.5,
            top: 44.4,
            width: 23.5
        }, {
            id: 'HEPETT1-serveur-ascenseur',
            left: 76.5,
            top: 49.5,
            width: 22.5
        }, {
            id: 'HEPETT2-porte-credits',
            left: 4.5,
            top: 15,
            width: 17.5
        }, {
            id: 'HEPETT2-porte-HEPETT-premium',
            left: 30.5,
            top: 4.5,
            width: 41.5
        }, {
            id: 'HEPETT2-ascenseur',
            left: 76,
            top: 17.5,
            width: 23.5
        }, {
            id: 'HEPETT-écriteau',
            left: -8.5,
            top: 1.5,
            width: 100
        }, {
            id: 'HEPETT-nuage',
            left: -8,
            top: 40,
            width: 120,
            condition: currentGame => !currentGame.HEPETTAccess1 || currentGame.HEPETTCloud1Pending
        }, {
            id: 'HEPETT-nuage-etage2',
            left: -8,
            top: 10,
            width: 120,
            condition: currentGame => !currentGame.HEPETTAccess2 || currentGame.HEPETTCloud2Pending
        }, {
            id: 'assombri',
            left: 0,
            top: 0,
            width: 100,
            condition: currentGame => currentGame.YglorgWin
        }],
        ambiance: "hepett.mp3",
        level: 2,
        clickZones: [{
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWinGame2 ? "HEPETT-victoire" : currentGame.YglorgWin ? "HEPETT-losers" : "HEPETT",
            'type': 'arrow',
            'pos': {
                'left': 3,
                'top': 87,
                'width': 20,
                'height': 8.5,
                'rotate': 180
            }
        },
        // ETAGE 0 - RDC
        {
            'toStep': "statistiques",
            'type': 'square',
            'pos': {
                'left': 26.5,
                'top': 77,
                'width': 15,
                'height': 19
            }
        }, {
            'toStep': "salle-de-jeux",
            'type': 'square',
            'pos': {
                'left': 47,
                'top': 76,
                'width': 22,
                'height': 20
            }
        }, {
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.HEPETTAccess1 ? "HEPETT-tigre-ascenseur-0-gagné" : "HEPETT-tigre-ascenseur-0",
            'type': 'square',
            'pos': {
                'left': 77,
                'top': 80.5,
                'width': 21,
                'height': 16
            }
        },
        // ETAGE 1
        {
            'toStep': "oeuvres",
            'type': 'square',
            'spriteId': 'HEPETT1-porte-oeuvres',
            condition: currentGame => currentGame.HEPETTAccess1
        }, {
            'toStep': null,
            'toStepCondition': (currentGame) => {
                if (!(currentGame.jetons > 0)) {
                    return "HEPETT-lave-linge-demande-jeton";
                }
                return currentGame.laveLingeJetonInsere ? "HEPETT-lave-linge" : "HEPETT-lave-linge-insérer-jeton";
            },
            'type': 'square',
            'spriteId': "HEPETT1-porte-salle-des-machines",
            condition: currentGame => currentGame.HEPETTAccess1
        }, {
            'toStep': "HEPETT-miroir",
            'type': 'oval',
            'spriteId': 'miroir',
            condition: currentGame => currentGame.HEPETTAccess1
        }, {
            'toStep': "HEPETT-serveur-ascenseur-1-gagné",
            'type': 'square',
            'spriteId': "HEPETT1-serveur-ascenseur",
            condition: currentGame => currentGame.HEPETTAccess1 && currentGame.HEPETTAccess2
        }, {
            'toStep': "HEPETT-serveur-ascenseur-1",
            'type': 'square',
            'spriteId': "HEPETT1-serveur-ascenseur",
            condition: currentGame => currentGame.HEPETTAccess1 && !currentGame.HEPETTAccess2
        },
        // ETAGE 2
        {
            'toStep': "credits",
            'type': 'square',
            'spriteId': 'HEPETT2-porte-credits',
            condition: currentGame => currentGame.HEPETTAccess2
        }, {
            'toStep': "HEPETT-porte-HEPETT-premium",
            'type': 'square',
            'spriteId': 'HEPETT2-porte-HEPETT-premium',
            condition: currentGame => currentGame.HEPETTAccess2
        },]
    }, {
        id: "sudoku",
        img: "histoire2/mur-sudoku.png",
        ambiance: "hepett.mp3",
        hideBag: true,
        sprite: [{
            id: "sudoku-continuer",
            left: 70,
            top: 0,
            width: 25
        }],

        clickZones: [{
            'toStep': "HEPETT-premium-corridor",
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
            'toStep': "HEPETT-sudoku-marre-électroménagers",
            'type': 'oval',
            'pos': {
                'left': 65,
                'top': 83.5,
                'width': 30,
                'height': 8
            }
        }, {
            toStep: "HEPETT-premium-victoire-badge",
            toStepCondition: () => MarlenBrando.Sudoku.validateGrid()
                ? "HEPETT-premium-victoire-badge"
                : null,
            blockIfNull: true,
            setFlag: "sudokuCompleted",
            type: "arrow",
            spriteId: "sudoku-continuer"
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
            solution: [
                [2, 9, 1, 4, 5, 3, 6, 8, 7],
                [7, 5, 6, 8, 1, 9, 3, 2, 4],
                [8, 3, 4, 2, 6, 7, 1, 5, 9],
                [5, 6, 3, 7, 2, 8, 4, 9, 1],
                [4, 2, 8, 1, 9, 6, 5, 7, 3],
                [9, 1, 7, 5, 3, 4, 2, 6, 8],
                [3, 4, 2, 9, 8, 5, 7, 1, 6],
                [6, 8, 5, 3, 7, 1, 9, 4, 2],
                [1, 7, 9, 6, 4, 2, 8, 3, 5]
            ],
            errorGifs: [{
                src: "histoire2/fire.gif",
                class: "fire sudoku-fire-random",
                count: 5,
                randomInGrid: true
            }, {
                src: "histoire2/fire.gif",
                class: "fire sudoku-fire-back"
            }],
            toStep: null
        }
    }, {
        id: "snakeBrandon",
        img: "histoire2/fond-snake.png",
        hideBag: true,
        ambiance: "hepett.mp3",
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
        ambiance: "hepett.mp3",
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
        ambiance: "hepett.mp3",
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
        id: "credits",
        img: "histoire2/Crédits 2026.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 4.5,
                'top': 89,
                'width': 23.5,
                'height': 8,
                'rotate': 180
            }
        }, {
            'toStep': "credits-2",
            'type': 'oval',
            'pos': {
                'left': 34.5,
                'top': 87,
                'width': 14.5,
                'height': 7
            }
        }]
    }, {
        id: "credits-2",
        img: "histoire2/Crédits2 2026.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "credits",
            'type': 'arrow',
            'pos': {
                'left': 4.5,
                'top': 89,
                'width': 23.5,
                'height': 8,
                'rotate': 180
            }
        }, {
            'toStep': "village-1",
            'path': 'VDN2',
            'reset': true,
            'type': 'oval',
            'pos': {
                'left': 36.5,
                'top': 38,
                'width': 25.5,
                'height': 12.5
            }
        }]
    }, {
        id: "salle-de-jeux",
        img: "histoire2/salledejeux.png",
        ambiance: "hepett.mp3",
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
            'toStep': "HEPETT-jeu-en-construction",
            'type': 'square',
            'pos': {
                'left': 7,
                'top': 70,
                'width': 11,
                'aspect-ratio': 1.7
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
        id: "HEPETT-jeu-en-construction",
        img: "histoire2/HEPETT-jeu-en-construction.png",
        ambiance: "hepett.mp3",
        sprite: {
            id: 'bouton-cool',
            'left': 27,
            'top': 10,
            'width': 36
        },
        clickZones: [{
            'toStep': 'salle-de-jeux',
            'type': 'oval',
            'pos': {
                'left': 33,
                'top': 10.5,
                'width': 25,
                'height': 11
            }
        }]
    }, {
        id: "snake-choisir-joueur",
        img: "histoire2/snake-choisir-joueur.png",
        ambiance: "hepett.mp3",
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
        ambiance: "hepett.mp3",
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
        id: "HEPETT-tigre-ascenseur-0-gagné",
        img: "histoire2/HEPETT-tigre-ascenseur-0-gagné.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'oval',
            'pos': {
                'left': 66,
                'top': 77.5,
                'width': 21,
                'height': 9
            }
        }]
    }, {
        id: "HEPETT-tigre-ascenseur-0",
        img: "histoire2/HEPETT-tigre-ascenseur-0.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-tigre-ascenseur-0-question",
            'type': 'oval',
            'pos': {
                'left': 69,
                'top': 32,
                'width': 25,
                'height': 8
            }
        }]
    }, {
        id: "HEPETT-tigre-ascenseur-0-question",
        img: "histoire2/HEPETT-tigre-ascenseur-0-question.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-tigre-ascenseur-0-enigme",
            'type': 'oval',
            'pos': {
                'left': 68.5,
                'top': 18,
                'width': 23,
                'height': 10
            }
        }, {
            'toStep': "HEPETT-corridor",
            'type': 'oval',
            'pos': {
                'left': 68,
                'top': 39,
                'width': 25,
                'height': 9
            }
        }]
    }, {
        id: "HEPETT-tigre-ascenseur-0-enigme",
        img: "histoire2/HEPETT-tigre-ascenseur-0-enigme.png",
        ambiance: "hepett.mp3",
        onInput: {
            placeholder: "Écris le nom du tableau ici ...",
            wrapPlaceholder: true,
            fontSize: 18,
            color: "#000000",
            backgroundColor: "#FFFFFF",
            textAlign: "center",
            pos: {
                left: 64,
                top: 37,
                width: 29,
                'aspect-ratio': 1.8
            }
        },
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'oval',
            'pos': {
                'left': 67,
                'top': 75.5,
                'width': 23.5,
                'height': 10.5
            }
        }, {
            'testInput': {
                answer: "Émanslipation",
                correct: {
                    toStep: "HEPETT-tigre-ascenseur-0-victoire"
                },
                incorrect: {
                    toStep: "HEPETT-tigre-ascenseur-0-echec"
                }
            },
            'type': 'arrow',
            'pos': {
                'left': 65,
                'top': 50.5,
                'width': 29.5,
                'height': 12
            }
        }]
    }, {
        id: "HEPETT-tigre-ascenseur-0-echec",
        img: "histoire2/HEPETT-tigre-ascenseur-0-echec.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 63.5,
                'top': 83.5,
                'width': 29.5,
                'height': 10.5,
                'rotate': 180
            }
        }]
    }, {
        id: "HEPETT-tigre-ascenseur-0-victoire",
        img: "histoire2/HEPETT-tigre-ascenseur-0-victoire.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 66.5,
                'top': 72.5,
                'width': 29.5,
                'height': 10.5
            }
        }]
    }, {
        id: "HEPETT-lave-linge-demande-jeton",
        img: "histoire2/HEPETT-lave-linge-demande-jeton.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 6.5,
                'top': 84,
                'width': 30,
                'height': 10,
                'rotate': 180
            }
        }]
    }, {
        id: "HEPETT-lave-linge-insérer-jeton",
        img: "histoire2/HEPETT-lave-linge-insérer-jeton.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 6.5,
                'top': 84,
                'width': 30,
                'height': 10,
                'rotate': 180
            }
        }, {
            'toStep': "HEPETT-lave-linge",
            'setFlag': "laveLingeJetonInsere",
            'type': 'oval',
            'pos': {
                'left': 32,
                'top': 37.5,
                'width': 33.5,
                'height': 10.5
            }
        }]
    }, {
        id: "HEPETT-lave-linge",
        img: "histoire2/HEPETT-lave-linge.png",
        ambiance: "hepett.mp3",
        draggableObjects: {
            resetOnEnter: false,
            clearOnExit: false,
            groups: [{
                type: "pressoir",
                count: 1,
                left: [0, 75],
                top: [60, 85],
                width: 30,
                rotation: false
            }, {
                type: "grille-pain",
                count: 1,
                left: [0, 75],
                top: [60, 85],
                width: 30,
                rotation: false
            }, {
                type: "cafetiere",
                count: 1,
                left: [0, 75],
                top: [60, 85],
                width: 30,
                rotation: false
            }, {
                type: "raclette",
                count: 1,
                left: [0, 75],
                top: [60, 85],
                width: 30,
                rotation: false
            }, {
                type: "yaourtiere",
                count: 1,
                left: [0, 75],
                top: [60, 85],
                width: 30,
                rotation: false
            }, {
                type: "autocuiseur",
                count: 1,
                left: [0, 75],
                top: [60, 85],
                width: 30,
                rotation: false
            }, {
                type: "four",
                count: 1,
                left: [0, 75],
                top: [60, 85],
                width: 30,
                rotation: false
            }, {
                type: "lave-linge",
                count: 1,
                left: [0, 75],
                top: [60, 85],
                width: 30,
                rotation: false
            }, {
                type: "frigo",
                count: 1,
                left: [0, 75],
                top: [60, 85],
                width: 30,
                rotation: false
            }]
        },
        receptacles: [{
            id: 'lave-linge',
            pos: {
                left: 51,
                top: 27,
                width: 32,
                height: 17
            }
        }],
        clickZones: [{
            'toStep': null,
            'blockIfNull': true,
            'toStepCondition': (currentGame) =>
                currentGame.laveLingeVide
                    ? null
                    : 'HEPETT-lave-linge-choisir-programme',
            'type': 'oval',
            'pos': {
                'left': 3,
                'top': 18,
                'width': 21,
                'height': 7
            }
        }, {
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 0.5,
                'top': 33,
                'width': 24,
                'height': 7,
                'rotate': 180
            }
        }]
    }, {
        id: "HEPETT-lave-linge-choisir-programme",
        img: "histoire2/HEPETT-lave-linge-choisir-programme.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-lave-linge-en-marche",
            'timer': 60,
            'type': 'oval',
            'pos': {
                'left': 31.5,
                'top': 35.5,
                'width': 37,
                'height': 13
            }
        }, {
            'toStep': "HEPETT-lave-linge-en-marche",
            'timer': 3599,
            'type': 'oval',
            'pos': {
                'left': 33.5,
                'top': 66.5,
                'width': 35,
                'height': 16
            }
        }]
    }, {
        id: "HEPETT-lave-linge-en-marche",
        img: "histoire2/HEPETT-lave-linge-en-marche.png",
        ambiance: "hepett.mp3",
        sprite: [{
            id: "bouton-fin-lavage",
            left: 78,
            top: 5,
            width: 15,
            condition: (game) =>
                game.laveLingeStartTime &&
                Date.now() - game.laveLingeStartTime >= 30000
        }],
        rotatingSprites: [
            {
                id: "lavelingeContent",
                left: 34,
                top: 38,
                width: 30,
                height: 30,
                speed: 180
            }
        ],

        clickZones: [{
            'accelerateRotation': 90,
            'type': "oval",
            'pos': {
                left: 5.5,
                top: 83.5,
                width: 22,
                height: 10
            }
        }, {
            slowRotation: 90,
            type: "oval",
            pos: {
                left: 37.5,
                top: 85,
                width: 24,
                height: 8
            }
        }, {
            toStep: "HEPETT-lave-linge-trop-rapide",
            type: "square",
            spriteId: "bouton-fin-lavage"
        }]
    }, {
        id: "HEPETT-lave-linge-trop-rapide",
        img: "histoire2/HEPETT-lave-linge-trop-rapide.png",
        ambiance: "hepett.mp3",
        sprite: [{
            id: "lavelingeContent",
            left: 49,
            top: 79,
            containerWidth: 30,
            containerHeight: 22,
            rotation: 0,
            receptacleRendering: true
        }],
        clickZones: [{
            'toStep': "oubliettes",
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 69.5,
                'top': 29,
                'width': 29,
                'height': 10
            }
        }]
    }, {
        id: "HEPETT-lave-linge-fin-programme",
        img: "histoire2/HEPETT-lave-linge-fin-programme.png",
        ambiance: "hepett.mp3",
        sprite: [{
            id: "lavelingeContent",
            left: 49,
            top: 79,
            containerWidth: 30,
            containerHeight: 22,
            rotation: 0,
            receptacleRendering: true
        }],
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 3.5,
                'top': 88,
                'width': 30,
                'height': 10,
                'rotate': 180
            }
        }, {
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.jetons > 0 ? "HEPETT-lave-linge-insérer-jeton" : "HEPETT-lave-linge-demande-jeton",
            'type': 'oval',
            'pos': {
                'left': 74.5,
                'top': 7,
                'width': 22,
                'height': 10
            }
        }]
    }, {
        id: "HEPETT-lave-linge-fin-programme-une-heure",
        img: "histoire2/HEPETT-lave-linge-fin-programme-une-heure.png",
        ambiance: "hepett.mp3",
        sprite: [{
            id: "lavelingeContent",
            left: 49,
            top: 79,
            containerWidth: 30,
            containerHeight: 22,
            rotation: 0,
            receptacleRendering: true
        }],
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 3.5,
                'top': 88,
                'width': 30,
                'height': 10,
                'rotate': 180
            }
        }, {
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.jetons > 0 ? "HEPETT-lave-linge-insérer-jeton" : "HEPETT-lave-linge-demande-jeton",
            'type': 'oval',
            'pos': {
                'left': 74.5,
                'top': 7,
                'width': 22,
                'height': 10
            }
        }]
    }, {
        id: "HEPETT-serveur-ascenseur-1-gagné",
        img: "histoire2/HEPETT-serveur-ascenseur-1-gagné.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'oval',
            'pos': {
                'left': 62,
                'top': 61.5,
                'width': 23,
                'height': 10
            }
        }]
    }, {
        id: "HEPETT-serveur-ascenseur-1",
        img: "histoire2/HEPETT-serveur-ascenseur-1.png",
        ambiance: "hepett.mp3",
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
        ambiance: "hepett.mp3",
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
        ambiance: "hepett.mp3",
        onInput: {
            placeholder: "Écris le nom ici ...",
            fontSize: 18,
            wrapPlaceholder: true,
            color: "#000000",
            backgroundColor: "#FFFFFF",
            textAlign: "center",
            pos: {
                left: 60,
                top: 63,
                width: 29,
                'aspect-ratio': 1.8
            }
        },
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
            'testInput': {
                answer: "Isildur Caillera",
                correct: {
                    toStep: "HEPETT-serveur-ascenseur-1-victoire"
                },
                incorrect: {
                    toStep: "HEPETT-serveur-ascenseur-1-retente"
                }
            },
            'type': 'arrow',
            'pos': {
                'left': 61,
                'top': 77.5,
                'width': 33,
                'height': 13
            }
        }]
    }, {
        id: "HEPETT-serveur-ascenseur-1-retente",
        img: "histoire2/HEPETT-serveur-ascenseur-1-retente.png",
        ambiance: "hepett.mp3",
        onInput: {
            placeholder: "Écris le nom ici ...",
            wrapPlaceholder: true,
            fontSize: 18,
            color: "#000000",
            backgroundColor: "#FFFFFF",
            textAlign: "center",
            pos: {
                left: 60,
                top: 63,
                width: 29,
                'aspect-ratio': 1.8
            }
        },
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
            'testInput': {
                answer: "Isildur Caillera",
                correct: {
                    toStep: "HEPETT-serveur-ascenseur-1-victoire"
                },
                incorrect: {
                    toStep: "HEPETT-serveur-ascenseur-1-retente"
                }
            },
            'type': 'arrow',
            'pos': {
                'left': 61,
                'top': 77.5,
                'width': 33,
                'height': 13
            }
        }]
    }, {
        id: "HEPETT-serveur-ascenseur-1-victoire",
        img: "histoire2/HEPETT-serveur-ascenseur-1-victoire.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 57,
                'top': 82,
                'width': 32.5,
                'height': 12.5,
                'rotate': 0
            }
        }]
    }, {
        id: "HEPETT-porte-HEPETT-premium",
        img: "histoire2/Porte-HEPETT-premium.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 4,
                'top': 85,
                'width': 18.5,
                'height': 7.5,
                'rotate': 180
            }
        }, {
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWinGame2 ? "HEPETT-premium-oui-sincere" : "HEPETT-premium-oui-menteur",
            'type': 'oval',
            'pos': {
                'left': 37.5,
                'top': 81.5,
                'width': 21.5,
                'height': 7.5,
                'rotate': 180
            }
        }, {
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWinGame2 ? "HEPETT-premium-non-menteur" : "HEPETT-premium-non-sincere",
            'type': 'oval',
            'pos': {
                'left': 70,
                'top': 80.5,
                'width': 18.5,
                'height': 9.5,
                'rotate': 180
            }
        }]
    }, {
        id: "HEPETT-premium-oui-sincere",
        img: "histoire2/HEPETT-premium-oui-sincère.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-premium-corridor",
            'type': 'oval',
            'pos': {
                'left': 46.5,
                'top': 85.5,
                'width': 18,
                'height': 8.5
            }
        }]
    }, {
        id: "HEPETT-premium-oui-menteur",
        img: "histoire2/HEPETT-premium-oui-menteur.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'oval',
            'pos': {
                'left': 30.5,
                'top': 85,
                'width': 23.5,
                'height': 8
            }
        }]
    }, {
        id: "HEPETT-premium-non-sincere",
        img: "histoire2/HEPETT-premium-non-sincère-1.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-premium-non-sincere-2",
            'type': 'oval',
            'pos': {
                'left': 29,
                'top': 85.5,
                'width': 18.5,
                'height': 8.5
            }
        }]
    }, {
        id: "HEPETT-premium-non-sincere-2",
        img: "histoire2/HEPETT-premium-non-sincère-2.png",
        sound: "epiphanie.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 4,
                'top': 86,
                'width': 28.5,
                'height': 11.5,
                'rotate': 180
            }
        }]
    }, {
        id: "HEPETT-premium-non-menteur",
        img: "histoire2/HEPETT-premium-non-menteur.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'oval',
            'pos': {
                'left': 31.5,
                'top': 84.5,
                'width': 21.5,
                'height': 8
            }
        }]
    }, {
        id: "HEPETT-premium-corridor",
        img: "histoire2/HEPETT-premium-corridor.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'arrow',
            'pos': {
                'left': 5,
                'top': 88,
                'width': 22,
                'height': 8.5,
                'rotate': 180
            }
        }, {
            'toStep': "HEPETT-premium-sudoku",
            'type': 'door',
            'pos': {
                'left': 36,
                'top': 51,
                'width': 8,
                'height': 16
            }
        }, {
            'toStep': "HEPETT-premium-cinéma",
            'type': 'reversedoor',
            'pos': {
                'left': 76,
                'top': 45.5,
                'width': 23.5,
                'height': 34
            }
        }, {
            'toStep': "HEPETT-premium-backroom-lightoff",
            'type': 'reversedoor',
            'pos': {
                'left': 59,
                'top': 45.5,
                'width': 11.5,
                'height': 21
            }
        }, {
            'toStep': "HEPETT-premium-distributeur",
            'type': 'door',
            'pos': {
                'left': 6.5,
                'top': 59,
                'width': 21,
                'height': 29.5
            }
        }]
    }, {
        id: "HEPETT-premium-cinéma",
        img: "histoire2/HEPETT-premium-cinéma.png",
        video: "ciné hepett premium compressed.mp4",
        playbackRate: 1,
        loopVideo: true,
        atEndStep: "HEPETT-premium-corridor",
        clickZones: [{
            'toStep': "HEPETT-premium-corridor",
            'type': 'arrow',
            'pos': {
                'left': 7,
                'top': 89,
                'width': 19.5,
                'height': 7,
                'rotate': 180
            }
        }]
    }, {
        id: "HEPETT-premium-sudoku",
        img: "histoire2/HEPETT-premium-sudoku.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-premium-corridor",
            'type': 'arrow',
            'pos': {
                'left': 2.5,
                'top': 89,
                'width': 25.5,
                'height': 8,
                'rotate': 180
            }
        }, {
            'toStep': "sudoku",
            'type': 'oval',
            'pos': {
                'left': 55,
                'top': 73.5,
                'width': 34.5,
                'height': 16
            }
        }]
    }, {
        id: "HEPETT-sudoku-marre-électroménagers",
        img: "histoire2/HEPETT-sudoku-marre-électroménagers.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "sudoku",
            'type': 'arrow',
            'pos': {
                'left': 67.5,
                'top': 2,
                'width': 27.5,
                'height': 9,
                'rotate': 180
            }
        }]
    }, {
        id: "HEPETT-premium-distributeur",
        img: "histoire2/HEPETT-premium-distributeur.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-premium-corridor",
            'type': 'arrow',
            'pos': {
                'left': 3.5,
                'top': 87,
                'width': 28,
                'height': 10,
                'rotate': 180
            }
        }, {
            'toStep': "HEPETT-premium-jeton",
            'type': 'oval',
            'pos': {
                'left': 56,
                'top': 73.5,
                'width': 34.5,
                'height': 15
            }
        }]
    }, {
        id: "HEPETT-premium-jeton",
        img: "histoire2/HEPETT-premium-jeton.png",
        sound: "epiphanie.mp3",
        clickZones: [{
            'toStep': "HEPETT-premium-corridor",
            'type': 'arrow',
            'pos': {
                'left': 4,
                'top': 86,
                'width': 29,
                'height': 11,
                'rotate': 180
            }
        }]
    }, {
        id: "HEPETT-premium-backroom-lightoff",
        img: "histoire2/HEPETT-premium-backroom-lightoff.png",
        ambiance: "backroom.mp3",
        clickZones: [{
            'toStep': "HEPETT-premium-backroom",
            'type': 'square',
            'pos': {
                'left': 76,
                'top': 81,
                'width': 9,
                'height': 11
            }
        }, {
            'toStep': "HEPETT-premium-corridor",
            'type': 'arrow',
            'pos': {
                'left': 5,
                'top': 88,
                'width': 22,
                'height': 8,
                'rotate': 180
            }
        }]
    }, {
        id: "HEPETT-premium-backroom",
        img: "histoire2/HEPETT-premium-backroom.png",
        instantAudioStop: true,
        sprite: [{
            id: "pressoir",
            left: [10, 50],
            top: [10, 50],
            width: [15, 35],
            rotation: [0, 360],
        }, {
            id: "grille-pain",
            left: [10, 50],
            top: [10, 50],
            width: [15, 35],
            rotation: [0, 360],
        }, {
            id: "cafetiere",
            left: [10, 50],
            top: [10, 50],
            width: [15, 35],
            rotation: [0, 360],
        }, {
            id: "raclette",
            left: [10, 50],
            top: [10, 50],
            width: [15, 35],
            rotation: [0, 360],
        }, {
            id: "yaourtiere",
            left: [10, 50],
            top: [10, 50],
            width: [15, 35],
            rotation: [0, 360],
        }, {
            id: "autocuiseur",
            left: [10, 50],
            top: [10, 50],
            width: [15, 35],
            rotation: [0, 360],
        }, {
            id: "four",
            left: [10, 50],
            top: [10, 50],
            width: [15, 35],
            rotation: [0, 360],
        }, {
            id: "lave-linge",
            left: [10, 50],
            top: [10, 50],
            width: [15, 35],
            rotation: [0, 360],
        }, {
            id: "frigo",
            left: [10, 50],
            top: [10, 50],
            width: [15, 35],
            rotation: [0, 360],
        }],
        clickZones: [{
            'toStep': "HEPETT-premium-backroom-lightoff",
            'type': 'square',
            'pos': {
                'left': 77,
                'top': 81,
                'width': 9,
                'height': 11
            }
        }, {
            'toStep': "HEPETT-premium-corridor",
            'type': 'arrow',
            'pos': {
                'left': 5.5,
                'top': 89,
                'width': 22,
                'height': 8,
                'rotate': 180
            }
        }]
    }, {
        id: "HEPETT-premium-victoire-badge",
        img: "histoire2/HEPETT-premium-victoire-badge.png",
        sound: "epiphanie.mp3",
        clickZones: [{
            'toStep': "HEPETT-premium-victoire-cadeau",
            'type': 'oval',
            'pos': {
                'left': 38,
                'top': 83,
                'width': 22.5,
                'height': 10
            }
        }]
    }, {
        id: "HEPETT-premium-victoire-cadeau",
        img: "histoire2/HEPETT-premium-victoire-cadeau.png",
        sound: "epiphanie.mp3",
        clickZones: [{
            'toStep': "HEPETT-premium-corridor",
            'type': 'arrow',
            'pos': {
                'left': 58.5,
                'top': 84,
                'width': 29.5,
                'height': 11,
                'rotate': 180
            }
        }]
    }, {
        id: "HEPETT-miroir",
        img: "histoire2/HEPETT miroir avertissement.png",
        ambiance: "hepett.mp3",
        clickZones: [{
            'toStep': "HEPETT-corridor",
            'type': 'oval',
            'pos': {
                'left': 11,
                'top': 81,
                'width': 28.5,
                'height': 10
            }
        }, {
            'toStep': "transition-histoires",
            'setFlag': "SLPPEMirrorUnlocked",
            'path': 'Transition',
            'type': 'oval',
            'pos': {
                'left': 60.5,
                'top': 80.5,
                'width': 24.5,
                'height': 11
            }
        }]
    }, {
        id: "oeuvres",
        img: "histoire2/Oeuvres 2026.png",
        ambiance: "hepett.mp3",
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
    }
]