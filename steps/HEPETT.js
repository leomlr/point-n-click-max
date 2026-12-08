MarlenBrando.GamePaths.HEPETT = [
    {
        id: "HEPETT-corridor",
        img: "histoire2/HEPETT corridor.png",
        ambiance: "SLPPE.mp3",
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
        }]
    }, {
        id: "sudoku",
        img: "histoire2/mur-sudoku.png",
        hideBag: true,

        clickZones: [{
            'toStep': null,
            'resetSudoku': true,
            'type': 'oval',
            'pos': {
                'left': 12,
                'top': 85,
                'width': 16,
                'height': 9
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
                [3, 0, 8, 5, 0, 4, 6, 0, 7],
                [0, 4, 0, 0, 8, 0, 0, 2, 0],
                [2, 0, 0, 0, 0, 0, 0, 0, 9],

                [9, 0, 0, 0, 0, 0, 0, 0, 1],
                [4, 0, 0, 0, 5, 0, 0, 0, 6],
                [0, 6, 0, 0, 0, 0, 0, 7, 0],

                [0, 0, 7, 0, 0, 0, 8, 0, 0],
                [0, 0, 0, 9, 0, 1, 0, 0, 0],
                [5, 0, 0, 0, 3, 0, 0, 0, 4]
            ],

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
    },
]