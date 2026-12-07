const ZBLUGZOR_2_STEPS = [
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
        id: "zz2-107",
        img: "histoire2/107.png",
        coverage: {
            target: 'zblugzor',
            objects: ['menthe', 'erable'],
            threshold: 70,
            scale: 0.5,
            toStep: 'coco-max'
        },
        clickZones: [{
            'toStep': null,
            'spriteId': 'menthe',
            'type': 'square',
            'extractObject': {
                id: 'menthe',
                width: 15,
                stock: {
                    left: 85,
                    top: 82,
                    width: 120
                }
            }
        }, {
            'toStep': null,
            'spriteId': 'erable',
            'type': 'square',
            'extractObject': {
                id: 'erable',
                width: 15,
                stock: {
                    left: 85,
                    top: 90,
                    width: 120
                }
            }
        }]
    }, {
        id: "coco-max",
        img: "histoire2/coco-max.png",
        sound: "epiphanie.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': null,
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88.5,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "zz2-102",
        img: "histoire2/102.png",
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
            'toStep': "HEPETT-corridor",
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
            'toStep': null,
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
    }
]