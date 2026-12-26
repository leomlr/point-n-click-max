MarlenBrando.GamePaths.zblugzor2 = [
    {
        id: "zz2-15",
        img: "histoire2/15.png",
        clickZones: [{
            'toStep': "zz2-16",
            'type': 'oval',
            'pos': {
                'left': 20,
                'top': 85,
                'width': 20,
                'height': 10
            }
        }, {
            'toStep': "zz2-17",
            'type': 'oval',
            'pos': {
                'left': 57,
                'top': 86.5,
                'width': 22,
                'height': 8
            }
        }]
    }, {
        id: "zz2-17",
        img: "histoire2/17.png",
        sound: "fail.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "zz2-16",
        img: "histoire2/16.png",
        sound: "Bravo.mp3",
        clickZones: [{
            'toStep': "zz2-18",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 88,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-18",
        img: "histoire2/18.png",
        clickZones: [{
            'toStep': "zz2-19",
            'throwSteps': ["page-suspens"],
            'type': 'arrow',
            'pos': {
                'left': 73.5,
                'top': 89.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "page-suspens",
        img: "common/page-suspens.png",
        sound: "suspens.mp3",
        isThrowStep: true,
        clickZones: [{
            'toStep': null,
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "page-suspens-bis",
        sound: "hyper_suspens.mp3",
        img: "common/page-suspens-bis.png",
        isThrowStep: true,
        hideBag: true,
        clickZones: [{
            'toStep': null,
            'type': 'square',
            'pos': {
                'left': 65.5,
                'top': 82.5,
                'width': 18.5,
                'height': 10.5,
                'rotate': 45
            }
        }, {
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'oval',
            'pos': {
                'left': 12.5,
                'top': 77,
                'width': 33,
                'height': 14.5
            }
        }]
    }, {
        id: "zz2-19",
        img: "histoire2/19.png",
        sound: "terreur.mp3",
        clickZones: [{
            'toStep': "zz2-100",
            'type': 'arrow',
            'pos': {
                'left': 75,
                'top': 89.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-100",
        img: "histoire2/100.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': "zz2-101",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-101",
        img: "histoire2/101.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': "zz2-102",
            'type': 'oval',
            'pos': {
                'left': 11,
                'top': 82,
                'width': 25,
                'height': 9
            }
        }, {
            'toStep': "zz2-107",
            'type': 'oval',
            'pos': {
                'left': 61,
                'top': 81,
                'width': 29,
                'height': 11
            }
        }]
    }, {
        id: "zz2-102",
        img: "histoire2/102.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': "zz2-103",
            'type': 'oval',
            'pos': {
                'left': 6,
                'top': 82,
                'width': 25,
                'height': 10
            }
        }, {
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWinGame2 ? "HEPETT-victoire" : currentGame.YglorgWin ? "HEPETT-losers" : "HEPETT",
            'path': 'HEPETT',
            'type': 'oval',
            'pos': {
                'left': 49,
                'top': 78,
                'width': 42,
                'height': 14
            }
        }]
    }, {
        id: "zz2-103",
        img: "histoire2/103.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': "zz2-104",
            'type': 'oval',
            'pos': {
                'left': 7,
                'top': 82,
                'width': 25,
                'height': 10
            }
        }, {
            'toStep': "zz2-289",
            'type': 'oval',
            'pos': {
                'left': 50,
                'top': 79,
                'width': 42,
                'height': 12
            }
        }]
    }, {
        id: "zz2-104",
        img: "histoire2/104.png",
        ambiance: "Reflexion2.mp3",
        clickZones: [{
            'toStep': "zz2-105",
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 12,
                'width': 100,
                'height': 88
            }
        }]
    }, {
        id: "zz2-105",
        img: "histoire2/105.png",
        ambiance: "Reflexion2.mp3",
        clickZones: [{
            'toStep': "zz2-106",
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 12,
                'width': 100,
                'height': 88
            }
        }]
    }, {
        id: "zz2-106",
        img: "histoire2/106.png",
        ambiance: "Reflexion2.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 12,
                'width': 100,
                'height': 88
            }
        }]
    }, {
        id: "zz2-289",
        img: "histoire2/289.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "zz2-290",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-290",
        img: "histoire2/290.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "zz2-291",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-291",
        img: "histoire2/291.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz2-292",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-292",
        img: "histoire2/292.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz2-293",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-293",
        img: "histoire2/293.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz2-294",
            'type': 'oval',
            'pos': {
                'left': 32.5,
                'top': 11,
                'width': 39.5,
                'height': 18
            }
        }]
    }, {
        id: "zz2-294",
        img: "histoire2/294.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz2-295",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 87.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-295",
        img: "histoire2/295.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz2-296",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 87.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-296",
        img: "histoire2/296.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz2-297",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-297",
        img: "histoire2/297.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz2-298",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-298",
        img: "histoire2/298.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz2-299",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 87.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-299",
        img: "histoire2/299.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz2-300",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 87.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-300",
        img: "histoire2/300.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz2-301",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 87.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-301",
        img: "histoire2/301.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz2-302",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-302",
        img: "histoire2/302.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz2-303",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-303",
        img: "histoire2/303.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz2-304",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 89.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-304",
        img: "histoire2/304.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz2-305",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-305",
        img: "histoire2/305.png",
        clickZones: [{
            'toStep': "TT-255",
            'path': 'troptard',
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-107",
        img: "histoire2/107.png",
        ambiance: "Jungle_sournoise.mp3",
        sprite: {
            id: 'zblugzor',
            left: 2,
            top: 60,
            width: 100
        },
        coverage: {
            target: 'zblugzor',
            objects: ['menthe', 'erable'],
            threshold: 60,
            thresholdAdmin: 20,
            scale: 0.5,
            toStep: "zz2-108"
        },
        draggableObjects: {
            resetOnEnter: true,
            clearOnExit: true,
            transferTo: "zz2-108"
        },
        clickZones: [{
            'toStep': null,
            'spriteId': 'menthe',
            'type': 'square',
            'extractObject': {
                id: 'menthe',
                stock: {
                    left: 10,
                    top: 15,
                    width: 20
                }
            }
        }, {
            'toStep': null,
            'spriteId': 'erable',
            'type': 'square',
            'extractObject': {
                id: 'erable',
                stock: {
                    left: 30,
                    top: 15,
                    width: 20
                }
            }
        }]
    }, {
        id: "zz2-108",
        img: "histoire2/108.png",
        ambiance: "Jungle_sournoise.mp3",
        sprite: {
            id: 'zblugzor',
            left: 2,
            top: 60,
            width: 100
        },
        draggableObjects: {
            clearOnExit: true
        },
        clickZones: [{
            'toStep': "zz2-109",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 89,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "zz2-109",
        img: "histoire2/109.png",
        ambiance: "Jungle_sournoise.mp3",
        draggableObjects: {
            resetOnEnter: true,
            clearOnExit: true,
            groups: [{
                type: "menthe",
                count: 4,
                left: [56, 82],
                top: [75, 90],
                width: 25
            }, {
                type: "erable",
                count: 4,
                left: [56, 82],
                top: [75, 90],
                width: 25
            }]
        },
        clickZones: [{
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWinGame2 ? "HEPETT-victoire" : currentGame.YglorgWin ? "HEPETT-losers" : "HEPETT",
            'path': 'HEPETT',
            'type': 'oval',
            'pos': {
                'left': 10,
                'top': 77,
                'width': 42,
                'height': 15
            }
        }, {
            'toStep': "zz2-110",
            'type': 'oval',
            'pos': {
                'left': 68,
                'top': 81,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "zz2-110",
        img: "histoire2/110.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': "zz2-111",
            'type': 'arrow',
            'pos': {
                'left': 74,
                'top': 89.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-111",
        img: "histoire2/111.png",
        ambiance: "Jungle_sournoise.mp3",
        sprite: {
            id: 'zblugzor',
            left: 2,
            top: 60,
            width: 100
        },
        coverage: {
            target: 'zblugzor',
            objects: ['menthe', 'erable'],
            threshold: 60,
            thresholdAdmin: 20,
            scale: 0.5,
            toStep: 'zz2-112'
        },
        draggableObjects: {
            resetOnEnter: true,
            clearOnExit: true
        },
        clickZones: [{
            'toStep': null,
            'spriteId': 'menthe',
            'type': 'square',
            'extractObject': {
                id: 'menthe',
                stock: {
                    left: 30,
                    top: 15,
                    width: 20
                }
            }
        }, {
            'toStep': null,
            'spriteId': 'erable',
            'type': 'square',
            'extractObject': {
                id: 'erable',
                stock: {
                    left: 50,
                    top: 15,
                    width: 20
                }
            }
        }]
    }, {
        id: "zz2-112",
        img: "histoire2/112.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': "zz2-113",
            'type': 'square',
            'pos': {
                'left': 32,
                'top': 62,
                'width': 62,
                'height': 23
            }
        }, {
            'toStep': "zz2-309",
            'type': 'square',
            'pos': {
                'left': 9,
                'top': 84,
                'width': 13,
                'height': 10,
                'rotate': 80
            }
        }]
    }, {
        id: "zz2-309",
        img: "histoire2/309.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': "zz2-112",
            'type': 'arrow',
            'pos': {
                'left': 16,
                'top': 84.5,
                'width': 30.5,
                'height': 9,
                'rotate': 90
            }
        }, {
            'toStep': "zz2-310",
            'type': 'oval',
            'pos': {
                'left': 54.5,
                'top': 78,
                'width': 35,
                'height': 13
            }
        }]
    }, {
        id: "zz2-310",
        img: "histoire2/310.png",
        sound: "fail.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 23,
                'height': 9
            }
        }]
    }, {
        id: "zz2-113",
        img: "histoire2/113.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': "zz2-114",
            'throwSteps': ['page-suspens-bis'],
            'type': 'oval',
            'pos': {
                'left': 5,
                'top': 76,
                'width': 40,
                'height': 16
            }
        }, {
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWinGame2 ? "HEPETT-victoire" : currentGame.YglorgWin ? "HEPETT-losers" : "HEPETT",
            'path': 'HEPETT',
            'type': 'oval',
            'pos': {
                'left': 64,
                'top': 77,
                'width': 24,
                'height': 12
            }
        }]
    }, {
        id: "zz2-114",
        img: "histoire2/114.png",
        clickZones: [{
            'toStep': "zz2-115",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 88.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-115",
        img: "histoire2/115.png",
        ambiance: "Baston.mp3",
        draggableObjects: {
            resetOnEnter: true,
            clearOnExit: true,
            groups: [{
                type: "erable",
                count: 8,
                left: [2, 15],
                top: [80, 90],
                width: 25
            }]
        },
        clickZones: [{
            'toStep': "zz2-116",
            'type': 'arrow',
            'pos': {
                'left': 8,
                'top': 88.5,
                'width': 23.5,
                'height': 9
            }
        }, {
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'oval',
            'pos': {
                'left': 73,
                'top': 90,
                'width': 23,
                'height': 6
            }
        }]
    }, {
        id: "zz2-116",
        img: "histoire2/116.png",
        clickZones: [{
            'toStep': "zz2-117",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 90,
                'width': 23,
                'height': 9
            }
        }]
    }, {
        id: "zz2-117",
        img: "histoire2/117.png",
        clickZones: [{
            'toStep': "zz2-118",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 90,
                'width': 23,
                'height': 9
            }
        }]
    }, {
        id: "zz2-118",
        img: "histoire2/118.png",
        sound: "terreur.mp3",
        clickZones: [{
            'toStep': "zz2-119",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 90,
                'width': 23,
                'height': 9
            }
        }]
    }, {
        id: "zz2-119",
        img: "histoire2/119.png",
        clickZones: [{
            'toStep': "zz2-gif-popup-congratulations",
            'type': 'oval',
            'pos': {
                'left': 9,
                'top': 86,
                'width': 20,
                'height': 10
            }
        }, {
            'toStep': "zz2-306",
            'type': 'oval',
            'pos': {
                'left': 38,
                'top': 87,
                'width': 25,
                'height': 9
            }
        }, {
            'toStep': 'zz2-120',
            'type': 'oval',
            'pos': {
                'left': 74,
                'top': 86,
                'width': 20,
                'height': 10
            }
        }]
    }, {
        id: "zz2-gif-popup-congratulations",
        gif: [{
            src: "histoire2/popup.gif",
            class: "popup-common popup-congratulations"
        }],
        ambiance: "dechirax.mp3",
        clickZones: [{
            'toStep': "zz2-gif-bravo",
            'type': 'square',
            'pos': {
                'left': 37.5,
                'top': 58,
                'width': 24,
                'height': 5
            }
        }]
    }, {
        id: "zz2-gif-bravo",
        gif: [{
            src: "histoire2/bravo.gif",
            class: "popup-common bravo"
        }],
        ambiance: "dechirax.mp3",
        clickZones: [{
            'toStep': "zz2-gif-chien",
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 21,
                'width': 100,
                'height': 58
            }
        }]
    }, {
        id: "zz2-gif-chien",
        gif: [{
            src: "histoire2/chien.gif",
            class: "popup-common chien"
        }],
        ambiance: "dechirax.mp3",
        clickZones: [{
            'toStep': "zz2-104",
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 54,
                'width': 80,
                'height': 46
            }
        }]
    }, {
        id: "zz2-306",
        img: "histoire2/306.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "zz2-307",
            'type': 'oval',
            'pos': {
                'left': 57,
                'top': 75,
                'width': 35,
                'height': 17
            }
        }]
    }, {
        id: "zz2-307",
        img: "histoire2/307.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "zz2-308",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 89,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "zz2-308",
        img: "histoire2/308.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "village-281",
            'path': 'VDN2',
            'type': 'arrow',
            'pos': {
                'left': 37.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-120",
        img: "histoire2/120.png",
        clickZones: [{
            'toStep': 'zz2-121',
            'type': 'oval',
            'pos': {
                'left': 7,
                'top': 78,
                'width': 37,
                'height': 13
            }
        }, {
            'toStep': 'zz2-122',
            'type': 'oval',
            'pos': {
                'left': 58,
                'top': 76.5,
                'width': 34,
                'height': 14
            }
        }]
    }, {
        id: "zz2-121",
        img: "histoire2/121.png",
        sound: "fail.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 15,
                'width': 100,
                'height': 60
            }
        }]
    }, {
        id: "zz2-122",
        img: "histoire2/122.png",
        sound: "hyper_suspens.mp3",
        sprite: {
            id: 'zblugzor',
            left: -3,
            top: 66,
            width: 54
        },
        coverage: {
            target: 'zblugzor',
            objects: ['menthe', 'erable'],
            threshold: 60,
            thresholdAdmin: 20,
            scale: 0.5,
            timeLimit: 5,
            toStep: 'zz2-123',
            toStepTimeout: 'zz2-124'
        },
        draggableObjects: {
            resetOnEnter: true,
            clearOnExit: true
        },
        clickZones: [{
            'toStep': null,
            'spriteId': 'menthe',
            'type': 'square',
            'extractObject': {
                id: 'menthe',
                stock: {
                    left: 50,
                    top: 85,
                    width: 20
                }
            }
        }, {
            'toStep': null,
            'spriteId': 'erable',
            'type': 'square',
            'extractObject': {
                id: 'erable',
                stock: {
                    left: 70,
                    top: 85,
                    width: 20
                }
            }
        }]
    }, {
        id: "zz2-124",
        img: "histoire2/124.png",
        sound: "Trop_tard.mp3",
        clickZones: [{
            'toStep': "zz2-125",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 23,
                'height': 9
            }
        }]
    }, {
        id: "zz2-125",
        img: "histoire2/125.png",
        sound: "Bravo.mp3",
        clickZones: [{
            'toStep': "zz2-126",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 88.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-126",
        img: "histoire2/126.png",
        sound: 'fail.mp3',
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 88.5,
                'width': 23,
                'height': 9
            }
        }]
    }, {
        id: "zz2-123",
        img: "histoire2/123.png",
        sound: "Bravo.mp3",
        clickZones: [{
            'toStep': "zz2-127",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89.5,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "zz2-127",
        img: "histoire2/127.png",
        clickZones: [{
            'toStep': "zz2-128",
            'type': 'oval',
            'pos': {
                'left': 26,
                'top': 86,
                'width': 39,
                'height': 9
            }
        }, {
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWinGame2 ? "HEPETT-victoire" : currentGame.YglorgWin ? "HEPETT-losers" : "HEPETT",
            'path': 'HEPETT',
            'type': 'oval',
            'pos': {
                'left': 76,
                'top': 85,
                'width': 22,
                'height': 9
            }
        }]
    }, {
        id: "zz2-128",
        img: "histoire2/128.png",
        clickZones: [{
            'toStep': "zz2-129",
            'type': 'square',
            'pos': {
                'left': 70,
                'top': 30,
                'width': 30,
                'height': 25
            }
        }, {
            'toStep': "zz2-131",
            'type': 'square',
            'pos': {
                'left': 46,
                'top': 36,
                'width': 20,
                'height': 22
            }
        }, {
            'toStep': "zz2-132",
            'type': 'square',
            'pos': {
                'left': 66,
                'top': 13,
                'width': 26,
                'height': 10
            }
        }, {
            'toStep': "zz2-133",
            'type': 'oval',
            'pos': {
                'left': 8,
                'top': 37,
                'width': 34,
                'height': 15
            }
        }]
    }, {
        id: "zz2-129",
        img: "histoire2/129.png",
        clickZones: [{
            'toStep': "zz2-128",
            'type': 'arrow',
            'pos': {
                'left': 6,
                'top': 86.5,
                'width': 27,
                'height': 10,
                'rotate': 180
            }
        }, {
            'toStep': "zz2-130",
            'type': 'oval',
            'pos': {
                'left': 53,
                'top': 73.5,
                'width': 33,
                'height': 15
            }
        }]
    }, {
        id: "zz2-130",
        img: "histoire2/130.png",
        sound: "Bravo.mp3",
        clickZones: [{
            'toStep': "zz2-128",
            'type': 'arrow',
            'pos': {
                'left': 5.5,
                'top': 86.5,
                'width': 27,
                'height': 10,
                'rotate': 180
            }
        }]
    }, {
        id: "zz2-131",
        img: "histoire2/131.png",
        clickZones: [{
            'toStep': "zz2-128",
            'type': 'arrow',
            'pos': {
                'left': 5.5,
                'top': 86.5,
                'width': 27,
                'height': 10,
                'rotate': 180
            }
        }]
    }, {
        id: "zz2-132",
        img: "histoire2/132.png",
        clickZones: [{
            'toStep': "zz2-128",
            'type': 'arrow',
            'pos': {
                'left': 5.5,
                'top': 86.5,
                'width': 27,
                'height': 10,
                'rotate': 180
            }
        }]
    }, {
        id: "zz2-133",
        img: "histoire2/133.png",
        clickZones: [{
            'toStep': "zz2-134",
            'type': 'catatract',
            'pos': {
                'left': 8,
                'top': 2,
                'width': 49,
                'height': 41,
                'rotate': 330
            }
        }]
    }, {
        id: "zz2-134",
        img: "histoire2/134.png",
        sound: "Bravo.mp3",
        clickZones: [{
            'toStep': "zz2-135",
            'type': 'arrow',
            'pos': {
                'left': 74,
                'top': 85.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-135",
        img: "histoire2/135.png",
        sound: "epiphanie.mp3",
        clickZones: [{
            'toStep': "zz2-136",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 88,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "zz2-136",
        img: "histoire2/136.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': 'zz2-141',
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 89,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "zz2-141",
        img: "histoire2/141.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': 'zz2-142',
            'type': 'arrow',
            'pos': {
                'left': 74,
                'top': 89,
                'width': 23,
                'height': 9
            }
        }]
    }, {
        id: "zz2-142",
        img: "histoire2/142.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': 'zz2-143',
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 23,
                'height': 9
            }
        }]
    }, {
        id: "zz2-143",
        img: "histoire2/143.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': 'zz2-144',
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 23,
                'height': 9
            }
        }]
    }, {
        id: "zz2-144",
        img: "histoire2/144.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': 'zz2-145',
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 23,
                'height': 9
            }
        }]
    }, {
        id: "zz2-145",
        img: "histoire2/145.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': 'zz2-146',
            'type': 'arrow',
            'pos': {
                'left': 69,
                'top': 3.5,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "zz2-146",
        img: "histoire2/146.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWinGame2 ? "HEPETT-victoire" : currentGame.YglorgWin ? "HEPETT-losers" : "HEPETT",
            'path': 'HEPETT',
            'type': 'oval',
            'pos': {
                'left': 40,
                'top': 5.5,
                'width': 23,
                'height': 11
            }
        }, {
            'toStep': "zz2-147",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 25,
                'height': 9
            }
        }]
    }, {
        id: "zz2-147",
        img: "histoire2/147.png",
        ambiance: "Jungle_sournoise.mp3",
        clickZones: [{
            'toStep': 'zz2-148',
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 20,
                'width': 100,
                'height': 80
            }
        }]
    }, {
        id: "zz2-148",
        img: "histoire2/148.png",
        ambiance: "Jungle_sournoise.mp3",
        sprite: {
            id: 'bouton-hacker-riviere',
            left: 60,
            top: 17,
            width: 39,
            condition: () => MarlenBrando.adminMode
        },
        draggableObjects: {
            resetOnEnter: false,
            clearOnExit: true,
            preserveOnRoundTripTo: ['zz2-156'],
            groups: [{
                type: 'zblugzor',
                count: 1,
                left: 10,
                top: 75,
                width: 50,
                rotation: 0
            }, {
                type: 'flamingo',
                count: 1,
                left: 2,
                top: 32,
                width: 40,
                rotation: 0
            }, {
                type: 'tigre',
                count: 1,
                left: 61,
                top: 43,
                width: 30,
                rotation: 0
            }, {
                type: 'tarte',
                count: 1,
                left: -1,
                top: 73,
                width: 30,
                rotation: 0
            }]
        },
        piroguePositions: {
            zblugzor: {
                gauche: { left: 6.5, top: 47 },
                droite: { left: 35.5, top: 48 }
            },
            tigre: {
                gauche: { left: 19, top: 58 },
                droite: { left: 47, top: 58 }
            },
            flamingo: {
                gauche: { left: 18, top: 51 },
                droite: { left: 40, top: 51 }
            },
            tarte: {
                gauche: { left: 15, top: 59 },
                droite: { left: 49, top: 61 }
            }
        },
        receptacles: [{
            id: 'gauche',
            pos: {
                left: 27,
                top: 65,
                width: 15,
                height: 9
            }
        }, {
            id: 'droite',
            pos: {
                left: 50,
                top: 65,
                width: 15,
                height: 9
            }
        }],
        clickZones: [{
            'toStep': null,
            'toStepCondition': (currentGame) => {

                const objects = Object.values(
                    currentGame.draggableObjects
                ).filter(data =>
                    data.stepId === 'zz2-148' && !data.consumed && !data.inBag
                );

                const isInPirogue = type => objects.some(data =>
                    data.type === type && ['gauche', 'droite'].includes(data.receptacleId)
                );

                const isOnBerge = type => objects.some(data =>
                    data.type === type && !['gauche', 'droite'].includes(data.receptacleId)
                );

                // Impossible de partir sans le passeur
                if (!isInPirogue('zblugzor')) {
                    return 'zz2-156';
                }

                // Les trois personnages restent sur la berge
                if (isOnBerge('tigre') && isOnBerge('flamingo') && isOnBerge('tarte')) {
                    return 'zz2-152';
                }

                // Le tigre dévore le flamant rose
                if (isOnBerge('tigre') && isOnBerge('flamingo')) {
                    return 'zz2-154';
                }

                // Le tigre mange la tarte
                if (isOnBerge('tigre') && isOnBerge('tarte')) {
                    return 'zz2-153';
                }

                // Traversée autorisée
                return 'zz2-149';
            },
            'type': 'arrow',
            'pos': {
                'left': 66,
                'top': 86,
                'width': 27,
                'height': 10
            }
        }, {
            'toStep': 'zz2-155',
            'type': 'oval',
            'adminOnly': true,
            'pos': {
                'left': 65,
                'top': 20,
                'width': 29,
                'height': 11
            }
        }]
    }, {
        id: "zz2-156",
        img: "histoire2/156.png",
        ambiance: "Jungle_sournoise.mp3",
        sound: "alarm.mp3",
        clickZones: [{
            'toStep': null,
            'toStepCondition': (currentGame) =>
                currentGame.pirogueReturnStep ?? 'zz2-148',
            'type': 'oval',
            'pos': {
                'left': 35,
                'top': 81,
                'width': 29,
                'height': 10
            }
        }]
    }, {
        id: "zz2-149",
        img: "histoire2/149.png",
        ambiance: "Jungle_sournoise.mp3",
        draggableObjects: {
            resetOnEnter: false,
            clearOnExit: true,
            onLeaveReceptacle: 'zz2-157'
        },
        piroguePositions: {
            zblugzor: {
                gauche: { left: -1, top: 49 },
                droite: { left: 56, top: 47 }
            },
            tigre: {
                gauche: { left: 9, top: 60 },
                droite: { left: 43, top: 60 }
            },
            flamingo: {
                gauche: { left: -2.5, top: 49 },
                droite: { left: 39, top: 52 }
            },
            tarte: {
                gauche: { left: 8, top: 62 },
                droite: { left: 49, top: 61 }
            }
        },
        receptacles: [{
            id: 'gauche',
            pos: {
                left: 13,
                top: 65,
                width: 15,
                height: 9
            }
        }, {
            id: 'droite',
            pos: {
                left: 50,
                top: 65,
                width: 15,
                height: 9
            }
        }],
        clickZones: [{
            'toStep': 'zz2-150',
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 88,
                'width': 24,
                'height': 10
            }
        }]
    }, {
        id: "zz2-157",
        img: "histoire2/157.png",
        sound: "fail.mp3",
        clickZones: [{
            'toStep': 'game-over',
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-150",
        img: "histoire2/150.png",
        ambiance: "Jungle_sournoise.mp3",
        draggableObjects: {
            resetOnEnter: false,
            clearOnExit: true
        },
        piroguePositions: {
            zblugzor: {
                gauche: { left: 9, top: 47 },
                droite: { left: 33, top: 48 }
            },
            tigre: {
                gauche: { left: 20, top: 58 },
                droite: { left: 45, top: 58 }
            },
            flamingo: {
                gauche: { left: 5.5, top: 49 },
                droite: { left: 39, top: 51 }
            },
            tarte: {
                gauche: { left: 19, top: 61 },
                droite: { left: 49, top: 61 }
            }
        },
        receptacles: [{
            id: 'gauche',
            pos: {
                left: 25,
                top: 65,
                width: 15,
                height: 9
            }
        }, {
            id: 'droite',
            pos: {
                left: 50,
                top: 65,
                width: 15,
                height: 9
            }
        }],
        clickZones: [{
            'toStep': null,
            'toStepCondition': (currentGame) => {

                const objects = Object.values(
                    currentGame.draggableObjects
                ).filter(data =>
                    data.stepId === 'zz2-150' &&
                    !data.consumed &&
                    !data.inBag
                );

                const isInPirogue = type => objects.some(data =>
                    data.type === type &&
                    ['gauche', 'droite'].includes(data.receptacleId)
                );

                const isOnBerge = type => objects.some(data =>
                    data.type === type &&
                    !['gauche', 'droite'].includes(data.receptacleId)
                );

                // Énigme réussie : les quatre personnages
                // sont sur la deuxième berge
                if (
                    isOnBerge('zblugzor') &&
                    isOnBerge('tigre') &&
                    isOnBerge('flamingo') &&
                    isOnBerge('tarte')
                ) {
                    return 'zz2-155';
                }

                // Impossible de repartir sans le passeur
                if (!isInPirogue('zblugzor')) {
                    return 'zz2-156';
                }

                // Les trois personnages restent sur la berge
                if (isOnBerge('tigre') && isOnBerge('flamingo') && isOnBerge('tarte')) {
                    return 'zz2-152';
                }

                // Le tigre dévore le flamant rose
                if (isOnBerge('tigre') && isOnBerge('flamingo')) {
                    return 'zz2-154';
                }

                // Le tigre mange la tarte
                if (isOnBerge('tigre') && isOnBerge('tarte')) {
                    return 'zz2-153';
                }

                // Traversée retour autorisée
                return 'zz2-151';
            },
            'type': 'arrow',
            'pos': {
                'left': 6,
                'top': 85,
                'width': 31.5,
                'height': 11,
                'rotate': 180
            }
        }]
    }, {
        id: "zz2-151",
        img: "histoire2/151.png",
        ambiance: "Jungle_sournoise.mp3",
        draggableObjects: {
            resetOnEnter: false,
            clearOnExit: true,
            onLeaveReceptacle: 'zz2-157'
        },
        piroguePositions: {
            zblugzor: {
                gauche: { left: 3, top: 47 },
                droite: { left: 31, top: 49 }
            },
            tigre: {
                gauche: { left: 16, top: 59 },
                droite: { left: 44, top: 61 }
            },
            flamingo: {
                gauche: { left: 0, top: 49 },
                droite: { left: 39, top: 53 }
            },
            tarte: {
                gauche: { left: 16, top: 61 },
                droite: { left: 49, top: 61 }
            }
        },
        receptacles: [{
            id: 'gauche',
            pos: {
                left: 13,
                top: 65,
                width: 15,
                height: 9
            }
        }, {
            id: 'droite',
            pos: {
                left: 50,
                top: 65,
                width: 15,
                height: 9
            }
        }],
        clickZones: [{
            'toStep': 'zz2-148',
            'type': 'arrow',
            'pos': {
                'left': 8,
                'top': 88.5,
                'width': 24,
                'height': 10,
                'rotate': 180
            }
        }]
    }, {
        id: "zz2-154",
        img: "histoire2/154.png",
        sound: "fail.mp3",
        clickZones: [{
            'toStep': 'game-over',
            'path': 'game-over',
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 25,
                'width': 100,
                'height': 75
            }
        }]
    }, {
        id: "zz2-153",
        img: "histoire2/153.png",
        sound: "fail.mp3",
        clickZones: [{
            'toStep': 'game-over',
            'path': 'game-over',
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 25,
                'width': 100,
                'height': 75
            }
        }]
    }, {
        id: "zz2-152",
        img: "histoire2/152.png",
        sound: "fail.mp3",
        clickZones: [{
            'toStep': 'game-over',
            'path': 'game-over',
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 25,
                'width': 100,
                'height': 75
            }
        }]
    }, {
        id: "zz2-155",
        img: "histoire2/155.png",
        sound: "Bravo.mp3",
        clickZones: [{
            'toStep': 'zz2-137',
            'type': 'arrow',
            'pos': {
                'left': 73.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-137",
        img: "histoire2/137.png",
        ambiance: "ambiance-clairière.mp3",
        clickZones: [{
            'toStep': 'zz2-138',
            'type': 'oval',
            'pos': {
                'left': 9.5,
                'top': 82,
                'width': 38.5,
                'height': 10
            }
        }, {
            'toStep': 'zz2-158',
            'type': 'oval',
            'pos': {
                'left': 60.5,
                'top': 73,
                'width': 34.5,
                'height': 18
            }
        }]
    }, {
        id: "zz2-158",
        img: "histoire2/158.png",
        clickZones: [{
            'toStep': "oubliettes",
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-138",
        img: "histoire2/138.png",
        ambiance: "ambiance-clairière.mp3",
        clickZones: [{
            'toStep': "zz2-139",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-139",
        img: "histoire2/139.png",
        ambiance: "ambiance-clairière.mp3",
        clickZones: [{
            'toStep': "zz2-159",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-159",
        img: "histoire2/159.png",
        ambiance: "ambiance-clairière.mp3",
        clickZones: [{
            'toStep': "zz2-140",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-140",
        img: "histoire2/140.png",
        ambiance: "ambiance-clairière.mp3",
        draggableObjects: {
            resetOnEnter: false,
            clearOnExit: false,
            groups: Array.from({ length: 6 }, (_, row) => {
                const count = 6 - row;
                return Array.from({ length: count }, (_, col) => ({
                    type: 'sable',
                    count: 1,
                    left: 32 + row * 4.5 + col * 9,
                    top: 65 - row * 6,
                    rotation: 0
                }));
            }).flat()
        },
        sprite: {
            id: 'millenium-gauche',
            left: 47,
            top: 52,
            width: 46
        },
        clickZones: [{
            'toStep': 'zz2-160',
            'type': 'square',
            'spriteId': 'millenium-gauche',
            setFlag: 'milleniumLeftCollected'
        }]
    }, {
        id: "zz2-160",
        img: "histoire2/160.png",
        ambiance: "ambiance-clairière.mp3",
        sound: "epiphanie.mp3",
        clickZones: [{
            'toStep': "zz2-161",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "zz2-161",
        img: "histoire2/161.png",
        ambiance: "ambiance-clairière.mp3",
        sprite: {
            id: 'millenium-gauche',
            left: 48,
            top: 45.5,
            width: 47
        },
        clickZones: [{
            'toStep': "zz2-162",
            'toStepCondition': (currentGame) => currentGame.marleneInLand || currentGame.milleniumReady ? "reu2-227" : "zz2-162",
            'toPathCondition': (currentGame, toStepId) => toStepId == "reu2-227" ? 'reunification2' : null,
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 88.5,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "zz2-162",
        img: "histoire2/162.png",
        ambiance: "ambiance-clairière.mp3",
        sprite: {
            id: 'millenium-gauche',
            left: 60,
            top: 49.5,
            width: 47
        },
        clickZones: [{
            'toStep': "zz2-163",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 88.5,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "zz2-163",
        img: "histoire2/163.png",
        ambiance: "ambiance-clairière.mp3",
        sprite: {
            id: 'millenium-gauche',
            left: 13,
            top: 46,
            width: 47
        },
        clickZones: [{
            'toStep': "zz2-164",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 88.5,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "zz2-164",
        img: "histoire2/164.png",
        ambiance: "ambiance-clairière.mp3",
        sprite: {
            id: 'millenium-gauche',
            left: 55,
            top: 43,
            width: 47
        },
        clickZones: [{
            'toStep': "zz2-165",
            'type': 'arrow',
            'pos': {
                'left': 73.5,
                'top': 88.5,
                'width': 23.5,
                'height': 9
            }
        }, {
            'toStep': "m2-20",
            'path': 'marlene2',
            'type': 'oval',
            'pos': {
                'left': 14.5,
                'top': 79,
                'width': 35,
                'height': 11
            }
        }]
    }, {
        id: "zz2-165",
        img: "histoire2/165.png",
        ambiance: "ambiance-clairière.mp3",
        sprite: {
            id: 'millenium-gauche',
            left: 3,
            top: 46,
            width: 47
        },
        clickZones: [{
            'toStep': "zz2-166",
            'type': 'arrow',
            'pos': {
                'left': 73.5,
                'top': 88.5,
                'width': 23.5,
                'height': 9
            }
        }, {
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWinGame2 ? "HEPETT-victoire" : currentGame.YglorgWin ? "HEPETT-losers" : "HEPETT",
            'path': 'HEPETT',
            'type': 'oval',
            'pos': {
                'left': 10.5,
                'top': 80,
                'width': 24,
                'height': 11
            }
        }]
    }, {
        id: "zz2-166",
        img: "histoire2/166.png",
        ambiance: "ambiance-clairière.mp3",
        sprite: {
            id: 'millenium-gauche',
            left: 54,
            top: 49,
            width: 47
        },
        clickZones: [{
            'toStep': "zz2-161",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 88.5,
                'width': 24,
                'height': 9
            }
        }]
    }
]