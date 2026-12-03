const MARLENE_STEPS = [
    {
        id: "re-marlene",
        img: "histoire1/Re Marlène.png",
        clickZones: [{
            'toStep': null,
            'isRe': true,
            'type': 'arrow',
            'pos': {
                'left': 65.5,
                'top': 86,
                'width': 29,
                'height': 10
            }
        }, {
            'toStep': "SLPPE",
            'path': 'SLPPE',
            'isRe': true,
            'type': 'oval',
            'pos': {
                'left': 11.5,
                'top': 80,
                'width': 19,
                'height': 9.5
            }
        }]
    }, {
        id: "m-9",
        img: "histoire1/9.png",
        ambiance: "Attente.mp3",
        clickZones: [{
            'toStep': "m-14",
            'type': 'arrow',
            'pos': {
                'left': 68,
                'top': 86.5,
                'width': 29,
                'height': 11
            }
        }]
    }, {
        id: "m-14",
        img: "histoire1/14.png",
        ambiance: "Attente.mp3",
        clickZones: [{
            'toStep': "m-15",
            'throwSteps': ["page-suspens"],
            'type': 'arrow',
            'pos': {
                'left': 77,
                'top': 89.5,
                'width': 23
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
        id: "m-15",
        img: "histoire1/15.png",
        sound: "terreur.mp3",
        clickZones: [{
            'toStep': "m-16",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89.5,
                'width': 25,
                'height': 8,
            }
        }]
    }, {
        id: "m-16",
        img: "histoire1/16.png",
        clickZones: [{
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWin ? "SLPPE-victoire" : "SLPPE",
            'path': 'SLPPE',
            'type': 'oval',
            'pos': {
                'left': 32.5,
                'top': 9,
                'width': 44,
                'aspect-ratio': 1.35 / 1
            }
        }, {
            'toStep': "souterrains-poisseuses",
            'type': 'oval',
            'pos': {
                'left': 21.5,
                'top': 59,
                'width': 60,
                'aspect-ratio': 1.35 / 1
            }
        }]
    }, {
        id: "souterrains-poisseuses",
        img: "histoire1/90.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-91",
            'type': 'arrow',
            'pos': {
                'left': 70,
                'top': 88.5,
                'width': 23.5,
                'height': 8,
            }
        }]
    }, {
        id: "m-91",
        img: "histoire1/91.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-92",
            'type': 'arrow',
            'pos': {
                'left': 70,
                'top': 88.5,
                'width': 23.5,
                'height': 8
            }
        }]
    }, {
        id: "m-92",
        img: "histoire1/92.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-93",
            'type': 'arrow',
            'pos': {
                'left': 69,
                'top': 86.5,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-93",
        img: "histoire1/93.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-102",
            'type': 'arrow',
            'pos': {
                'left': 57,
                'top': 86,
                'width': 33,
                'height': 12
            }
        }, {
            'toStep': "m-94",
            'type': 'arrow',
            'pos': {
                'left': 5,
                'top': 81,
                'width': 29,
                'height': 12,
                'rotate': -90
            }
        }]
    }, {
        id: "m-102",
        img: "histoire1/102.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-93",
            'type': 'arrow',
            'pos': {
                'left': 4.5,
                'top': 85.5,
                'width': 24,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-228",
            'type': 'arrow',
            'pos': {
                'left': 69.5,
                'top': 86.5,
                'width': 27.5,
                'height': 8.5,
                'rotate': -90
            }
        }]
    }, {
        id: "m-103",
        img: "histoire1/103.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-103",
            'throwSteps': ["m-104"],
            'type': 'oval',
            'pos': {
                'left': 8.5,
                'top': 68,
                'width': 22,
                'height': 9
            }
        }, {
            'toStep': "crier-fort",
            'type': 'oval',
            'pos': {
                'left': 53,
                'top': 75.5,
                'width': 34,
                'aspect-ratio': 1.5 / 1
            }
        }, {
            'toStep': "m-237",
            'type': 'arrow',
            'pos': {
                'left': 4.5,
                'top': 86.5,
                'width': 24,
                'height': 8.5,
                'rotate': 90
            }
        }]
    }, {
        id: "m-104",
        img: "histoire1/104.png",
        isThrowStep: true,
        clickZones: [{
            'toStep': null,
            'type': 'arrow',
            'pos': {
                'left': 11,
                'top': 85.5,
                'width': 31,
                'height': 11.5,
                'rotate': 180
            }
        }]
    }, {
        id: "crier-fort",
        img: "histoire1/105.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-106",
            'type': 'arrow',
            'pos': {
                'left': 4,
                'top': 86.5,
                'width': 31,
                'height': 11,
                'rotate': 180
            }
        }]
    }, {
        id: "m-106",
        img: "histoire1/106.png",
        ambiance: "Bougie.mp3",
        isSaveStep: true,
        clickZones: [{
            'toStep': "m-107",
            'type': 'oval',
            'pos': {
                'left': 40,
                'top': 82,
                'width': 21,
                'height': 10
            }
        }]
    }, {
        id: "m-107",
        img: "histoire1/107.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-108",
            'type': 'oval',
            'pos': {
                'left': 63,
                'top': 83,
                'width': 23,
                'height': 9
            }
        }]
    }, {
        id: "m-108",
        img: "histoire1/108.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-110",
            'type': 'oval',
            'pos': {
                'left': 16.5,
                'top': 84,
                'width': 23.5,
                'height': 8.5
            }
        }, {
            'toStep': "m-109",
            'type': 'oval',
            'pos': {
                'left': 62,
                'top': 83.5,
                'width': 21,
                'height': 9.5
            }
        }]
    }, {
        id: "m-109",
        img: "histoire1/109.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-111",
            'type': 'oval',
            'pos': {
                'left': 30,
                'top': 83,
                'width': 24,
                'height': 8.5
            }
        }]
    }, {
        id: "m-110",
        img: "histoire1/110.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-111",
            'type': 'oval',
            'pos': {
                'left': 30,
                'top': 83,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m-111",
        img: "histoire1/111.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-112",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 87.5,
                'width': 24,
                'height': 8
            }
        }]
    }, {
        id: "m-112",
        img: "histoire1/112.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "non-je-reste",
            'type': 'oval',
            'pos': {
                'left': 10.5,
                'top': 77.5,
                'width': 33,
                'height': 14.5
            }
        }, {
            'toStep': "daccord-je-suis",
            'type': 'oval',
            'pos': {
                'left': 57.5,
                'top': 81,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "daccord-je-suis",
        img: "histoire1/117.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "suivre-individu",
            'type': 'oval',
            'pos': {
                'left': 11,
                'top': 76.5,
                'width': 32,
                'height': 14.5
            }
        }, {
            'toStep': "direction-bruit",
            'type': 'oval',
            'pos': {
                'left': 57,
                'top': 80,
                'width': 30,
                'height': 10.5
            }
        }]
    }, {
        id: "direction-bruit",
        img: "histoire1/118.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "m-119",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 89.5,
                'width': 23,
                'height': 8
            }
        }]
    }, {
        id: "m-119",
        img: "histoire1/119.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "affront-QQR",
            'type': 'oval',
            'pos': {
                'left': 11,
                'top': 3,
                'width': 58,
                'aspect-ratio': 1.6 / 1
            }
        }, {
            'toStep': "affront-QQR",
            'type': 'oval',
            'pos': {
                'left': 55,
                'top': 34,
                'width': 42,
                'aspect-ratio': 1.2 / 1
            }
        }, {
            'toStep': "affront-QQR",
            'type': 'oval',
            'pos': {
                'left': 11,
                'top': 38,
                'width': 29.5,
                'aspect-ratio': 1.5 / 1
            }
        }, {
            'toStep': "affront-QQR",
            'type': 'oval',
            'pos': {
                'left': 6,
                'top': 60,
                'width': 58,
                'height': 26
            }
        }]
    }, {
        id: "non-je-reste",
        img: "histoire1/113.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-114",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88.5,
                'width': 24.5,
                'height': 8
            }
        }]
    }, {
        id: "m-114",
        img: "histoire1/114.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-115",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 89,
                'width': 23.5,
                'height': 8
            }
        }]
    }, {
        id: "m-115",
        img: "histoire1/115.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "affront-QQR",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 89,
                'width': 23,
                'height': 8
            }
        }]
    }, {
        id: "affront-QQR",
        img: "histoire1/116.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 69.5,
                'top': 88,
                'width': 24,
                'height': 8
            }
        }]
    }, {
        id: "suivre-individu",
        img: "histoire1/120.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "course-poursuite",
            'type': 'oval',
            'pos': {
                'left': 33,
                'top': 83,
                'width': 26,
                'height': 9
            }
        }]
    }, {
        id: "course-poursuite",
        video: "QQR course poursuite.mp4",
        playbackRate: 1,
        atEndStep: 'm-121'
    }, {
        id: "m-121",
        img: "histoire1/121.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "rentrer-chatiere",
            'type': 'arrow',
            'pos': {
                'left': 2,
                'top': 77,
                'width': 40,
                'height': 16,
                'rotate': -90
            }
        }, {
            'toStep': "continuer-fuir",
            'type': 'arrow',
            'pos': {
                'left': 51,
                'top': 82,
                'width': 39,
                'height': 14
            }
        }]
    }, {
        id: "continuer-fuir",
        img: "histoire1/122.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "m-123",
            'type': 'arrow',
            'pos': {
                'left': 70,
                'top': 88,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m-123",
        img: "histoire1/123.png",
        sound: "Bravo.mp3",
        clickZones: [{
            'toStep': "TROP-TARD",
            'path': 'troptard',
            'type': 'square',
            'pos': {
                'left': 48.5,
                'top': 34,
                'width': 11,
                'height': 11.5
            }
        }]
    }, {
        id: "m-94",
        img: "histoire1/94.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-93",
            'type': 'arrow',
            'pos': {
                'left': 5.5,
                'top': 84,
                'width': 24,
                'height': 10,
                'rotate': 90
            }
        }, {
            'toStep': "m-95",
            'type': 'arrow',
            'pos': {
                'left': 61.5,
                'top': 83,
                'width': 28,
                'height': 11,
                'rotate': -90
            }
        }]
    }, {
        id: "m-95",
        img: "histoire1/95.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-94",
            'type': 'arrow',
            'pos': {
                'left': 2.5,
                'top': 85,
                'width': 24,
                'height': 9.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-96",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 54.5,
                'width': 30,
                'height': 11,
                'rotate': -90
            }
        }]
    }, {
        id: "m-96",
        img: "histoire1/96.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-95",
            'type': 'arrow',
            'pos': {
                'left': 2,
                'top': 86,
                'width': 23.5,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-97",
            'type': 'arrow',
            'pos': {
                'left': 74.5,
                'top': 53.5,
                'width': 28,
                'height': 12.5,
                'rotate': -90
            }
        }]
    }, {
        id: "m-97",
        img: "histoire1/97.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-96",
            'type': 'arrow',
            'pos': {
                'left': 3,
                'top': 86,
                'width': 23.5,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-98",
            'type': 'arrow',
            'pos': {
                'left': 74.5,
                'top': 85,
                'width': 29,
                'height': 12.5,
                'rotate': -90
            }
        }]
    }, {
        id: "m-98",
        img: "histoire1/98.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-99",
            'type': 'arrow',
            'pos': {
                'left': 10,
                'top': 82,
                'width': 28,
                'height': 10,
                'rotate': 180
            }
        }, {
            'toStep': "m-97",
            'type': 'arrow',
            'pos': {
                'left': 42,
                'top': 84.5,
                'width': 26,
                'height': 9.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-101",
            'type': 'arrow',
            'pos': {
                'left': 66.5,
                'top': 81.5,
                'width': 30,
                'height': 11,
                'rotate': -90
            }
        }]
    }, {
        id: "m-99",
        img: "histoire1/99.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-98",
            'type': 'arrow',
            'pos': {
                'left': -1,
                'top': 86.5,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-100",
            'type': 'arrow',
            'pos': {
                'left': 74.5,
                'top': 53.5,
                'width': 28,
                'height': 12.5,
                'rotate': -90
            }
        }]
    }, {
        id: "m-100",
        img: "histoire1/100.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-99",
            'type': 'arrow',
            'pos': {
                'left': -1,
                'top': 87,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "catatract-249",
            'type': 'catatract',
            'pos': {
                'left': 10,
                'top': 64,
                'width': 24,
                'height': 13,
                'rotate': 90
            }
        }]
    }, {
        id: "m-101",
        img: "histoire1/101.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-98",
            'type': 'arrow',
            'pos': {
                'left': 0.5,
                'top': 86,
                'width': 24,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-124",
            'type': 'arrow',
            'pos': {
                'left': 63,
                'top': 83.5,
                'width': 29.5,
                'height': 11,
                'rotate': -90
            }
        }]
    }, {
        id: "m-124",
        img: "histoire1/124.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-125",
            'type': 'arrow',
            'pos': {
                'left': 5,
                'top': 85.5,
                'width': 31.5,
                'height': 11,
                'rotate': 180
            }
        }, {
            'toStep': "m-101",
            'type': 'arrow',
            'pos': {
                'left': 36,
                'top': 86,
                'width': 26,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-238",
            'type': 'square',
            'pos': {
                'left': 65,
                'top': 83,
                'width': 32,
                'height': 7
            }
        }]
    }, {
        id: "m-125",
        img: "histoire1/125.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-126",
            'type': 'arrow',
            'pos': {
                'left': 0.5,
                'top': 84,
                'width': 33.5,
                'height': 12
            }
        }, {
            'toStep': "m-124",
            'type': 'arrow',
            'pos': {
                'left': 36.5,
                'top': 86.5,
                'width': 23.5,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-240",
            'type': 'arrow',
            'pos': {
                'left': 60.5,
                'top': 83,
                'width': 40,
                'height': 15,
                'rotate': 180
            }
        }]
    }, {
        id: "m-126",
        img: "histoire1/126.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-125",
            'type': 'arrow',
            'pos': {
                'left': 1.5,
                'top': 86.5,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-127",
            'type': 'arrow',
            'pos': {
                'left': 70,
                'top': 88,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m-127",
        img: "histoire1/127.png",
        ambiance: "dnb_club_marlene2.mp3",
        clickZones: [{
            'toStep': "m-126",
            'type': 'arrow',
            'pos': {
                'left': 0,
                'top': 86,
                'width': 26,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-128",
            'type': 'oval',
            'pos': {
                'left': 34.5,
                'top': 84.5,
                'width': 26,
                'height': 11
            }
        }]
    }, {
        id: "m-128",
        img: "histoire1/128.png",
        ambiance: "dnb_club_marlene2.mp3",
        clickZones: [{
            'toStep': "m-129",
            'type': 'arrow',
            'pos': {
                'left': 70,
                'top': 86,
                'width': 29,
                'height': 10.5,
                'rotate': -90
            }
        }]
    }, {
        id: "m-129",
        img: "histoire1/129.png",
        ambiance: "dnb_club_marlene2.mp3",
        clickZones: [{
            'toStep': "m-130",
            'type': 'arrow',
            'pos': {
                'left': 70,
                'top': 86,
                'width': 29,
                'height': 10.5,
                'rotate': -90
            }
        }]
    }, {
        id: "m-130",
        img: "histoire1/130.png",
        ambiance: "dnb_club_marlene2.mp3",
        clickZones: [{
            'toStep': "aller-lidl",
            'type': 'oval',
            'pos': {
                'left': 7.5,
                'top': 82,
                'width': 28,
                'height': 11
            }
        }, {
            'toStep': "m-134",
            'throwSteps': ["page-suspens", "page-suspens-bis"],
            'type': 'oval',
            'pos': {
                'left': 63,
                'top': 76,
                'width': 32,
                'height': 14.5
            }
        }]
    }, {
        id: "aller-lidl",
        img: "histoire1/131.png",
        clickZones: [{
            'toStep': "m-132",
            'type': 'arrow',
            'pos': {
                'left': 65,
                'top': 82,
                'width': 39,
                'height': 15,
                'rotate': -90
            }
        }]
    }, {
        id: "m-132",
        img: "histoire1/132.png",
        clickZones: [{
            'toStep': "m-132-5",
            'type': 'oval',
            'pos': {
                'left': 9,
                'top': 78.5,
                'width': 35,
                'height': 13
            }
        }, {
            'toStep': "m-132-5",
            'type': 'oval',
            'pos': {
                'left': 54,
                'top': 76,
                'width': 34,
                'height': 14.5
            }
        }]
    }, {
        id: "m-132-5",
        img: "histoire1/132,5.png",
        clickZones: [{
            'toStep': "m-133",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88.5,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m-133",
        img: "histoire1/133.png",
        ambiance: "dnb_club_marlene2.mp3",
        clickZones: [{
            'toStep': "m-134",
            'throwSteps': ["page-suspens", "page-suspens-bis"],
            'type': 'oval',
            'pos': {
                'left': 63.5,
                'top': 76,
                'width': 31,
                'height': 15
            }
        }]
    }, {
        id: "m-134",
        img: "histoire1/134.png",
        ambiance: "dnb_club_marlene3.mp3",
        clickZones: [{
            'toStep': "aller-bar",
            'type': 'oval',
            'pos': {
                'left': 9,
                'top': 80,
                'width': 34,
                'height': 12
            }
        }, {
            'toStep': "rester-danser",
            'type': 'oval',
            'pos': {
                'left': 70,
                'top': 85,
                'width': 17,
                'height': 7.5
            }
        }]
    }, {
        id: "rester-danser",
        img: "histoire1/135.png",
        ambiance: "dnb_club_marlene3.mp3",
        clickZones: [{
            'toStep': "marlene-danse",
            'type': 'oval',
            'pos': {
                'left': 32.5,
                'top': 78.5,
                'width': 35,
                'height': 13
            }
        }]
    }, {
        id: "aller-bar",
        img: "histoire1/138.png",
        ambiance: "ambiance_bar.mp3",
        clickZones: [{
            'toStep': "m-139",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88.5,
                'width': 23,
                'height': 9
            }
        }]
    }, {
        id: "marlene-danse",
        img: "histoire1/136.png",
        ambiance: "dnb_club_marlene.mp3",
        gif: [{
            src: "histoire1/danse marlène.gif",
            class: "danse-marlene"
        }],
        clickZones: [{
            'toStep': "m-137",
            'type': 'arrow',
            'pos': {
                'left': 70.5,
                'top': 88,
                'width': 25,
                'height': 9
            }
        }]
    }, {
        id: "m-137",
        img: "histoire1/137.png",
        ambiance: "dnb_club_marlene.mp3",
        gif: [{
            src: "histoire1/danse marlène.gif",
            class: "danse-marlene-2"
        }],
        clickZones: [{
            'toStep': "m-211",
            'type': 'oval',
            'pos': {
                'left': 60.5,
                'top': 9.5,
                'width': 26,
                'height': 12
            }
        }]
    }, {
        id: "m-139",
        img: "histoire1/139.png",
        sound: "epiphanie.mp3",
        clickZones: [{
            'toStep': "m-140",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88.5,
                'width': 24,
                'height': 9
            }
        }]
    }, {
        id: "m-140",
        img: "histoire1/140.png",
        ambiance: "ambiance_bar.mp3",
        clickZones: [{
            'toStep': "oubliettes",
            'path': 'game-over',
            'type': 'oval',
            'pos': {
                'left': 4,
                'top': 82,
                'width': 32,
                'height': 13
            }
        }, {
            'toStep': "defier-flechettes",
            'type': 'oval',
            'pos': {
                'left': 63,
                'top': 82,
                'width': 29,
                'height': 12.5
            }
        }]
    }, {
        id: "defier-flechettes",
        img: "histoire1/141.png",
        ambiance: "ambiance_bar.mp3",
        clickZones: [{
            'toStep': "m-142",
            'type': 'arrow',
            'pos': {
                'left': 67,
                'top': 87.5,
                'width': 29.5,
                'height': 11
            }
        }]
    }, {
        id: "m-142",
        img: "histoire1/142.png",
        ambiance: "ambiance_bar.mp3",
        clickZones: [{
            'toStep': null,
            'randomSteps': ["m-143", "m-144", "m-145"],
            'type': 'oval',
            'pos': {
                'left': 60.5,
                'top': 77,
                'width': 34.5,
                'height': 16
            }
        }]
    }, {
        id: "m-143",
        img: "histoire1/143.png",
        ambiance: "ambiance_bar.mp3",
        clickZones: [{
            'toStep': "m-148",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 87.5,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "m-148",
        img: "histoire1/148.png",
        ambiance: "ambiance_bar.mp3",
        clickZones: [{
            'toStep': "m-149",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 88,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "m-149",
        img: "histoire1/149.png",
        ambiance: "ambiance_bar.mp3",
        clickZones: [{
            'toStep': "m-147",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-144",
        img: "histoire1/144.png",
        ambiance: "ambiance_bar.mp3",
        clickZones: [{
            'toStep': "m-150",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 87.5,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "m-150",
        img: "histoire1/150.png",
        ambiance: "ambiance_bar.mp3",
        clickZones: [{
            'toStep': "m-151",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 87.5,
                'width': 23,
                'height': 9.5
            }
        }]
    }, {
        id: "m-151",
        img: "histoire1/151.png",
        ambiance: "ambiance_bar.mp3",
        clickZones: [{
            'toStep': "m-147",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 24,
                'height': 8.5
            }
        }]
    }, {
        id: "m-145",
        img: "histoire1/145.png",
        ambiance: "ambiance_bar.mp3",
        clickZones: [{
            'toStep': "m-146",
            'type': 'arrow',
            'pos': {
                'left': 68,
                'top': 86,
                'width': 24,
                'height': 8.5
            }
        }]
    }, {
        id: "m-146",
        img: "histoire1/146.png",
        ambiance: "ambiance_bar.mp3",
        clickZones: [{
            'toStep': "m-147",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 24,
                'height': 8.5
            }
        }]
    }, {
        id: "m-147",
        img: "histoire1/147.png",
        ambiance: "ambiance_bar.mp3",
        clickZones: [{
            'toStep': "m-152",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88.5,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-152",
        img: "histoire1/152.png",
        ambiance: "dechirax.mp3",
        clickZones: [{
            'toStep': "m-153",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 24,
                'height': 8.5
            }
        }]
    }, {
        id: "m-153",
        img: "histoire1/153.png",
        ambiance: "dechirax.mp3",
        clickZones: [{
            'toStep': "m-154",
            'type': 'arrow',
            'pos': {
                'left': 75,
                'top': 87,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "m-154",
        img: "histoire1/154.png",
        ambiance: "dechirax.mp3",
        clickZones: [{
            'toStep': "m-155",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 88,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "m-155",
        img: "histoire1/155.png",
        ambiance: "dechirax.mp3",
        clickZones: [{
            'toStep': "m-156",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 88,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "m-156",
        img: "histoire1/156.png",
        ambiance: "dechirax.mp3",
        clickZones: [{
            'toStep': "m-157",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 88,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "m-157",
        img: "histoire1/157.png",
        clickZones: [{
            'toStep': "m-158",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "m-158",
        img: "histoire1/158.png",
        sound: "suspens.mp3",
        clickZones: [{
            'toStep': "terreur-QQR",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "m-159",
        img: "histoire1/159.png",
        sound: "suspens.mp3",
        clickZones: [{
            'toStep': "terreur-QQR",
            'type': 'arrow',
            'pos': {
                'left': 34,
                'top': 89.5,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "rentrer-chatiere",
        img: "histoire1/160.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "affront-QQR",
            'type': 'oval',
            'pos': {
                'left': 9,
                'top': 78,
                'width': 28,
                'height': 12.5
            }
        }, {
            'toStep': "sortir-grotte",
            'type': 'oval',
            'pos': {
                'left': 61,
                'top': 82,
                'width': 28.5,
                'height': 9
            }
        }]
    }, {
        id: "sortir-grotte",
        img: "histoire1/161.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "terreur-QQR",
            'throwSteps': ["page-suspens-bis"],
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "terreur-QQR",
        img: "histoire1/162.png",
        ambiance: "Baston.mp3",
        gif: [{
            src: "histoire1/QQR_leo.gif",
            class: "QQR-0"
        }],
        clickZones: [{
            'toStep': "m-163",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "m-163",
        img: "histoire1/163.png",
        sound: "Reflexion1.mp3",
        clickZones: [{
            'toStep': "m-164",
            'type': 'oval',
            'pos': {
                'left': 76.5,
                'top': 15,
                'width': 15,
                'height': 7
            }
        }]
    }, {
        id: "m-164",
        img: "histoire1/164.png",
        sound: "Reflexion1.mp3",
        clickZones: [{
            'toStep': "bombe-atomique",
            'type': 'square',
            'pos': {
                'left': 9,
                'top': 23.5,
                'width': 27,
                'height': 19
            }
        }, {
            'toStep': "construire-catapulte",
            'type': 'square',
            'pos': {
                'left': 63,
                'top': 50.5,
                'width': 27,
                'height': 19
            }
        }, {
            'toStep': "m-164",
            'throwSteps': ["m-104"],
            'type': 'square',
            'pos': {
                'left': 8,
                'top': 75.5,
                'width': 27,
                'height': 19
            }
        }]
    }, {
        id: "construire-catapulte",
        img: "histoire1/165.png",
        sound: "epiphanie.mp3",
        clickZones: [{
            'toStep': "m-171",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 88.5,
                'width': 23.5,
                'height': 8
            }
        }]
    }, {
        id: "bombe-atomique",
        img: "histoire1/166.png",
        sound: "epiphanie.mp3",
        clickZones: [{
            'toStep': "m-167",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 88.5,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-167",
        img: "histoire1/167.png",
        sound: "Reflexion2.mp3",
        clickZones: [{
            'toStep': "m-168",
            'type': 'square',
            'pos': {
                'left': 20.5,
                'top': 59,
                'width': 17,
                'height': 30
            }
        }, {
            'toStep': "construire-catapulte",
            'type': 'square',
            'pos': {
                'left': 44.5,
                'top': 68.5,
                'width': 42,
                'height': 18
            }
        }]
    }, {
        id: "m-168",
        img: "histoire1/168.png",
        sound: "Reflexion2.mp3",
        clickZones: [{
            'toStep': "oui-appuyer",
            'throwSteps': ["page-suspens"],
            'type': 'oval',
            'pos': {
                'left': 9,
                'top': 66.5,
                'width': 31,
                'height': 17
            }
        }, {
            'toStep': "construire-catapulte",
            'type': 'oval',
            'pos': {
                'left': 59,
                'top': 67,
                'width': 31,
                'height': 17
            }
        }]
    }, {
        id: "oui-appuyer",
        img: "histoire1/169.png",
        sound: "terreur.mp3",
        clickZones: [{
            'toStep': "m-170",
            'type': 'square',
            'pos': {
                'left': 81,
                'top': 89.5,
                'width': 14,
                'height': 8,
                'rotate': -45
            }
        }]
    }, {
        id: "m-170",
        img: "histoire1/170.png",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 88,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-171",
        img: "histoire1/171.png",
        ambiance: "Baston.mp3",
        gif: [{
            src: "histoire1/QQR_leo.gif",
            class: "QQR-1"
        }],
        clickZones: [{
            'toStep': "tirer-avec-catapulte",
            'throwSteps': ["page-suspens"],
            'type': 'oval',
            'pos': {
                'left': 13,
                'top': 85,
                'width': 24,
                'height': 9
            }
        }, {
            'toStep': "affront-QQR",
            'type': 'oval',
            'pos': {
                'left': 62,
                'top': 81,
                'width': 28,
                'height': 12.5

            }
        }]
    }, {
        id: "tirer-avec-catapulte",
        img: "histoire1/172.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "faire-rien",
            'type': 'oval',
            'pos': {
                'left': 8.5,
                'top': 25.5,
                'width': 41,
                'height': 22
            }
        }, {
            'toStep': "oubliettes",
            'path': 'game-over',
            'type': 'oval',
            'pos': {
                'left': 50.5,
                'top': 55,
                'width': 39,
                'height': 22
            }
        }]
    }, {
        id: "faire-rien",
        img: "histoire1/173.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "m-174",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 88,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-174",
        img: "histoire1/174.png",
        ambiance: "Baston.mp3",
        gif: [{
            src: "histoire1/QQR_leo.gif",
            class: "QQR-2"
        }],
        clickZones: [{
            'toStep': "m-175",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 88,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-175",
        img: "histoire1/175.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "m-176",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 86.5,
                'width': 24,
                'height': 8.5
            }
        }]
    }, {
        id: "m-176",
        img: "histoire1/176.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "m-177",
            'type': 'arrow',
            'pos': {
                'left': 74.5,
                'top': 90,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "m-177",
        img: "histoire1/177.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "m-chargement",
            'throwSteps': ["page-suspens", "page-suspens-bis"],
            'type': 'arrow',
            'pos': {
                'left': 74.5,
                'top': 90,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "m-chargement",
        img: "histoire1/178.png",
        ambiance: "Attente.mp3",
        video: "chargement.mp4",
        playbackRate: 0.3,
        atEndStep: "m-179",
        clickZones: []
    }, {
        id: "m-179",
        img: "histoire1/179.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "m-180",
            'type': 'arrow',
            'pos': {
                'left': 74.5,
                'top': 90,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "m-180",
        img: "histoire1/180.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "m-181",
            'type': 'oval',
            'pos': {
                'left': 77,
                'top': 86,
                'width': 18,
                'height': 8.5
            }
        }]
    }, {
        id: "m-181",
        img: "histoire1/181.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "m-182",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 88.5,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-182",
        img: "histoire1/182.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "m-183",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 88.5,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-183",
        img: "histoire1/183.png",
        ambiance: "emotion.mp3",
        clickZones: [{
            'toStep': "m-184",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 88.5,
                'width': 24,
                'height': 8.5
            }
        }]
    }, {
        id: "m-184",
        img: "histoire1/184.png",
        clickZones: [{
            'toStep': "m-185",
            'type': 'oval',
            'pos': {
                'left': 15,
                'top': 75,
                'width': 69,
                'height': 18
            }
        }]
    }, {
        id: "m-185",
        img: "histoire1/185.png",
        sound: "Bravo.mp3",
        clickZones: [{
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWin ? "SLPPE-victoire" : "SLPPE",
            'path': 'SLPPE',
            'type': 'oval',
            'pos': {
                'left': 9.5,
                'top': 74.5,
                'width': 35,
                'height': 15
            }
        }, {
            'toStep': "reflechir",
            'type': 'oval',
            'pos': {
                'left': 58,
                'top': 77.5,
                'width': 35,
                'height': 12.5
            }
        }]
    }, {
        id: "reflechir",
        img: "histoire1/186.png",
        clickZones: [{
            'toStep': "m-188",
            'throwSteps': ["m-187"],
            'type': 'oval',
            'pos': {
                'left': 6,
                'top': 74,
                'width': 35,
                'height': 15
            }
        }, {
            'toStep': "partir-multi-catapulte",
            'type': 'oval',
            'pos': {
                'left': 54,
                'top': 75.5,
                'width': 35,
                'height': 12.5
            }
        }]
    }, {
        id: "m-187",
        img: "histoire1/187.png",
        isThrowStep: true,
        clickZones: [{
            'toStep': null,
            'type': 'arrow',
            'pos': {
                'left': 74,
                'top': 89,
                'width': 23,
                'height': 8.5
            }
        }]
    }, {
        id: "m-188",
        img: "histoire1/188.png",
        sound: "usine_de_recyclage.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 74,
                'top': 89.5,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "partir-multi-catapulte",
        img: "histoire1/189.png",
        ambiance: "Attente.mp3",
        clickZones: [{
            'toStep': "fabrique-de-catapultes",
            'type': 'arrow',
            'pos': {
                'left': 68,
                'top': 88.5,
                'width': 28.5,
                'height': 10
            }
        }]
    }, {
        id: "fabrique-de-catapultes",
        img: "histoire1/190.png",
        ambiance: "Attente.mp3",
        clickZones: [{
            'toStep': null,
            'type': 'oval',
            'toStepCondition': (currentGame) => currentGame.catapultes === 54 ? "m-196" : "m-191",
            'throwSteps': {
                "m-196": ["m-192"],
                "m-191": null
            },
            'pos': {
                'left': 56,
                'top': 73.5,
                'width': 34.5,
                'height': 14
            }
        }, {
            'toStep': null,
            'type': 'oval',
            'manageCatapultes': (i) => i += 1,
            'pos': {
                'left': 10,
                'top': 66,
                'width': 26,
                'height': 8.5
            }
        }, {
            'toStep': null,
            'type': 'oval',
            'manageCatapultes': (i) => i -= 1,
            'pos': {
                'left': 10,
                'top': 83.5,
                'width': 26,
                'height': 8.5
            }
        }]
    }, {
        id: "m-191",
        img: "histoire1/191.png",
        ambiance: "Attente.mp3",
        clickZones: [{
            'toStep': "fabrique-de-catapultes-2",
            'type': 'square',
            'pos': {
                'left': 4,
                'top': 86.5,
                'width': 36.5,
                'height': 9
            }
        }, {
            'toStep': "m-188",
            'throwSteps': ["m-187"],
            'type': 'square',
            'pos': {
                'left': 46,
                'top': 84.5,
                'width': 49.5,
                'height': 12
            }
        }]
    }, {
        id: "fabrique-de-catapultes-2",
        img: "histoire1/193.png",
        ambiance: "Attente.mp3",
        clickZones: [{
            'toStep': null,
            'type': 'oval',
            'toStepCondition': (currentGame) => currentGame.catapultes === 54 ? "m-196" : "m-194",
            'throwSteps': {
                "m-196": ["m-192"],
                "m-194": ["m-192", "m-187"]
            },
            'pos': {
                'left': 58.5,
                'top': 73,
                'width': 34,
                'height': 15
            }
        }, {
            'toStep': null,
            'type': 'oval',
            'manageCatapultes': (i) => i += 1,
            'pos': {
                'left': 11,
                'top': 65,
                'width': 26,
                'height': 8.5
            }
        }, {
            'toStep': null,
            'type': 'oval',
            'manageCatapultes': (i) => i -= 1,
            'pos': {
                'left': 11,
                'top': 82.5,
                'width': 27,
                'height': 8.5
            }
        }]
    }, {
        id: "m-192",
        img: "histoire1/192.png",
        sound: "Bravo.mp3",
        isThrowStep: true,
        clickZones: [{
            'toStep': null,
            'type': 'square',
            'pos': {
                'left': 47,
                'top': 84,
                'width': 49,
                'height': 12
            }
        }]
    }, {
        id: "m-194",
        img: "histoire1/194.png",
        sound: "epiphanie.mp3",
        clickZones: [{
            'toStep': "m-188",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 88.5,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-196",
        img: "histoire1/196.png",
        clickZones: [{
            'toStep': "m-198",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 89,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-198",
        img: "histoire1/198.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "zz-199",
            'path': 'Zblugzor',
            'type': 'arrow',
            'pos': {
                'left': 73.5,
                'top': 19,
                'width': 24,
                'height': 8.5
            }
        }]
    }, {
        id: "m-211",
        img: "histoire1/211.png",
        ambiance: "dnb_club_marlene.mp3",
        clickZones: [{
            'toStep': "m-212",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 22,
                'width': 24.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-212",
        img: "histoire1/212.png",
        ambiance: "dnb_club_marlene.mp3",
        gif: [{
            src: "histoire1/danse marlène.gif",
            class: "danse-marlene-2"
        }],
        clickZones: [{
            'toStep': "m-213",
            'type': 'arrow',
            'pos': {
                'left': 70,
                'top': 12,
                'width': 24.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-213",
        img: "histoire1/213.png",
        ambiance: "dnb_club_marlene.mp3",
        gif: [{
            src: "histoire1/danse marlène.gif",
            class: "danse-marlene-2"
        }, {
            src: "histoire1/danse cheval.gif",
            class: "danse-cheval"
        }],
        clickZones: [{
            'toStep': "m-214",
            'type': 'arrow',
            'pos': {
                'left': 70,
                'top': 2.5,
                'width': 24.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-214",
        img: "histoire1/214.png",
        ambiance: "dnb_club_marlene.mp3",
        gif: [{
            src: "histoire1/danse marlène.gif",
            class: "danse-marlene-2"
        }],
        clickZones: [{
            'toStep': "m-215",
            'type': 'arrow',
            'pos': {
                'left': 70,
                'top': 2.5,
                'width': 24.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-215",
        img: "histoire1/215.png",
        ambiance: "dnb_club_marlene.mp3",
        gif: [{
            src: "histoire1/danse marlène.gif",
            class: "danse-marlene-2"
        }],
        clickZones: [{
            'toStep': "m-216",
            'type': 'arrow',
            'pos': {
                'left': 70,
                'top': 2.5,
                'width': 24.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-216",
        img: "histoire1/216.png",
        ambiance: "dnb_club_marlene.mp3",
        gif: [{
            src: "histoire1/danse marlène.gif",
            class: "danse-marlene-2"
        }],
        clickZones: [{
            'toStep': "aller-bar",
            'type': 'oval',
            'pos': {
                'left': 59,
                'top': 19.5,
                'width': 30.5,
                'height': 11.5
            }
        }, {
            'toStep': "m-217",
            'type': 'oval',
            'pos': {
                'left': 11,
                'top': 17.5,
                'width': 29.5,
                'height': 13.5
            }
        }]
    }, {
        id: "m-217",
        img: "histoire1/217.png",
        ambiance: "dnb_club_marlene.mp3",
        clickZones: [{
            'toStep': "m-218",
            'type': 'oval',
            'pos': {
                'left': 17.5,
                'top': 14.5,
                'width': 25.5,
                'height': 10.5
            }
        }, {
            'toStep': "m-220",
            'type': 'oval',
            'pos': {
                'left': 60,
                'top': 15.5,
                'width': 25.5,
                'height': 10.5
            }
        }]
    }, {
        id: "m-218",
        img: "histoire1/218.png",
        ambiance: "dnb_club_marlene.mp3",
        clickZones: [{
            'toStep': "m-219",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 11,
                'width': 24.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-219",
        img: "histoire1/219.png",
        ambiance: "dnb_club_marlene.mp3",
        gif: [{
            src: "histoire1/danse marlène.gif",
            class: "danse-marlene-2"
        }],
        clickZones: [{
            'toStep': "m-220",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 12,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-220",
        img: "histoire1/220.png",
        ambiance: "dnb_club_marlene.mp3",
        clickZones: [{
            'toStep': "m-221",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 12,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-221",
        img: "histoire1/221.png",
        ambiance: "dnb_club_marlene.mp3",
        clickZones: [{
            'toStep': "m-222",
            'type': 'arrow',
            'pos': {
                'left': 70,
                'top': 7.5,
                'width': 24,
                'height': 8.5
            }
        }]
    }, {
        id: "m-222",
        img: "histoire1/222.png",
        ambiance: "dnb_club_marlene.mp3",
        clickZones: [{
            'toStep': "m-223",
            'type': 'arrow',
            'pos': {
                'left': 71,
                'top': 10,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-223",
        img: "histoire1/223.png",
        ambiance: "dnb_club_marlene.mp3",
        gif: [{
            src: "histoire1/danse marlène.gif",
            class: "danse-marlene-2"
        }],
        clickZones: [{
            'toStep': "m-224",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 5.5,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-224",
        img: "histoire1/224.png",
        ambiance: "dnb_club_marlene.mp3",
        gif: [{
            src: "histoire1/danse marlène.gif",
            class: "danse-marlene-2"
        }],
        clickZones: [{
            'toStep': "m-225",
            'type': 'arrow',
            'pos': {
                'left': 67,
                'top': 11.5,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-225",
        img: "histoire1/225.png",
        sound: "epiphanie.mp3",
        clickZones: [{
            'toStep': "m-226",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 88,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-226",
        img: "histoire1/226.png",
        ambiance: "dnb_club_marlene.mp3",
        clickZones: [{
            'toStep': "m-227",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 21,
                'width': 23.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-227",
        img: "histoire1/227.png",
        clickZones: [{
            'toStep': "m-159",
            'type': 'oval',
            'pos': {
                'left': 35,
                'top': 84.5,
                'width': 19.5,
                'height': 8.5
            }
        }]
    }, {
        id: "m-228",
        img: "histoire1/228.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-234",
            'type': 'arrow',
            'pos': {
                'left': 9.5,
                'top': 81,
                'width': 30,
                'height': 11.5,
                'rotate': 180
            }
        }, {
            'toStep': "m-102",
            'type': 'arrow',
            'pos': {
                'left': 42,
                'top': 85.5,
                'width': 26,
                'height': 8,
                'rotate': 90
            }
        }, {
            'toStep': "m-229",
            'type': 'arrow',
            'pos': {
                'left': 66.5,
                'top': 81.5,
                'width': 30,
                'height': 11,
                'rotate': -90
            }
        }]
    }, {
        id: "m-229",
        img: "histoire1/229.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-230",
            'type': 'arrow',
            'pos': {
                'left': 8.5,
                'top': 84,
                'width': 30,
                'height': 10.5,
                'rotate': 180
            }
        }, {
            'toStep': "m-228",
            'type': 'arrow',
            'pos': {
                'left': 40,
                'top': 85.5,
                'width': 26,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-231",
            'type': 'arrow',
            'pos': {
                'left': 66.5,
                'top': 84,
                'width': 29,
                'height': 11
            }
        }]
    }, {
        id: "m-230",
        img: "histoire1/230.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-229",
            'type': 'arrow',
            'pos': {
                'left': 0.5,
                'top': 85.5,
                'width': 26,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-232",
            'type': 'arrow',
            'pos': {
                'left': 57.5,
                'top': 83.5,
                'width': 29,
                'height': 11,
                'rotate': -90
            }
        }]
    }, {
        id: "m-232",
        img: "histoire1/232.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-230",
            'type': 'arrow',
            'pos': {
                'left': 0.5,
                'top': 85.5,
                'width': 26,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-233",
            'type': 'arrow',
            'pos': {
                'left': 68.5,
                'top': 84,
                'width': 29.5,
                'height': 11,
                'rotate': -90
            }
        }]
    }, {
        id: "m-233",
        img: "histoire1/233.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-232",
            'type': 'arrow',
            'pos': {
                'left': 2,
                'top': 86,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-243",
            'type': 'arrow',
            'pos': {
                'left': 74.5,
                'top': 86,
                'width': 29.5,
                'height': 11,
                'rotate': -90
            }
        }]
    }, {
        id: "m-243",
        img: "histoire1/243.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-233",
            'type': 'arrow',
            'pos': {
                'left': -1,
                'top': 87,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "catatract-247",
            'type': 'catatract',
            'pos': {
                'left': 50,
                'top': 53.5,
                'width': 23,
                'height': 12.5
            }
        }]
    }, {
        id: "m-231",
        img: "histoire1/231.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-229",
            'type': 'arrow',
            'pos': {
                'left': 1.5,
                'top': 85.5,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-242",
            'type': 'arrow',
            'pos': {
                'left': 69.5,
                'top': 84,
                'width': 29.5,
                'height': 11,
                'rotate': -90
            }
        }]
    }, {
        id: "m-242",
        img: "histoire1/242.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-231",
            'type': 'arrow',
            'pos': {
                'left': -1,
                'top': 87,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }]
    }, {
        id: "m-234",
        img: "histoire1/234.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-235",
            'type': 'arrow',
            'pos': {
                'left': 5.5,
                'top': 85.5,
                'width': 30,
                'height': 10.5,
                'rotate': 180
            }
        }, {
            'toStep': "m-228",
            'type': 'arrow',
            'pos': {
                'left': 36,
                'top': 86,
                'width': 26,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-236",
            'type': 'arrow',
            'pos': {
                'left': 63.5,
                'top': 85,
                'width': 29,
                'height': 11
            }
        }]
    }, {
        id: "m-235",
        img: "histoire1/235.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-234",
            'type': 'arrow',
            'pos': {
                'left': 1.5,
                'top': 85.5,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-244",
            'type': 'arrow',
            'pos': {
                'left': 69.5,
                'top': 84,
                'width': 29.5,
                'height': 11,
                'rotate': -90
            }
        }]
    }, {
        id: "m-244",
        img: "histoire1/244.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-235",
            'type': 'arrow',
            'pos': {
                'left': -1,
                'top': 87,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "catatract-248",
            'type': 'catatract',
            'pos': {
                'left': 83,
                'top': 16,
                'width': 24,
                'height': 21.5,
                'rotate': 90
            }
        }]
    }, {
        id: "m-236",
        img: "histoire1/236.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-234",
            'type': 'arrow',
            'pos': {
                'left': 1.5,
                'top': 85.5,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-237",
            'type': 'arrow',
            'pos': {
                'left': 63,
                'top': 84,
                'width': 30,
                'height': 11,
                'rotate': -90
            }
        }]
    }, {
        id: "m-237",
        img: "histoire1/237.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-236",
            'type': 'arrow',
            'pos': {
                'left': 1.5,
                'top': 85.5,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-103",
            'type': 'arrow',
            'pos': {
                'left': 63,
                'top': 84,
                'width': 30,
                'height': 11,
                'rotate': -90
            }
        }]
    }, {
        id: "m-238",
        img: "histoire1/238.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-124",
            'type': 'arrow',
            'pos': {
                'left': 1.5,
                'top': 85.5,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-239",
            'type': 'arrow',
            'pos': {
                'left': 69,
                'top': 84,
                'width': 30,
                'height': 11,
                'rotate': -90
            }
        }]
    }, {
        id: "m-239",
        img: "histoire1/239.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-238",
            'type': 'arrow',
            'pos': {
                'left': -1,
                'top': 87,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }]
    }, {
        id: "m-240",
        img: "histoire1/240.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-125",
            'type': 'arrow',
            'pos': {
                'left': 1.5,
                'top': 85.5,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "m-241",
            'type': 'arrow',
            'pos': {
                'left': 69,
                'top': 85,
                'width': 28,
                'height': 11,
                'rotate': -90
            }
        }]
    }, {
        id: "m-241",
        img: "histoire1/241.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-240",
            'type': 'arrow',
            'pos': {
                'left': -1,
                'top': 87,
                'width': 25,
                'height': 8.5,
                'rotate': 90
            }
        }]
    }, {
        id: "catatract-247",
        img: "histoire1/247.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-243",
            'type': 'oval',
            'pos': {
                'left': 41.5,
                'top': 83,
                'width': 14,
                'height': 7
            }
        }]
    }, {
        id: "catatract-248",
        img: "histoire1/248.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-244",
            'type': 'oval',
            'pos': {
                'left': 44.5,
                'top': 82,
                'width': 13,
                'height': 6
            }
        }]
    }, {
        id: "catatract-249",
        img: "histoire1/249.png",
        ambiance: "Bougie.mp3",
        clickZones: [{
            'toStep': "m-100",
            'type': 'oval',
            'pos': {
                'left': 41,
                'top': 87,
                'width': 14,
                'height': 7
            }
        }]
    }
]