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
            'type': 'arrow',
            'pos': {
                'left': 73.5,
                'top': 89.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "zz2-19",
        img: "histoire2/19.png",
        sound: "terreur.mp3",
        clickZones: [{
            'toStep': null,
            'type': 'arrow',
            'pos': {
                'left': 75,
                'top': 89.5,
                'width': 23.5,
                'height': 9
            }
        }]
    }
]