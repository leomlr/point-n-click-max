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
    }, {
        id: "zz2-107",
        img: "histoire2/107.png",
        sprite: {
            id: 'zblugzor',
            left: 2,
            top: 60,
            width: 100
        },
        coverage: {
            target: 'zblugzor',
            objects: ['menthe', 'erable'],
            threshold: 20,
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
            'toStep': "HEPETT-corridor",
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
        sprite: {
            id: 'zblugzor',
            left: 2,
            top: 60,
            width: 100
        },
        coverage: {
            target: 'zblugzor',
            objects: ['menthe', 'erable'],
            threshold: 20,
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
        clickZones: [{
            'toStep': "zz2-113",
            'type': 'square',
            'pos': {
                'left': 52,
                'top': 70,
                'width': 15,
                'height': 13
            }
        }, {
            'toStep': null,
            'type': 'square',
            'pos': {
                'left': 70,
                'top': 82.5,
                'width': 16,
                'height': 7
            }
        }]
    }, {
        id: "zz2-113",
        img: "histoire2/113.png",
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
            'toStep': "HEPETT-corridor",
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
            'toStep': null,
            'type': 'oval',
            'pos': {
                'left': 9,
                'top': 86,
                'width': 20,
                'height': 10
            }
        }, {
            'toStep': null,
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
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 90,
                'width': 23,
                'height': 9
            }
        }]
    }, {
        id: "zz2-122",
        img: "histoire2/122.png",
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
            'toStep': "HEPETT-corridor",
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
        clickZones: [{
            'toStep': null,
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 89,
                'width': 24,
                'height': 9
            }
        }]
    }
]