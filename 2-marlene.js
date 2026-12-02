const DOWNSTAIR_ARROW = {
    'left': 5,
    'top': 82,
    'width': 45,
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
const MARLENE_2_STEPS = [
    {
        id: "m2-20",
        img: "histoire2/20.png",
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
        clickZones: [{
            'toStep': "m2-26",
            'type': 'arrow',
            'pos': {
                'left': 74,
                'top': 89.5,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m2-26",
        img: "histoire2/26.png",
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
            'toStep': null,
            'type': 'oval',
            'pos': {
                'left': 56,
                'top': 55,
                'width': 39,
                'height': 33
            }
        }]
    }, {
        id: "page-suspens",
        img: "11.png",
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
        clickZones: [{
            'toStep': "m2-35",
            'type': 'square',
            'pos': {
                'left': 6,
                'top': 39,
                'width': 25,
                'height': 10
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
            'toStep': "m2-33",
            'type': 'square',
            'pos': {
                'left': 71,
                'top': 47,
                'width': 24,
                'height': 21
            }
        }]
    }, {
        id: "m2-35",
        img: "histoire2/35.png",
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
        id: "m2-36",
        img: "histoire2/36.png",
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
        id: "m2-37",
        img: "histoire2/37.png",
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
    }, {
        id: "m2-38",
        img: "histoire2/38.png",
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
        id: "m2-39",
        img: "histoire2/39.png",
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
        id: "m2-40",
        img: "histoire2/40.png",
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
        id: "m2-41",
        img: "histoire2/41.png",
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
        id: "m2-42",
        img: "histoire2/42.png",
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
        id: "m2-43",
        img: "histoire2/43.png",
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
        id: "m2-44",
        img: "histoire2/44.png",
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
        id: "m2-45",
        img: "histoire2/45.png",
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
        id: "m2-46",
        img: "histoire2/46.png",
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
        id: "m2-47",
        img: "histoire2/47.png",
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
        id: "m2-48",
        img: "histoire2/48.png",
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
        id: "m2-49",
        img: "histoire2/49.png",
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
        id: "m2-50",
        img: "histoire2/50.png",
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
        id: "m2-29",
        img: "histoire2/29.png",
        clickZones: [{
            'toStep': "m2-28",
            'type': 'arrow',
            'pos': {
                'left': 3.5,
                'top': 89.5,
                'width': 17,
                'height': 8,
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
        clickZones: [{
            'toStep': "m2-28",
            'type': 'arrow',
            'pos': {
                'left': 2.5,
                'top': 87.5,
                'width': 18,
                'height': 9,
                'rotate': 90
            }
        }, {
            'toStep': null,
            'pickUpBag': true,
            'type': 'square',
            'pos': {
                'left': 32.5,
                'top': 40,
                'width': 33,
                'height': 22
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
        clickZones: [{
            'toStep': "m2-28",
            'type': 'arrow',
            'pos': {
                'left': 3.5,
                'top': 87.5,
                'width': 18,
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
        clickZones: [{
            'toStep': "m2-28",
            'type': 'arrow',
            'pos': {
                'left': 3.5,
                'top': 87.5,
                'width': 18,
                'height': 8,
                'rotate': 90
            }
        }]
    }, {
        id: "m2-51",
        img: "histoire2/51.png",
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
            type: 'oval',
            pos: {
                left: 40,
                top: 65,
                width: 20,
                height: 15
            },
            toStep: "m2-33"
        }]
    }
]