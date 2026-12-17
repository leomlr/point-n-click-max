MarlenBrando.GamePaths.reunification1 = [
    {
        id: "zz-199",
        img: "histoire1/199.png",
        ambiance: "Mozart.mp3",
        clickZones: [{
            'toStep': "zz-200",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 24,
                'height': 8
            }
        }]
    }, {
        id: "zz-200",
        img: "histoire1/200.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "zz-fusionner",
            'type': 'oval',
            'pos': {
                'left': 8.5,
                'top': 73,
                'width': 39,
                'height': 14
            }
        }, {
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWin ? "SLPPE-victoire" : "SLPPE",
            'path': 'SLPPE',
            'type': 'oval',
            'pos': {
                'left': 61,
                'top': 71.5,
                'width': 34.5,
                'height': 15
            }
        }]
    }, {
        id: "zz-fusionner",
        img: "histoire1/201.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "zz-202",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 89.5,
                'width': 23.5,
                'height': 8
            }
        }]
    }, {
        id: "zz-202",
        img: "histoire1/202.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "zz-203",
            'type': 'oval',
            'pos': {
                'left': 34,
                'top': 79,
                'width': 26,
                'height': 12.5
            }
        }]
    }, {
        id: "zz-203",
        img: "histoire1/203.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "brandir-frichtefracht",
            'type': 'oval',
            'pos': {
                'left': 6,
                'top': 74,
                'width': 24,
                'height': 8.5
            }
        }, {
            'toStep': "masque-halloween",
            'type': 'oval',
            'pos': {
                'left': 49,
                'top': 79,
                'width': 29,
                'height': 12.5
            }
        }]
    }, {
        id: "masque-halloween",
        img: "histoire1/204.png",
        sound: "fail.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 88,
                'width': 23.5,
                'height': 8
            }
        }]
    }, {
        id: "brandir-frichtefracht",
        img: "histoire1/205.png",
        sound: "epiphanie.mp3",
        clickZones: [{
            'toStep': "zz-206",
            'type': 'arrow',
            'pos': {
                'left': 68,
                'top': 88,
                'width': 23.5,
                'height': 8
            }
        }]
    }, {
        id: "zz-206",
        img: "histoire1/206.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "zz-207",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 90,
                'width': 23.5,
                'height': 8
            }
        }]
    }, {
        id: "zz-207",
        img: "histoire1/207.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "zz-245",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 89,
                'width': 23.5,
                'height': 8
            }
        }]
    }, {
        id: "zz-245",
        img: "histoire1/245.png",
        sound: "epiphanie.mp3",
        isWin: true,
        clickZones: [{
            'toStep': "zz-208",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 87.5,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "zz-208",
        img: "histoire1/208.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz-209",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 88,
                'width': 23,
                'height': 8
            }
        }]
    }, {
        id: "zz-209",
        img: "histoire1/209.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz-72",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 88.5,
                'width': 23.5,
                'height': 8
            }
        }]
    }, {
        id: "zz-72",
        img: "histoire1/72.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "zz-210",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "zz-210",
        img: "histoire1/210.png",
        clickZones: [{
            'toStep': "game-win",
            'type': 'oval',
            'pos': {
                'left': 31,
                'top': 73.5,
                'width': 33.5,
                'height': 15.5
            }
        }]
    }, {
        id: "game-win",
        img: "histoire1/246.png",
        sound: "Bravo.mp3",
        clickZones: [{
            'toStep': "SLPPE-victoire",
            'path': 'SLPPE',
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }
];