const DOWNSTAIR_ARROW = {
    'left': 15,
    'top': 83,
    'width': 46,
    'height': 16,
    'rotate': 160
};
const UPSTAIR_ARROW = {
    'left': 53,
    'top': 79.5,
    'width': 34,
    'height': 11,
    'rotate': -136
};
const STAIRS_DOOR = {
    'left': 66,
    'top': 48,
    'width': 18,
    'height': 20
};
MarlenBrando.GamePaths.marlene2 = [
    {
        id: "m2-20",
        img: "histoire2/20.png",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-21",
            'type': 'arrow',
            'pos': {
                'left': 68,
                'top': 86.5,
                'width': 29,
                'height': 11
            }
        }]
    }, {
        id: "m2-21",
        img: "histoire2/21.png",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-22",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89.5,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m2-22",
        img: "histoire2/22.png",
        hideBag: true,
        sound: "terreur.mp3",
        clickZones: [{
            'toStep': "m2-23",
            'type': 'arrow',
            'pos': {
                'left': 75,
                'top': 89.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "m2-23",
        img: "histoire2/23.png",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-24",
            'type': 'oval',
            'pos': {
                'left': 74,
                'top': 87,
                'width': 20,
                'height': 10
            }
        }]
    }, {
        id: "m2-24",
        img: "histoire2/24.png",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-25",
            'type': 'arrow',
            'pos': {
                'left': 2,
                'top': 89,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m2-25",
        img: "histoire2/25.png",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-26",
            'type': 'arrow',
            'pos': {
                'left': 74,
                'top': 89.5,
                'width': 24,
                'height': 9
            }
        }, {
            'toStepCondition': (currentGame) => currentGame.playerWinGame2 ? "HEPETT-victoire" : currentGame.YglorgWin ? "HEPETT-losers" : "HEPETT",
            'path': 'HEPETT',
            'type': 'oval',
            'pos': {
                'left': 9,
                'top': 72.5,
                'width': 38,
                'height': 18
            }
        }]
    }, {
        id: "m2-26",
        img: "histoire2/26.png",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-28",
            'throwSteps': ["page-suspens"],
            'type': 'square',
            'pos': {
                'left': 6,
                'top': 42,
                'width': 37,
                'height': 37
            }
        }, {
            'toStep': "m2-282",
            'type': 'oval',
            'pos': {
                'left': 56,
                'top': 55,
                'width': 39,
                'height': 33
            }
        }]
    }, {
        id: "m2-282",
        img: "histoire2/282.png",
        hideBag: true,
        clickZones: [{
            'toStep': "oubliettes",
            'path': 'game-over',
            'type': 'oval',
            'pos': {
                'left': 9,
                'top': 78.5,
                'width': 31,
                'height': 11

            }
        }, {
            'toStep': "m2-283",
            'type': 'oval',
            'pos': {
                'left': 55,
                'top': 76,
                'width': 38,
                'height': 15
            }
        }]
    }, {
        id: "m2-283",
        img: "histoire2/283.png",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-284",
            'type': 'oval',
            'pos': {
                'left': 9,
                'top': 81.5,
                'width': 31,
                'height': 12
            }
        }]
    }, {
        id: "m2-284",
        img: "histoire2/284.png",
        ambiance: "i'm yours boum boum.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "TT-255",
            'path': "troptard",
            'type': 'arrow',
            'pos': {
                'left': 73,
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
        hideBag: true,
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
        id: "m2-28",
        img: "histoire2/28.png",
        ambiance: "donjon 22.12.2026.mp3",
        sprite: {
            id: 'electricien',
            left: 62,
            top: 44,
            width: 33,
            condition: (currentGame) =>
                currentGame.electricianUnlocked === true
        },
        draggableObjects: {
            spawnOnEnter: {
                type: 'glace-seule',
                unique: true,
                left: 84,
                top: 73,
                width: 20,
                rotation: 90
            }
        },
        clickZones: [{
            'toStep': "m2-35",
            'type': 'door',
            'pos': {
                'left': 0,
                'top': 35,
                'width': 35,
                'height': 53
            }
        }, {
            'toStep': "m2-29",
            'type': 'square',
            'pos': {
                'left': 41,
                'top': 49,
                'width': 19,
                'height': 24
            }
        }, {
            'toStepCondition': (currentGame) => currentGame.electricianUnlocked ? 'm2-167' : 'm2-33',
            'type': 'square',
            'pos': {
                'left': 71,
                'top': 47,
                'width': 24,
                'height': 21
            }
        }]
    }, {
        id: "m2-29",
        img: "histoire2/29.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-28",
            'type': 'arrow',
            'pos': {
                'left': 45.5,
                'top': 88.5,
                'width': 17,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m2-30",
            'type': 'square',
            'pos': {
                'left': 42,
                'top': 39,
                'width': 18,
                'height': 20
            }
        },]
    }, {
        id: "m2-30",
        img: "histoire2/30.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-28",
            'type': 'arrow',
            'pos': {
                'left': 76.5,
                'top': 90.5,
                'width': 18.5,
                'height': 8
            }
        }, {
            'toStep': null,
            'pickUpBag': true,
            'type': 'square',
            'spriteId': 'bag'
        }, {
            'toStepCondition': (currentGame) => currentGame.electricianUnlocked ? "m2-32.2" : "m2-32",
            'type': 'square',
            'pos': {
                'left': 69,
                'top': 22,
                'width': 23,
                'height': 22,
            }
        }]
    }, {
        id: "m2-32",
        img: "histoire2/32.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "piece-andre",
        clickZones: [{
            'toStep': "m2-30",
            'type': 'arrow',
            'pos': {
                'left': 37,
                'top': 88.5,
                'width': 17,
                'height': 6,
                'rotate': 90
            }
        }, {
            'toStep': "m2-97",
            'type': 'oval',
            'pos': {
                'left': 72.5,
                'top': 84,
                'width': 20,
                'height': 9,
            }
        }]
    }, {
        id: "m2-32.2",
        img: "histoire2/32.2.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "piece-andre",
        clickZones: [{
            'toStep': "m2-30",
            'type': 'arrow',
            'pos': {
                'left': 37,
                'top': 88.5,
                'width': 17,
                'height': 6,
                'rotate': 90
            }
        }]
    }, {
        id: "m2-97",
        img: "histoire2/97.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "piece-andre",
        clickZones: [{
            'toStep': "m2-98",
            'type': 'oval',
            'pos': {
                'left': 18.5,
                'top': 75,
                'width': 67,
                'height': 16,
            }
        }]
    }, {
        id: "m2-98",
        img: "histoire2/98.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "piece-andre",
        clickZones: [{
            'toStep': "m2-30",
            'type': 'arrow',
            'pos': {
                'left': 36,
                'top': 89,
                'width': 18,
                'height': 7,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "beerBottle",
            exchange: null,
            toStep: "m2-99",
            setFlag: "electricianUnlocked"
        }, {
            request: "pinte",
            exchange: null,
            toStep: "m2-311"
        }]
    }, {
        id: "m2-311",
        img: "histoire2/311.png",
        sound: "fail.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-97",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m2-99",
        img: "histoire2/99.png",
        ambiance: "donjon 22.12.2026.mp3",
        sound: "Bravo.mp3",
        locationId: "piece-andre",
        clickZones: [{
            'toStep': "m2-30",
            'type': 'arrow',
            'pos': {
                'left': 25,
                'top': 88.5,
                'width': 16,
                'height': 7,
                'rotate': 90
            }
        }]
    }, {
        id: "m2-31",
        img: "histoire2/31.png",
        sound: "epiphanie.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-30",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88.5,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m2-33",
        img: "histoire2/33.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "ascenseur",
        clickZones: [{
            'toStep': "m2-28",
            'type': 'arrow',
            'pos': {
                'left': 42.5,
                'top': 88.5,
                'width': 19,
                'height': 8,
                'rotate': 90
            }
        }, {
            'toStep': "m2-34",
            'type': 'oval',
            'pos': {
                'left': 76.5,
                'top': 46,
                'width': 13,
                'height': 6
            }
        }]
    }, {
        id: "m2-34",
        img: "histoire2/34.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "ascenseur",
        sound: "alarm.mp3",
        sprite: {
            id: 'bouton-elec-admin',
            'left': 29,
            'top': 38,
            'width': 42,
            condition: () => MarlenBrando.adminMode
        },
        clickZones: [{
            'toStep': "m2-28",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 88,
                'width': 20,
                'height': 8,
                'rotate': 90
            }
        }, {
            'toStep': 'm2-167',
            'type': 'oval',
            'adminOnly': true,
            'pos': {
                'left': 34,
                'top': 41,
                'width': 31,
                'height': 11
            }
        }]
    },
    // ****** ETAGE -1 ******* 
    {
        id: "m2-35",
        img: "histoire2/35.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-36",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-28",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-51",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-51",
        img: "histoire2/51.png",
        ambiance: "brecker_studio.mp3",
        locationId: "sous-sol-1",
        clickZones: [{
            'toStep': "m2-35",
            'type': 'arrow',
            'pos': {
                'left': 32.5,
                'top': 86.5,
                'width': 18,
                'height': 9,
                'rotate': 90
            }
        }, {
            'toStep': "m2-52",
            'type': 'oval',
            'pos': {
                'left': 64,
                'top': 82,
                'width': 23,
                'height': 10
            }
        }]
    }, {
        id: "m2-52",
        img: "histoire2/52.png",
        ambiance: "brecker_studio.mp3",
        locationId: "sous-sol-1",
        clickZones: [{
            'toStep': "m2-35",
            'type': 'arrow',
            'pos': {
                'left': 32.5,
                'top': 86.5,
                'width': 18,
                'height': 9,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "glaces",
            exchange: "triangle-equi",
            toStep: "m2-83"
        }]
    }, {
        id: "m2-83",
        img: "histoire2/83.png",
        ambiance: "brecker_studio.mp3",
        sound: "Bravo.mp3",
        locationId: "sous-sol-1",
        clickZones: [{
            'toStep': "m2-35",
            'type': 'arrow',
            'pos': {
                'left': 32.5,
                'top': 86.5,
                'width': 18,
                'height': 9,
                'rotate': 90
            }
        }]
    },
    // ****** ETAGE -2 *******
    {
        id: "m2-36",
        img: "histoire2/36.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-37",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-35",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-53",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-53",
        img: "histoire2/53.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-2",
        clickZones: [{
            'toStep': "m2-36",
            'type': 'arrow',
            'pos': {
                'left': 35.5,
                'top': 87,
                'width': 18,
                'height': 7,
                'rotate': 90
            }
        }, {
            'toStep': "m2-54",
            'type': 'oval',
            'pos': {
                'left': 61,
                'top': 71,
                'width': 34,
                'height': 15
            }
        }]
    }, {
        id: "m2-54",
        img: "histoire2/54.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-2",
        clickZones: [{
            'toStep': "m2-36",
            'type': 'arrow',
            'pos': {
                'left': 35.5,
                'top': 87,
                'width': 18,
                'height': 7,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "microscope",
            exchange: "toilette",
            toStep: "m2-84"
        }]
    }, {
        id: "m2-84",
        img: "histoire2/84.png",
        ambiance: "donjon 22.12.2026.mp3",
        sound: "Bravo.mp3",
        locationId: "sous-sol-2",
        clickZones: [{
            'toStep': "m2-36",
            'type': 'arrow',
            'pos': {
                'left': 35.5,
                'top': 85.5,
                'width': 18,
                'height': 9,
                'rotate': 90
            }
        }]
    },
    // ****** ETAGE -3 *******
    {
        id: "m2-37",
        img: "histoire2/37.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-38",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-36",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-55",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    },
    {
        id: "m2-55",
        img: "histoire2/55.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-3",
        clickZones: [{
            'toStep': "m2-37",
            'type': 'arrow',
            'pos': {
                'left': 42.5,
                'top': 90,
                'width': 18,
                'height': 6,
                'rotate': 90
            }
        }, {
            'toStep': "m2-56",
            'type': 'oval',
            'pos': {
                'left': 69,
                'top': 86,
                'width': 22,
                'height': 8
            }
        }]
    }, {
        id: "m2-56",
        img: "histoire2/56.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-3",
        clickZones: [{
            'toStep': "m2-37",
            'type': 'arrow',
            'pos': {
                'left': 42.5,
                'top': 90,
                'width': 18,
                'height': 6,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "fourchette",
            exchange: "sandBowl",
            toStep: "m2-85"
        }]
    }, {
        id: "m2-85",
        img: "histoire2/85.png",
        ambiance: "donjon 22.12.2026.mp3",
        sound: "Bravo.mp3",
        locationId: "sous-sol-3",
        clickZones: [{
            'toStep': "m2-37",
            'type': 'arrow',
            'pos': {
                'left': 42.5,
                'top': 88.5,
                'width': 18,
                'height': 9,
                'rotate': 90
            }
        }]
    },
    // ****** ETAGE -4 *******
    {
        id: "m2-38",
        img: "histoire2/38.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-39",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-37",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-57",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-57",
        img: "histoire2/57.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-4",
        clickZones: [{
            'toStep': "m2-38",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87.5,
                'width': 18,
                'height': 7,
                'rotate': 90
            }
        }, {
            'toStep': "m2-58",
            'type': 'oval',
            'pos': {
                'left': 67,
                'top': 83,
                'width': 22,
                'height': 8
            }
        }]
    }, {
        id: "m2-58",
        img: "histoire2/58.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-4",
        clickZones: [{
            'toStep': "m2-38",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87.5,
                'width': 18,
                'height': 7,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "trampoline",
            exchange: "gwindules",
            toStep: "m2-86"
        }]
    }, {
        id: "m2-86",
        img: "histoire2/86.png",
        ambiance: "donjon 22.12.2026.mp3",
        sound: "Bravo.mp3",
        locationId: "sous-sol-4",
        onBagDrop: {
            types: ['gwindules'],
            toStep: 'm2-312'
        },
        clickZones: [{
            'toStep': "m2-38",
            'type': 'arrow',
            'pos': {
                'left': 39,
                'top': 86.5,
                'width': 19,
                'height': 9,
                'rotate': 90
            }
        }]
    }, {
        id: "m2-86.2",
        img: "histoire2/86.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-4",
        clickZones: [{
            'toStep': "m2-38",
            'type': 'arrow',
            'pos': {
                'left': 39,
                'top': 86.5,
                'width': 19,
                'height': 9,
                'rotate': 90
            }
        }]
    }, {
        id: "m2-312",
        img: "histoire2/312.png",
        ambiance: "donjon 22.12.2026.mp3",
        sound: "epiphanie.mp3",
        hideBag: true,
        clickZones: [{
            'toStepCondition': (currentGame) =>
                currentGame.lastBagDropStep === "m2-168"
                    ? "m2-168"
                    : "m2-86.2",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 88,
                'width': 24,
                'height': 9
            }
        }]
    },
    // ****** ETAGE -5 *******
    {
        id: "m2-39",
        img: "histoire2/39.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-40",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-38",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-59",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-59",
        img: "histoire2/59.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-5",
        clickZones: [{
            'toStep': "m2-39",
            'type': 'arrow',
            'pos': {
                'left': 32.5,
                'top': 87.5,
                'width': 18,
                'height': 7,
                'rotate': 90
            }
        }, {
            'toStep': "m2-60",
            'type': 'oval',
            'pos': {
                'left': 59,
                'top': 78,
                'width': 38,
                'height': 14
            }
        }]
    }, {
        id: "m2-60",
        img: "histoire2/60.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-5",
        clickZones: [{
            'toStep': "m2-39",
            'type': 'arrow',
            'pos': {
                'left': 32.5,
                'top': 87.5,
                'width': 18,
                'height': 7,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "triangle-equi",
            exchange: "triangle-iso",
            toStep: "m2-87"
        }]
    }, {
        id: "m2-87",
        img: "histoire2/87.png",
        ambiance: "donjon 22.12.2026.mp3",
        sound: "Bravo.mp3",
        locationId: "sous-sol-5",
        clickZones: [{
            'toStep': "m2-39",
            'type': 'arrow',
            'pos': {
                'left': 32.5,
                'top': 86.5,
                'width': 18,
                'height': 9,
                'rotate': 90
            }
        }]
    },
    // ****** ETAGE -6 *******
    {
        id: "m2-40",
        img: "histoire2/40.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-41",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-39",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-61",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-61",
        img: "histoire2/61.png",
        ambiance: "frigo.mp3",
        locationId: "sous-sol-6",
        clickZones: [{
            'toStep': "m2-40",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }, {
            'toStep': "m2-62",
            'type': 'oval',
            'pos': {
                'left': 67,
                'top': 82,
                'width': 21,
                'height': 10
            }
        }]
    }, {
        id: "m2-62",
        img: "histoire2/62.png",
        ambiance: "frigo.mp3",
        locationId: "sous-sol-6",
        clickZones: [{
            'toStep': "m2-40",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "sandBowl",
            exchange: "microscope",
            toStep: "m2-88"
        }]
    }, {
        id: "m2-88",
        img: "histoire2/88.png",
        ambiance: "frigo.mp3",
        sound: "Bravo.mp3",
        locationId: "sous-sol-6",
        clickZones: [{
            'toStep': "m2-40",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 86.5,
                'width': 18,
                'height': 9,
                'rotate': 90
            }
        }]
    },
    // ****** ETAGE -7 *******
    {
        id: "m2-41",
        img: "histoire2/41.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-42",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-40",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-63",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-63",
        img: "histoire2/63.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-7",
        clickZones: [{
            'toStep': "m2-41",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }, {
            'toStep': "m2-64",
            'type': 'oval',
            'pos': {
                'left': 66,
                'top': 83,
                'width': 29,
                'height': 10
            }
        }]
    }, {
        id: "m2-64",
        img: "histoire2/64.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-7",
        clickZones: [{
            'toStep': "m2-41",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "tarte",
            exchange: "fourchette",
            toStep: "m2-89"
        }]
    }, {
        id: "m2-89",
        img: "histoire2/89.png",
        ambiance: "donjon 22.12.2026.mp3",
        sound: "Bravo.mp3",
        locationId: "sous-sol-7",
        clickZones: [{
            'toStep': "m2-41",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 86.5,
                'width': 18,
                'height': 9,
                'rotate': 90
            }
        }]
    },
    // ****** ETAGE -8 *******
    {
        id: "m2-42",
        img: "histoire2/42.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-43",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-41",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-65",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-65",
        img: "histoire2/65.png",
        ambiance: "vent.mp3",
        locationId: "sous-sol-8",
        clickZones: [{
            'toStep': "m2-42",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }, {
            'toStep': "m2-66",
            'type': 'oval',
            'pos': {
                'left': 66.5,
                'top': 82.5,
                'width': 22,
                'height': 9
            }
        }]
    }, {
        id: "m2-66",
        img: "histoire2/66.png",
        ambiance: "vent.mp3",
        locationId: "sous-sol-8",
        clickZones: [{
            'toStep': "m2-42",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "gwindules",
            exchange: "poesie",
            exchangeWidth: 70,
            exchangeLeft: 17.5,
            exchangeTop: 40,
            exchangeRotation: 0,
            toStep: "m2-90"
        }]
    }, {
        id: "m2-90",
        img: "histoire2/90.png",
        ambiance: "vent.mp3",
        sound: "Bravo.mp3",
        locationId: "sous-sol-8",
        clickZones: [{
            'toStep': "m2-42",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87.5,
                'width': 18.5,
                'height': 8,
                'rotate': 90
            }
        }]
    },
    // ****** ETAGE -9 *******
    {
        id: "m2-43",
        img: "histoire2/43.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-44",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-42",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-67",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-67",
        img: "histoire2/67.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-9",
        clickZones: [{
            'toStep': "m2-43",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }, {
            'toStep': "m2-68",
            'type': 'oval',
            'pos': {
                'left': 71.5,
                'top': 82.5,
                'width': 22,
                'height': 9
            }
        }]
    }, {
        id: "m2-68",
        img: "histoire2/68.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-9",
        clickZones: [{
            'toStep': "m2-43",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "toilette",
            exchange: "trampoline",
            toStep: "m2-91"
        }]
    }, {
        id: "m2-91",
        img: "histoire2/91.png",
        ambiance: "donjon 22.12.2026.mp3",
        sound: "Bravo.mp3",
        locationId: "sous-sol-9",
        clickZones: [{
            'toStep': "m2-43",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 86.5,
                'width': 18,
                'height': 9,
                'rotate': 90
            }
        }]
    },
    // ****** ETAGE -10 *******
    {
        id: "m2-44",
        img: "histoire2/44.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-45",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-43",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-69",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-69",
        img: "histoire2/69.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-10",
        clickZones: [{
            'toStep': "m2-44",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }, {
            'toStep': "m2-70",
            'type': 'oval',
            'pos': {
                'left': 65.5,
                'top': 83,
                'width': 22,
                'height': 9
            }
        }, {
            'toStep': "m2-285",
            'type': 'oval',
            'pos': {
                'left': 69.5,
                'top': 69,
                'width': 20,
                'height': 8
            }
        }]
    }, {
        id: "m2-285",
        img: "histoire2/285.png",
        ambiance: "emotion.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-286",
            'type': 'arrow',
            'pos': {
                'left': 74.5,
                'top': 84,
                'width': 23,
                'height': 9
            }
        }]
    }, {
        id: "m2-286",
        img: "histoire2/286.png",
        ambiance: "emotion.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "TT-255",
            'path': 'troptard',
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 87.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "m2-70",
        img: "histoire2/70.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-10",
        clickZones: [{
            'toStep': "m2-44",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "argent",
            exchange: "sapin-cle",
            toStep: "m2-92"
        }]
    }, {
        id: "m2-92",
        img: "histoire2/92.png",
        ambiance: "donjon 22.12.2026.mp3",
        sound: "Bravo.mp3",
        locationId: "sous-sol-10",
        clickZones: [{
            'toStep': "m2-44",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 86.5,
                'width': 18,
                'height': 9,
                'rotate': 90
            }
        }]
    },
    // ****** ETAGE -11 *******
    {
        id: "m2-45",
        img: "histoire2/45.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-46",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-44",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-71",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-71",
        img: "histoire2/71.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-45",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }, {
            'toStep': null,
            'addObject': {
                id: 'glaces',
                top: [-10, 20],
                left: [-10, 20],
                width: 100
            },
            'type': 'oval',
            'pos': {
                'left': 50.5,
                'top': 44.5,
                'width': 8.5,
                'height': 4
            }
        }]
    },
    // ****** ETAGE -12 *******
    {
        id: "m2-46",
        img: "histoire2/46.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-47",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-45",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-72",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-72",
        img: "histoire2/72.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-46",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }, {
            'toStep': "m2-287",
            'type': 'square',
            'pos': {
                'left': 45.5,
                'top': 43.5,
                'width': 15.5,
                'height': 22
            }
        }]
    }, {
        id: "m2-287",
        img: "histoire2/287.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-288",
            'type': 'oval',
            'pos': {
                'left': 33.5,
                'top': 84,
                'width': 29,
                'height': 12
            }
        }, {
            'toStep': "m2-72",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 85.5,
                'width': 24.5,
                'height': 9,
                'rotate': 90
            }
        }]
    }, {
        id: "m2-288",
        img: "histoire2/288.png",
        sound: "fail.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 88,
                'width': 23.5,
                'height': 9
            }
        }]
    },
    // ****** ETAGE -13 *******
    {
        id: "m2-47",
        img: "histoire2/47.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-48",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-46",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-73",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-73",
        img: "histoire2/73.png",
        ambiance: "ambiance-clairière.mp3",
        locationId: "sous-sol-13",
        clickZones: [{
            'toStep': "m2-47",
            'type': 'arrow',
            'pos': {
                'left': 27.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }, {
            'toStep': "m2-74",
            'type': 'oval',
            'pos': {
                'left': 58.5,
                'top': 84,
                'width': 34,
                'height': 10
            }
        }]
    }, {
        id: "m2-74",
        img: "histoire2/74.png",
        ambiance: "ambiance-clairière.mp3",
        locationId: "sous-sol-13",
        clickZones: [{
            'toStep': "m2-75",
            'type': 'oval',
            'pos': {
                'left': 55.5,
                'top': 84.5,
                'width': 34,
                'height': 10
            }
        }]
    }, {
        id: "m2-75",
        img: "histoire2/75.png",
        ambiance: "ambiance-clairière.mp3",
        locationId: "sous-sol-13",
        clickZones: [{
            'toStep': "m2-76",
            'type': 'oval',
            'pos': {
                'left': 58.5,
                'top': 84.5,
                'width': 26,
                'height': 10
            }
        }]
    }, {
        id: "m2-76",
        img: "histoire2/76.png",
        ambiance: "ambiance-clairière.mp3",
        locationId: "sous-sol-13",
        clickZones: [{
            'toStep': "m2-47",
            'type': 'arrow',
            'pos': {
                'left': 36.5,
                'top': 86,
                'width': 23,
                'height': 10,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "triangle-iso",
            exchange: "tarte",
            toStep: "m2-93"
        }]
    }, {
        id: "m2-93",
        img: "histoire2/93.png",
        ambiance: "ambiance-clairière.mp3",
        sound: "Bravo.mp3",
        locationId: "sous-sol-13",
        clickZones: [{
            'toStep': "m2-47",
            'type': 'arrow',
            'pos': {
                'left': 36.5,
                'top': 85.5,
                'width': 24,
                'height': 11,
                'rotate': 90
            }
        }]
    },
    // ****** ETAGE -14 *******
    {
        id: "m2-48",
        img: "histoire2/48.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-49",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-47",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-77",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-77",
        img: "histoire2/77.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-14",
        clickZones: [{
            'toStep': "m2-48",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }, {
            'toStep': "m2-78",
            'type': 'oval',
            'pos': {
                'left': 68.5,
                'top': 82.5,
                'width': 22,
                'height': 9
            }
        }]
    }, {
        id: "m2-78",
        img: "histoire2/78.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-14",
        clickZones: [{
            'toStep': "m2-48",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "glaces",
            exchange: "pinte",
            toStep: "m2-94"
        }]
    }, {
        id: "m2-94",
        img: "histoire2/94.png",
        ambiance: "donjon 22.12.2026.mp3",
        sound: "Bravo.mp3",
        locationId: "sous-sol-14",
        clickZones: [{
            'toStep': "m2-48",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 9,
                'rotate': 90
            }
        }]
    },
    // ****** ETAGE -15 *******
    {
        id: "m2-49",
        img: "histoire2/49.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-50",
            'type': 'arrow',
            'pos': DOWNSTAIR_ARROW
        }, {
            'toStep': "m2-48",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-79",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-79",
        img: "histoire2/79.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-15",
        clickZones: [{
            'toStep': "m2-49",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }, {
            'toStep': "m2-80",
            'type': 'oval',
            'pos': {
                'left': 66.5,
                'top': 82.5,
                'width': 22,
                'height': 9
            }
        }]
    }, {
        id: "m2-80",
        img: "histoire2/80.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-15",
        clickZones: [{
            'toStep': "m2-49",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "poesie",
            exchange: "argent",
            toStep: "m2-95"
        }]
    }, {
        id: "m2-95",
        img: "histoire2/95.png",
        ambiance: "donjon 22.12.2026.mp3",
        sound: "Bravo.mp3",
        locationId: "sous-sol-15",
        clickZones: [{
            'toStep': "m2-49",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 86.5,
                'width': 18,
                'height': 9,
                'rotate': 90
            }
        }]
    },
    // ****** ETAGE -16 *******
    {
        id: "m2-50",
        img: "histoire2/50.png",
        ambiance: "donjon 22.12.2026.mp3",
        clickZones: [{
            'toStep': "m2-49",
            'type': 'arrow',
            'pos': UPSTAIR_ARROW
        }, {
            'toStep': "m2-81",
            'type': 'square',
            'pos': STAIRS_DOOR
        }]
    }, {
        id: "m2-81",
        img: "histoire2/81.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-16",
        clickZones: [{
            'toStep': "m2-50",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }, {
            'toStep': "m2-82",
            'type': 'oval',
            'pos': {
                'left': 66.5,
                'top': 82.5,
                'width': 22,
                'height': 9
            }
        }]
    }, {
        id: "m2-82",
        img: "histoire2/82.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "sous-sol-16",
        clickZones: [{
            'toStep': "m2-50",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 87,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }],
        receptacles: [{
            request: "sapin-cle",
            exchange: "beerBottle",
            toStep: "m2-96"
        }]
    }, {
        id: "m2-96",
        img: "histoire2/96.png",
        ambiance: "donjon 22.12.2026.mp3",
        sound: "Bravo.mp3",
        locationId: "sous-sol-16",
        clickZones: [{
            'toStep': "m2-49",
            'type': 'arrow',
            'pos': {
                'left': 39.5,
                'top': 86.5,
                'width': 18,
                'height': 9,
                'rotate': 90
            }
        }]
    }, {
        id: "m2-167",
        img: "histoire2/167.png",
        ambiance: "donjon 22.12.2026.mp3",
        locationId: "ascenseur",
        clickZones: [{
            'toStep': "m2-168",
            'type': 'oval',
            'pos': {
                'left': 76.5,
                'top': 46,
                'width': 13,
                'height': 6
            }
        }, {
            'toStep': "m2-28",
            'type': 'arrow',
            'pos': {
                'left': 76.5,
                'top': 89,
                'width': 18.5,
                'height': 7.5,
                'rotate': 90
            }
        }]
    }, {
        id: "m2-168",
        img: "histoire2/168.png",
        ambiance: "Attente.mp3",
        onBagDrop: {
            types: ['gwindules'],
            toStep: 'm2-312'
        },
        clickZones: [{
            'toStep': "m2-169",
            'type': 'door',
            'pos': {
                'left': 79,
                'top': 25,
                'width': 10,
                'height': 34,
                'rotate': 180
            }
        }, {
            'toStep': null,
            'type': 'triangle',
            'addObject': {
                id: 'gwindules',
                unique: true,
                top: 37,
                left: 31,
                width: 40
            },
            'pos': {
                'left': 15,
                'top': 67,
                'width': 29,
                'height': 22
            }
        }]
    }, {
        id: "m2-169",
        img: "histoire2/169.png",
        ambiance: "Attente.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-174",
            'type': 'oval',
            'pos': {
                'left': 54,
                'top': 25.5,
                'width': 11,
                'height': 6.5
            }
        }, {
            'toStep': "m2-173",
            'type': 'oval',
            'pos': {
                'left': 54,
                'top': 35,
                'width': 11,
                'height': 6.5
            }
        }, {
            'toStep': "m2-172",
            'type': 'oval',
            'pos': {
                'left': 54,
                'top': 44.5,
                'width': 11,
                'height': 6.5
            }
        }, {
            'toStep': "m2-171",
            'type': 'oval',
            'pos': {
                'left': 54,
                'top': 54.5,
                'width': 11,
                'height': 6.5
            }
        }, {
            'toStep': "m2-170",
            'type': 'oval',
            'pos': {
                'left': 54,
                'top': 64.5,
                'width': 11,
                'height': 6.5
            }
        }, {
            'toStep': "m2-28",
            'type': 'oval',
            'pos': {
                'left': 54,
                'top': 74.5,
                'width': 11,
                'height': 6.5
            }
        }]
    }, {
        id: "m2-172",
        img: "histoire2/172.png",
        ambiance: "Reflexion1.mp3",
        clickZones: [{
            'toStep': "m2-168",
            'type': 'arrow',
            'pos': {
                'left': 36.5,
                'top': 88,
                'width': 22.5,
                'height': 8,
                'rotate': 96
            }
        }, {
            'toStep': "m2-202",
            'type': 'square',
            'pos': {
                'left': 52,
                'top': 55,
                'width': 7,
                'height': 7
            }
        }]
    }, {
        id: "m2-171",
        img: "histoire2/171.png",
        ambiance: "frigo.mp3",
        clickZones: [{
            'toStep': "m2-168",
            'type': 'arrow',
            'pos': {
                'left': 26.5,
                'top': 87.5,
                'width': 25.5,
                'height': 9.5,
                'rotate': 114
            }
        }, {
            'toStep': "m2-189",
            'type': 'square',
            'pos': {
                'left': 65,
                'top': 30,
                'width': 23,
                'height': 28
            }
        }]
    }, {
        id: "m2-170",
        img: "histoire2/170.png",
        draggableObjects: {
            spawnOnEnter: {
                type: "essuie-glace",
                count: 3,
                left: [45, 75],
                top: [65, 70],
                width: 35,
                rotation: 0
            }
        },
        clickZones: [{
            'toStep': "m2-168",
            'type': 'arrow',
            'pos': {
                'left': 28,
                'top': 86.5,
                'width': 19.5,
                'height': 15.5,
                'rotate': 117
            }
        }, {
            'toStep': "m2-175",
            'type': 'arrow',
            'pos': {
                'left': 19.5,
                'top': 65.5,
                'width': 14,
                'height': 5.5,
                'rotate': 180
            }
        }]
    }, {
        id: "m2-175",
        img: "histoire2/175.png",
        ambiance: "i'm yours boum boum.mp3",
        clickZones: [{
            'toStep': "m2-170",
            'type': 'arrow',
            'pos': {
                'left': 45,
                'top': 87.5,
                'width': 26.5,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m2-176",
            'type': 'door',
            'pos': {
                'left': 8.5,
                'top': 34.5,
                'width': 13,
                'height': 57.5
            }
        }, {
            'toStep': "m2-187",
            'type': 'door',
            'pos': {
                'left': 34.5,
                'top': 42.5,
                'width': 58,
                'height': 22.5,
                'rotate': -90
            }
        }]
    }, {
        id: "m2-187",
        img: "histoire2/187.png",
        draggableObjects: {
            spawnOnEnter: {
                type: 'tresor',
                fromStep: 'm2-175',
                left: 78,
                top: 57,
                width: 19,
                rotation: 0
            }
        },
        onBagDrop: {
            types: ['tresor'],
            toStep: 'm2-188'
        },
        clickZones: [{
            'toStep': "m2-175",
            'type': 'arrow',
            'pos': {
                'left': 58,
                'top': 85.5,
                'width': 26,
                'height': 9.5,
                'rotate': 90
            }
        }]
    }, {
        id: "m2-188",
        img: "histoire2/188.png",
        sound: "epiphanie.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-187",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88.5,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m2-176",
        img: "histoire2/176.png",
        clickZones: [{
            'toStep': "m2-177",
            'type': 'oval',
            'pos': {
                'left': 26,
                'top': 82.5,
                'width': 33,
                'height': 13.5
            }
        }, {
            'toStep': "m2-182",
            'type': 'oval',
            'pos': {
                'left': 68.5,
                'top': 83,
                'width': 28,
                'height': 11.5
            }
        }]
    }, {
        id: "m2-177",
        img: "histoire2/177.png",
        clickZones: [{
            'toStep': "m2-178",
            'type': 'oval',
            'pos': {
                'left': 26,
                'top': 82.5,
                'width': 33,
                'height': 13.5
            }
        }, {
            'toStep': "m2-182",
            'type': 'oval',
            'pos': {
                'left': 67,
                'top': 83,
                'width': 30,
                'height': 14.5
            }
        }]
    }, {
        id: "m2-182",
        img: "histoire2/182.png",
        clickZones: [{
            'toStep': "m2-183",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 87.5,
                'width': 23,
                'height': 9.5
            }
        }]
    }, {
        id: "m2-183",
        img: "histoire2/183.png",
        sound: 'fail.mp3',
        hideBag: true,
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 88.5,
                'width': 23.5,
                'height': 10
            }
        }]
    }, {
        id: "m2-178",
        img: "histoire2/178.png",
        clickZones: [{
            'toStep': "m2-184",
            'type': 'oval',
            'pos': {
                'left': 26,
                'top': 82.5,
                'width': 33,
                'height': 13.5
            }
        }, {
            'toStep': "m2-179",
            'type': 'oval',
            'pos': {
                'left': 67,
                'top': 83,
                'width': 32,
                'height': 12.5
            }
        }]
    }, {
        id: "m2-179",
        img: "histoire2/179.png",
        sound: "Bravo.mp3",
        draggableObjects: {
            spawnOnEnter: {
                type: 'farine',
                left: 45,
                top: 60,
                width: 32,
                rotation: 0
            }
        },
        clickZones: [{
            'toStep': "m2-180",
            'type': 'oval',
            'pos': {
                'left': 32,
                'top': 82.5,
                'width': 33,
                'height': 11.5
            }
        }]
    }, {
        id: "m2-180",
        img: "histoire2/180.png",
        ambiance: "i'm yours boum boum.mp3",
        clickZones: [{
            'toStep': "m2-181",
            'type': 'oval',
            'pos': {
                'left': 32,
                'top': 82.5,
                'width': 33,
                'height': 11.5
            }
        }]
    }, {
        id: "m2-181",
        img: "histoire2/181.png",
        clickZones: [{
            'toStep': "m2-175",
            'type': 'arrow',
            'pos': {
                'left': 30,
                'top': 87.5,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }]
    }, {
        id: "m2-184",
        img: "histoire2/184.png",
        clickZones: [{
            'toStep': "m2-185",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 88.5,
                'width': 23.5,
                'height': 9.5
            }
        }]
    }, {
        id: "m2-185",
        img: "histoire2/185.png",
        ambiance: "i'm yours boum boum.mp3",
        clickZones: [{
            'toStep': "m2-186",
            'type': 'oval',
            'pos': {
                'left': 32,
                'top': 82.5,
                'width': 33,
                'height': 11.5
            }
        }]
    }, {
        id: "m2-186",
        img: "histoire2/186.png",
        clickZones: [{
            'toStep': "m2-175",
            'type': 'arrow',
            'pos': {
                'left': 30,
                'top': 87.5,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }]
    }, {
        id: "m2-189",
        img: "histoire2/189.png",
        ambiance: "frigo.mp3",
        locationId: "chambre-zombies",
        clickZones: [{
            'toStep': "m2-171",
            'type': 'arrow',
            'pos': {
                'left': 30,
                'top': 87,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m2-190",
            'type': 'square',
            'pos': {
                'left': 75.5,
                'top': 42,
                'width': 14,
                'height': 16
            }
        }]
    }, {
        id: "m2-190",
        img: "histoire2/190.png",
        ambiance: "frigo.mp3",
        locationId: "chambre-froide",
        clickZones: [{
            'toStep': "m2-189",
            'type': 'arrow',
            'pos': {
                'left': 40,
                'top': 86.5,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m2-191",
            'type': 'square',
            'pos': {
                'left': 6,
                'top': 53.5,
                'width': 29,
                'height': 28
            }
        }, {
            'toStep': "m2-190.2",
            'type': 'square',
            'pos': {
                'left': 59,
                'top': 45,
                'width': 17,
                'height': 21
            }
        }]
    }, {
        id: "m2-190.2",
        img: "histoire2/190.2.png",
        locationId: "chambre-froide",
        clickZones: [{
            'toStep': "m2-192",
            'type': 'oval',
            'pos': {
                'left': 38,
                'top': 74.5,
                'width': 24,
                'height': 11
            }
        }]
    }, {
        id: "m2-191",
        img: "histoire2/191.png",
        ambiance: "frigo.mp3",
        locationId: "chambre-froide",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'oval',
            'pos': {
                'left': 39.5,
                'top': 83,
                'width': 23,
                'height': 8
            }
        }, {
            'toStep': "m2-190",
            'type': 'oval',
            'pos': {
                'left': 73.5,
                'top': 82,
                'width': 20,
                'height': 10
            }
        }]
    }, {
        id: "m2-192",
        img: "histoire2/192.png",
        locationId: "chambre-froide",
        clickZones: [{
            'toStep': "m2-195",
            'type': 'arrow',
            'pos': {
                'left': 40,
                'top': 86.5,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m2-194",
            'type': 'square',
            'pos': {
                'left': 6,
                'top': 53.5,
                'width': 29,
                'height': 28
            }
        }, {
            'toStep': "m2-193",
            'type': 'square',
            'pos': {
                'left': 59,
                'top': 45,
                'width': 17,
                'height': 21
            }
        }]
    }, {
        id: "m2-193",
        img: "histoire2/193.png",
        locationId: "chambre-froide",
        clickZones: [{
            'toStep': "m2-192",
            'type': 'oval',
            'pos': {
                'left': 36,
                'top': 80,
                'width': 25,
                'height': 12
            }
        }]
    }, {
        id: "m2-194",
        img: "histoire2/194.png",
        draggableObjects: {
            spawnOnEnter: {
                type: 'beurre',
                left: 30,
                top: 28,
                width: 32,
                rotation: 0
            }
        },
        clickZones: [{
            'toStep': "m2-192",
            'type': 'arrow',
            'pos': {
                'left': 31.5,
                'top': 82.5,
                'width': 32,
                'height': 12,
                'rotate': 90
            }
        }]
    }, {
        id: "m2-195",
        img: "histoire2/195.png",
        ambiance: "Baston.mp3",
        locationId: "chambre-zombies",
        clickZones: [{
            'toStep': "m2-197",
            'type': 'oval',
            'pos': {
                'left': 24.5,
                'top': 80.5,
                'width': 35,
                'height': 17
            }
        }, {
            'toStep': "m2-196",
            'type': 'oval',
            'pos': {
                'left': 64.5,
                'top': 81,
                'width': 31,
                'height': 15
            }
        }]
    }, {
        id: "m2-196",
        img: "histoire2/196.png",
        clickZones: [{
            'toStep': "m2-171",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88.5,
                'width': 23.5,
                'height': 9.5
            }
        }]
    }, {
        id: "m2-197",
        img: "histoire2/197.png",
        ambiance: "Baston.mp3",
        hideBag: true,
        onInput: {
            placeholder: "",
            fontSize: 55,
            fontFamily: "Digicode, monospace",
            fontWeight: "bold",
            color: "#000000",
            backgroundColor: "transparent",
            textAlign: "center",
            readOnly: true,
            maxLength: 4,
            pos: {
                left: 30,
                top: 38,
                width: 39,
                height: 8
            }
        },
        clickZones: [{
            key: '1',
            toStep: null,
            type: 'square',
            pos: { left: 24.5, top: 55.5, width: 13, height: 6 }
        }, {
            key: '2',
            toStep: null,
            type: 'square',
            pos: { left: 43.5, top: 55.5, width: 13, height: 6 }
        }, {
            key: '3',
            toStep: null,
            type: 'square',
            pos: { left: 62.5, top: 55.5, width: 13, height: 6 }
        }, {
            key: '4',
            toStep: null,
            type: 'square',
            pos: { left: 24.5, top: 65.5, width: 13, height: 6 }
        }, {
            key: '5',
            toStep: null,
            type: 'square',
            pos: { left: 43.5, top: 65.5, width: 13, height: 6 }
        }, {
            key: '6',
            toStep: null,
            type: 'square',
            pos: { left: 62.5, top: 65.5, width: 13, height: 6 }
        }, {
            key: '7',
            toStep: null,
            type: 'square',
            pos: { left: 24.5, top: 75.5, width: 13, height: 6 }
        }, {
            key: '8',
            toStep: null,
            type: 'square',
            pos: { left: 43.5, top: 75.5, width: 13, height: 6 }
        }, {
            key: '9',
            toStep: null,
            type: 'square',
            pos: { left: 62.5, top: 75.5, width: 13, height: 6 }
        }, {
            key: '*',
            toStep: null,
            type: 'square',
            pos: { left: 24.5, top: 85.5, width: 13, height: 6 }
        }, {
            key: '0',
            toStep: null,
            type: 'square',
            pos: { left: 43.5, top: 85.5, width: 13, height: 6 }
        }, {
            key: '#',
            toStep: null,
            type: 'square',
            pos: { left: 62.5, top: 85.5, width: 13, height: 6 }
        }, {
            'toStep': "m2-chargement",
            'type': 'oval',
            'pos': {
                'left': 83,
                'top': 64,
                'width': 12.5,
                'height': 6.5
            }
        }, {
            'toStep': null,
            'key': 'removeDigit',
            'type': 'oval',
            'pos': {
                'left': 83,
                'top': 84,
                'width': 12,
                'height': 6
            }
        }]
    }, {
        id: "m2-chargement",
        img: "common/chargement.png",
        ambiance: "Attente.mp3",
        video: "chargement.mp4",
        playbackRate: 0.3,
        atEndStep: "m2-199",
        hideBag: true,
        clickZones: []
    }, {
        id: "m2-199",
        img: "histoire2/199.png",
        hideBag: true,
        sound: 'fail.mp3',
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 88,
                'width': 23.5,
                'height': 9.5
            }
        }]
    }, {
        id: "m2-202",
        img: "histoire2/202.png",
        ambiance: "Reflexion1.mp3",
        clickZones: [{
            'toStep': "m2-172",
            'type': 'arrow',
            'pos': {
                'left': 40.5,
                'top': 85.5,
                'width': 23,
                'height': 10,
                'rotate': 90
            }
        }, {
            'toStep': "m2-203",
            'type': 'square',
            'pos': {
                'left': 39.5,
                'top': 24,
                'width': 27,
                'height': 20
            }
        }]
    }, {
        id: "m2-203",
        img: "histoire2/203.png",
        ambiance: "Reflexion1.mp3",
        clickZones: [{
            'toStep': "m2-202",
            'type': 'arrow',
            'pos': {
                'left': 39,
                'top': 86.5,
                'width': 23,
                'height': 9.5,
                'rotate': 90
            }
        }, {
            'toStep': "m2-204",
            'type': 'square',
            'pos': {
                'left': 10.5,
                'top': 34,
                'width': 16,
                'height': 20
            }
        }]
    }, {
        id: "m2-204",
        img: "histoire2/204.png",
        ambiance: "Reflexion1.mp3",
        draggableObjects: {
            resetOnEnter: true,
            groups: [{
                type: 'oeuf-rigolo',
                count: 1,
                left: [12, 74],
                top: [67, 77],
                width: 20
            }, {
                type: 'oeuf',
                count: 9,
                left: [54, 76],
                top: [58, 67],
                width: 20
            }, {
                type: 'oeuf',
                count: 12,
                left: [25, 58],
                top: [63, 76],
                width: 20
            }, {
                type: 'oeuf',
                count: 9,
                left: [4, 28],
                top: [69, 81],
                width: 20
            }, {
                type: 'oeuf',
                count: 3,
                left: [5, 17],
                top: [82, 86],
                width: 20
            }, {
                type: 'oeuf',
                count: 3,
                left: [65, 76],
                top: [79, 85],
                width: 20
            }]
        },
        clickZones: [{
            'toStepCondition': (currentGame) => {
                const bagId = currentGame.bagContent?.id;
                const bagObject = currentGame.draggableObjects?.[bagId];

                return bagObject?.type === 'oeuf-rigolo' &&
                    bagObject.inBag && !bagObject.consumed ? "m2-205" : "m2-203";
            },
            'type': 'arrow',
            'pos': {
                'left': 39,
                'top': 86.5,
                'width': 23,
                'height': 9.5,
                'rotate': 90
            }
        }]
    }, {
        id: "m2-205",
        img: "histoire2/205.png",
        ambiance: "Reflexion2.mp3",
        clickZones: [{
            'toStep': "m2-206",
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 13,
                'width': 100,
                'height': 87
            }
        }]
    }, {
        id: "m2-206",
        img: "histoire2/206.png",
        ambiance: "Reflexion2.mp3",
        clickZones: [{
            'toStep': "m2-207",
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 13,
                'width': 100,
                'height': 87
            }
        }]
    }, {
        id: "m2-207",
        img: "histoire2/207.png",
        ambiance: "Reflexion2.mp3",
        clickZones: [{
            'toStep': "m2-208",
            'type': 'oval',
            'pos': {
                'left': 70,
                'top': 84.5,
                'width': 25,
                'height': 10
            }
        }]
    }, {
        id: "m2-208",
        img: "histoire2/208.png",
        ambiance: "Reflexion2.mp3",
        clickZones: [{
            'toStep': "m2-172",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 87.5,
                'width': 23,
                'height': 9.5
            }
        }]
    }, {
        id: "m2-173",
        img: "histoire2/173.png",
        draggableObjects: {
            spawnOnEnter: {
                type: 'lait',
                count: 4,
                width: 32,
                rotation: 0,
                positions: [
                    { left: 69, top: 75 },
                    { left: 73, top: 77 },
                    { left: 60, top: 76 },
                    { left: 63, top: 80 }
                ]
            }
        },
        receptacles: [{
            id: 'ingredient1',
            pos: {
                left: 27,
                top: 49,
                width: 15,
                height: 9
            }
        }, {
            id: 'ingredient2',
            pos: {
                left: 49,
                top: 49,
                width: 15,
                height: 9
            }
        }, {
            id: 'ingredient3',
            pos: {
                left: 71,
                top: 49,
                width: 15,
                height: 9
            }
        }, {
            id: 'ingredient4',
            pos: {
                left: 40,
                top: 60,
                width: 15,
                height: 9
            }
        }, {
            id: 'ingredient5',
            pos: {
                left: 60,
                top: 60,
                width: 15,
                height: 9
            }
        }],
        onReceptaclesComplete: {
            receptacles: [
                'ingredient1',
                'ingredient2',
                'ingredient3',
                'ingredient4',
                'ingredient5'
            ],
            types: [
                'lait',
                'oeuf-rigolo',
                'farine',
                'gwindules',
                'beurre'
            ],
            toStep: 'm2-chargement-pate'
        },
        clickZones: [{
            'toStep': "m2-168",
            'type': 'arrow',
            'pos': {
                'left': 28.5,
                'top': 86,
                'width': 22.5,
                'height': 15.5,
                'rotate': 117
            }
        }, {
            'toStep': "m2-209",
            'type': 'square',
            'pos': {
                'left': 77.5,
                'top': 60.5,
                'width': 13,
                'height': 8
            }
        }, {
            'toStep': "m2-200",
            'type': 'door',
            'pos': {
                'left': 12.5,
                'top': 67.5,
                'width': 15,
                'height': 18,
                'rotate': -90
            }
        }]
    }, {
        id: "m2-209",
        img: "histoire2/209.png",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-173",
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 15,
                'width': 100,
                'height': 85
            }
        }]
    }, {
        id: "m2-200",
        img: "histoire2/200.png",
        hideBag: true,
        sprite: {
            id: 'bouton-invoquer-ingredients',
            left: 26,
            top: 7,
            width: 47,
            condition: () => MarlenBrando.adminMode
        },
        clickZones: [{
            'toStep': "m2-173",
            'type': 'arrow',
            'pos': {
                'left': 34,
                'top': 83.5,
                'width': 27,
                'height': 11,
                'rotate': 90
            }
        }, {
            'toStep': null,
            'type': 'oval',
            'adminOnly': true,
            'fillReceptacles': {
                stepId: 'm2-173'
            },
            'pos': {
                'left': 31,
                'top': 10.5,
                'width': 36,
                'height': 13
            }
        }]
    }, {
        id: "m2-chargement-pate",
        img: "common/chargement.png",
        ambiance: "Attente.mp3",
        video: "chargement.mp4",
        playbackRate: 0.3,
        atEndStep: "m2-210",
        hideBag: true,
        clickZones: []
    }, {
        id: "m2-210",
        img: "histoire2/210.png",
        sound: "epiphanie.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-211",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88.5,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m2-211",
        img: "histoire2/211.png",
        ambiance: "imyoursperecastor.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-212",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 88.5,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m2-212",
        img: "histoire2/212.png",
        ambiance: "imyoursperecastor.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-215",
            'type': 'oval',
            'pos': {
                'left': 9,
                'top': 18,
                'width': 19,
                'height': 10
            }
        }, {
            'toStep': "m2-214",
            'type': 'oval',
            'pos': {
                'left': 9,
                'top': 45,
                'width': 19,
                'height': 11
            }
        }, {
            'toStep': "m2-213",
            'type': 'oval',
            'pos': {
                'left': 8,
                'top': 70,
                'width': 19,
                'height': 11
            }
        }]
    }, {
        id: "m2-213",
        img: "histoire2/213.png",
        ambiance: "imyoursperecastor.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-212",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 89,
                'width': 24.5,
                'height': 9
            }
        }]
    }, {
        id: "m2-214",
        img: "histoire2/214.png",
        ambiance: "imyoursperecastor.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-212",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m2-215",
        img: "histoire2/215.png",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-216",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "m2-216",
        img: "histoire2/216.png",
        sound: "hyper_suspens.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-217",
            'type': 'arrow',
            'pos': {
                'left': 74,
                'top': 89.5,
                'width': 23,
                'height': 8
            }
        }]
    }, {
        id: "m2-217",
        img: "histoire2/217.png",
        sound: "epiphanie.mp3",
        draggableObjects: {
            consumeReceptaclesFrom: "m2-173",
            spawnOnEnter: {
                type: 'gaufre',
                left: 31,
                top: 44,
                width: 40,
                rotation: 0
            }
        },
        onBagDrop: {
            types: ['gaufre'],
            toStep: 'm2-173'
        }
    }, {
        id: "m2-174",
        img: "histoire2/174.png",
        sprite: {
            id: 'gaufre',
            left: 22,
            top: 11.2,
            width: 9,
            condition: () => MarlenBrando.currentGame.trappeUnlocked
        },
        clickZones: [{
            'toStep': "m2-168",
            'type': 'arrow',
            'pos': {
                'left': 36.5,
                'top': 87,
                'width': 22.5,
                'height': 8.5,
                'rotate': 96
            }
        }, {
            'toStepCondition': (currentGame) => currentGame.trappeUnlocked ? "m2-218" : "m2-201",
            'type': 'square',
            'pos': {
                'left': 18,
                'top': 3,
                'width': 68,
                'height': 15
            }
        }]
    }, {
        id: "m2-201",
        img: "histoire2/201.png",
        sprite: {
            id: 'bouton-pondre-gaufre',
            left: 60,
            top: 44,
            width: 39,
            condition: () => MarlenBrando.adminMode
        },
        receptacles: [{
            id: 'serrure',
            request: 'gaufre',
            exchange: null,
            toStep: 'm2-218',
            setFlag: "trappeUnlocked",
            pos: {
                left: 15,
                top: 24,
                width: 15,
                height: 9
            }
        }],
        clickZones: [{
            'toStep': "m2-168",
            'type': 'arrow',
            'pos': {
                'left': 21.5,
                'top': 86,
                'width': 23.5,
                'height': 9.5,
                'rotate': 90
            }
        }, {
            'toStep': null,
            'type': 'oval',
            'adminOnly': true,
            'addObject': {
                id: 'gaufre',
                unique: true,
                left: 40,
                top: 65,
                width: 40
            },
            'pos': {
                'left': 65,
                'top': 47,
                'width': 29,
                'height': 11
            }
        }]
    }, {
        id: "m2-218",
        img: "histoire2/218.png",
        draggableObjects: {
            spawnOnEnter: {
                type: 'millenium-droit',
                unique: true,
                condition: currentGame => !currentGame.milleniumReady,
                recoverOnEnter: true,
                preventSpawnIfInBag: true,
                left: 52,
                top: 36,
                width: 47,
                rotation: 0
            }
        },
        onBagDrop: {
            types: ['millenium-droit'],
            toStep: 'm2-219'
        },
        clickZones: [{
            'toStep': "m2-220",
            'type': 'oval',
            'pos': {
                'left': 62,
                'top': 80.5,
                'width': 33,
                'height': 12
            }
        }, {
            'toStep': "m2-174",
            'type': 'catatract',
            'pos': {
                'left': 27,
                'top': 54,
                'width': 52,
                'height': 23.5,
                'rotate': 360
            }
        }]
    }, {
        id: "m2-219",
        img: "histoire2/219.png",
        sound: "epiphanie.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-218",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m2-220",
        img: "histoire2/220.png",
        sound: "youhou.mp3",
        hideBag: true,
        spriteMove: {
            id: 'marlene-tyrolienne',
            width: 40,
            from: [-5, 15],
            to: [90, 65],
            duration: 2600,
            toStepCondition: (currentGame) => currentGame.milleniumReady ? 'm2-236' : 'm2-221'
        },
        clickZones: []
    }, {
        id: "m2-221",
        img: "histoire2/221.png",
        ambiance: "ambiance-clairière.mp3",
        locationId: "la-plaine",
        clickZones: [{
            'toStepCondition': (currentGame) => currentGame.milleniumLeftCollected ? "reu2-227" : "m2-222",
            'toPathCondition': (currentGame, toStepId) => toStepId == "reu2-227" ? 'reunification2' : null,
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 22.5,
                'height': 9
            }
        }]
    }, {
        id: "m2-222",
        img: "histoire2/222.png",
        ambiance: "ambiance-clairière.mp3",
        clickZones: [{
            'toStep': "m2-223",
            'type': 'arrow',
            'setFlag': 'marleneInLand',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 22.5,
                'height': 9
            }
        }]
    }, {
        id: "m2-223",
        img: "histoire2/223.png",
        ambiance: "ambiance-clairière.mp3",
        clickZones: [{
            'toStep': "m2-224",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 22.5,
                'height': 9
            }
        }]
    }, {
        id: "m2-224",
        img: "histoire2/224.png",
        ambiance: "ambiance-clairière.mp3",
        clickZones: [{
            'toStep': "m2-225",
            'type': 'arrow',
            'pos': {
                'left': 73.5,
                'top': 88.5,
                'width': 23.5,
                'height': 9
            }
        }, {
            'toStep': "zz2-18",
            'path': 'zblugzor2',
            'type': 'oval',
            'pos': {
                'left': 14.5,
                'top': 79,
                'width': 35,
                'height': 11
            }
        }]
    }, {
        id: "m2-225",
        img: "histoire2/225.png",
        ambiance: "ambiance-clairière.mp3",
        clickZones: [{
            'toStep': "m2-226",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 22.5,
                'height': 9
            }
        }]
    }, {
        id: "m2-226",
        img: "histoire2/226.png",
        ambiance: "ambiance-clairière.mp3",
        clickZones: [{
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWinGame2 ? "HEPETT-victoire" : currentGame.YglorgWin ? "HEPETT-losers" : "HEPETT",
            'path': 'HEPETT',
            'type': 'oval',
            'pos': {
                'left': 14.5,
                'top': 73,
                'width': 34,
                'height': 15
            }
        }, {
            'toStep': "m2-222",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 22.5,
                'height': 9
            }
        }]
    }, {
        id: "m2-230",
        img: "histoire2/230.png",
        hideBag: true,
        clickZones: [{
            'toStep': null,
            'type': 'oval',
            'clickMove': true,
            'pos': {
                'left': 34,
                'top': 80,
                'width': 33,
                'height': 12
            }
        }],
        clickMove: {
            id: "marlene-tyrolienne",
            width: 40,
            from: [90, 67],
            to: [10, 25],
            clicks: () => MarlenBrando.adminMode ? 10 : 100,
            decaySpeed: MarlenBrando.adminMode ? 10 / 3 : 100 / 3,
            decayDelay: 400,
            toStep: "m2-218"
        }
    }, {
        id: "m2-236",
        img: "histoire2/236.png",
        ambiance: "ambiance-clairière.mp3",
        locationId: "la-plaine",
        clickZones: [{
            'toStep': "reu2-237",
            'path': 'reunification2',
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }, {
            'toStep': "m2-230",
            'type': 'oval',
            'pos': {
                'left': 33,
                'top': 86.5,
                'width': 27,
                'height': 10
            }
        }]
    }
]