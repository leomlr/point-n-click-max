MarlenBrando.GamePaths.reunification2 = [
    {
        id: "reu2-227",
        img: "histoire2/227.png",
        ambiance: "ambiance-clairière.mp3",
        sound: "Bravo.mp3",
        locationId: "la-plaine",
        giveBagObjectOnEnter: {
            type: 'millenium-droit',
            width: 47,
            condition: currentGame =>
                currentGame.milleniumReady &&
                !Object.values(currentGame.draggableObjects ?? {}).some(obj =>
                    obj.type === 'millenium-droit' &&
                    !obj.consumed && !obj.inBag &&
                    MarlenBrando.Objects.getLocationId(obj.stepId) === 'la-plaine'
                )
        },
        clickZones: [{
            'toStep': "reu2-228",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 89.5,
                'width': 24,
                'height': 8
            }
        }]
    }, {
        id: "reu2-228",
        img: "histoire2/228.png",
        ambiance: "ambiance-clairière.mp3",
        locationId: "la-plaine",
        clickZones: [{
            'toStepCondition': (currentGame) => {
                const available = Object.entries(currentGame.draggableObjects ?? {})
                    .some(([id, obj]) =>
                        obj.type === 'millenium-droit' &&
                        !obj.consumed &&
                        (
                            (obj.inBag && id === currentGame.bagContent?.id) ||
                            (!obj.inBag && MarlenBrando.Objects.getLocationId(obj.stepId) === 'la-plaine')
                        )
                    );

                return available ? "reu2-231" : "reu2-229";
            },
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 89.5,
                'width': 24,
                'height': 8
            }
        }]
    }, {
        id: "reu2-229",
        img: "histoire2/229.png",
        ambiance: "ambiance-clairière.mp3",
        locationId: "la-plaine",
        clickZones: [{
            'toStep': "m2-230",
            'path': 'marlene2',
            'type': 'oval',
            'pos': {
                'left': 63,
                'top': 83,
                'width': 32,
                'height': 13
            }
        }]
    }, {
        id: "reu2-231",
        img: "histoire2/231.png",
        ambiance: "ambiance-clairière.mp3",
        locationId: "la-plaine",
        clickZones: [{
            'toStep': "reu2-232",
            'type': 'oval',
            'pos': {
                'left': 63,
                'top': 83,
                'width': 32,
                'height': 13
            }
        }]
    }, {
        id: "reu2-232",
        img: "histoire2/232.png",
        ambiance: "ambiance-clairière.mp3",
        locationId: "la-plaine",
        receptacles: [{
            id: 'millenium',
            pos: {
                left: 51.5,
                top: 36,
                width: 26,
                height: 15
            }
        }],
        onReceptaclesComplete: {
            receptacles: ['millenium'],
            types: ['millenium-droit'],
            toStep: 'reu2-233',
            setFlag: 'milleniumReady'
        },
        clickZones: [{
            'toStep': "reu2-231",
            'type': 'arrow',
            'pos': {
                'left': 29,
                'top': 88.5,
                'width': 27,
                'height': 10,
                'rotate': 180
            }
        }]
    }, {
        id: "reu2-233",
        img: "histoire2/233.png",
        sound: "epiphanie.mp3",
        hideBag: true,
        draggableObjects: {
            consumeReceptaclesFrom: "reu2-232"
        },
        clickZones: [{
            'toStep': "reu2-234",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 88,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "reu2-234",
        img: "histoire2/234.png",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-235",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 88,
                'width': 23.5,
                'height': 9
            }
        }]
    }, {
        id: "reu2-235",
        img: "histoire2/235.png",
        hideBag: true,
        clickZones: [{
            'toStep': "m2-230",
            'path': 'marlene2',
            'type': 'oval',
            'pos': {
                'left': 63,
                'top': 82,
                'width': 29,
                'height': 13
            }
        }]
    }, {
        id: "reu2-237",
        img: "histoire2/237.png",
        ambiance: "ambiance-clairière.mp3",
        locationId: "la-plaine",
        receptacles: [{
            request: 'essuie-glace',
            toStep: 'reu2-238'
        }],
        clickZones: [{
            'toStep': "m2-236",
            'path': 'marlene2',
            'type': 'arrow',
            'pos': {
                'left': 40,
                'top': 86.5,
                'width': 24,
                'height': 10.5,
                'rotate': 90
            }
        }]
    }, {
        id: "reu2-238",
        img: "histoire2/238.png",
        sound: "epiphanie.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-239",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 88,
                'width': 23.5,
                'height': 9
            },
        }]
    }, {
        id: "reu2-239",
        img: "histoire2/239.png",
        hideBag: true,
        ambiance: "Space Jazz.mp3",
        ambianceStart: 106,
        clickZones: [{
            'toStep': "reu2-240-gauche",
            'type': 'oval',
            'pos': {
                'left': 35.5,
                'top': 80.5,
                'width': 28.5,
                'height': 12
            },
        }]
    }, {
        id: "reu2-240-gauche",
        img: "histoire2/240.png",
        hideBag: true,
        ambiance: "Space Jazz.mp3",
        sound: "rocket.wav",
        spriteMove: {
            id: "faucon-feu-gauche",
            from: [91, 39],
            via: [45, 63],
            to: [-62, 63],
            width: 8,
            endWidth: 100,
            viaOffset: 4 / 6,
            duration: 6000,
            easing: "linear",
            toStep: "reu2-241"
        }
    }, {
        id: "reu2-241",
        img: "histoire2/241.png",
        ambiance: "Space Jazz.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-242",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 88.5,
                'width': 23.5,
                'height': 9
            },
        }]
    }, {
        id: "reu2-242",
        img: "histoire2/242.png",
        ambiance: "Space Jazz.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-243",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 88.5,
                'width': 23.5,
                'height': 9
            },
        }]
    }, {
        id: "reu2-243",
        img: "histoire2/243.png",
        ambiance: "Space Jazz.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-244",
            'type': 'arrow',
            'pos': {
                'left': 73.5,
                'top': 88.5,
                'width': 23.5,
                'height': 9
            },
        }]
    }, {
        id: "reu2-244",
        img: "histoire2/244.png",
        ambiance: "Space Jazz.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-245",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89.5,
                'width': 23.5,
                'height': 9
            },
        }]
    }, {
        id: "reu2-245",
        img: "histoire2/245.png",
        ambiance: "Space Jazz.mp3",
        sound: "terreur.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-246",
            'type': 'arrow',
            'pos': {
                'left': 73.5,
                'top': 89.5,
                'width': 23,
                'height': 9
            },
        }]
    }, {
        id: "reu2-246",
        img: "histoire2/246.png",
        ambiance: "Space Jazz.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-247",
            'type': 'arrow',
            'pos': {
                'left': 73.5,
                'top': 89.5,
                'width': 23.5,
                'height': 9
            },
        }]
    }, {
        id: "reu2-247",
        img: "histoire2/247.png",
        ambiance: "Space Jazz.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-248",
            'type': 'arrow',
            'pos': {
                'left': 73.5,
                'top': 89.5,
                'width': 23.5,
                'height': 9
            },
        }]
    }, {
        id: "reu2-248",
        img: "histoire2/248.png",
        ambiance: "Space Jazz.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-249",
            'type': 'arrow',
            'pos': {
                'left': 73.5,
                'top': 89.5,
                'width': 23.5,
                'height': 9
            },
        }]
    }, {
        id: "reu2-249",
        img: "histoire2/249.png",
        ambiance: "Space Jazz.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-250",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 88.5,
                'width': 23.5,
                'height': 9
            },
        }]
    }, {
        id: "reu2-250",
        img: "histoire2/250.png",
        ambiance: "Space Jazz.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-253",
            'type': 'oval',
            'pos': {
                'left': 27,
                'top': 80.5,
                'width': 27,
                'height': 13
            }
        }, {
            'toStep': "reu2-251",
            'type': 'oval',
            'pos': {
                'left': 62.5,
                'top': 81,
                'width': 30,
                'height': 12
            }
        }]
    }, {
        id: "reu2-251",
        img: "histoire2/251.png",
        hideBag: true,
        ambiance: "Space Jazz.mp3",
        sound: "rocket.wav",
        spriteMove: {
            id: "faucon-feu-droit",
            from: [9, 39],
            via: [33, 39],
            to: [81, 35],
            width: 37,
            endWidth: 4,
            viaOffset: 4 / 6,
            duration: 6000,
            easing: "linear",
            toStep: "reu2-252"
        }
    }, {
        id: "reu2-252",
        img: "histoire2/252.png",
        ambiance: "Space Jazz.mp3",
        draggableObjects: {
            spawnOnEnter: {
                type: 'kristen',
                unique: true,
                recoverOnEnter: true,
                left: 63,
                top: 50,
                width: 20,
                rotation: 0
            }
        },
        clickZones: [{
            'toStep': "reu2-253",
            'type': 'oval',
            'pos': {
                'left': 71.5,
                'top': 83.5,
                'width': 21.5,
                'height': 11
            },
        }]
    }, {
        id: "reu2-253",
        img: "histoire2/253.png",
        hideBag: true,
        ambiance: "Space Jazz.mp3",
        sound: "rocket.wav",
        spriteMove: {
            id: "faucon-feu-gauche",
            from: [100, 62.5],
            via: [43.5, 62.5],
            to: [23, 27],
            width: 37,
            endWidth: 2,
            viaOffset: 4 / 6,
            duration: 6000,
            easing: "linear",
            toStep: "reu2-254"
        }
    }, {
        id: "reu2-254",
        img: "histoire2/254.png",
        ambiance: "Space Jazz.mp3",
        clickZones: [{
            'toStep': "TT-255",
            'path': 'troptard',
            'type': 'oval',
            'pos': {
                'left': 29,
                'top': 84,
                'width': 26,
                'height': 12
            }
        }, {
            'toStep': "reu2-256",
            'type': 'oval',
            'pos': {
                'left': 65.5,
                'top': 82,
                'width': 32.5,
                'height': 13
            }
        }]
    }, {
        id: "reu2-256",
        img: "histoire2/256.png",
        ambiance: "Space Jazz.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-240-droit",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 88,
                'width': 23.5,
                'height': 10
            },
        }]
    }, {
        id: "reu2-240-droit",
        img: "histoire2/240.png",
        hideBag: true,
        sound: "rocket.wav",
        spriteMove: {
            id: "faucon-feu-droit",
            from: [11, 39],
            via: [35, 39],
            to: [83, 35],
            width: 37,
            endWidth: 2,
            viaOffset: 4 / 6,
            duration: 6000,
            easing: "linear",
            toStep: "reu2-257"
        },
        clickZones: []
    }, {
        id: "reu2-257",
        img: "histoire2/257.png",
        clickZones: [{
            'toStep': "reu2-258",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 90,
                'width': 23,
                'height': 9
            },
        }]
    }, {
        id: "reu2-258",
        img: "histoire2/258.png",
        hideBag: true,
        clickZones: [{
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWinGame2 ? "HEPETT-victoire" : currentGame.YglorgWin ? "HEPETT-losers" : "HEPETT",
            'path': 'HEPETT',
            'type': 'oval',
            'pos': {
                'left': 35,
                'top': 84,
                'width': 25,
                'height': 12
            }
        }, {
            'toStep': "reu2-259",
            'type': 'oval',
            'pos': {
                'left': 67.5,
                'top': 84,
                'width': 25.5,
                'height': 11
            }
        }]
    }, {
        id: "reu2-259",
        img: "histoire2/259.png",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-260",
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 13,
                'width': 100,
                'height': 87
            },
        }]
    }, {
        id: "reu2-260",
        img: "histoire2/260.png",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-261",
            'type': 'arrow',
            'pos': {
                'left': 73.5,
                'top': 90,
                'width': 23,
                'height': 9
            },
        }]
    }, {
        id: "reu2-261",
        img: "histoire2/261.png",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-262",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 24,
                'height': 9
            },
        }]
    }, {
        id: "reu2-262",
        img: "histoire2/262.png",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-263",
            'type': 'oval',
            'pos': {
                'left': 39.5,
                'top': 81.5,
                'width': 25,
                'height': 11
            },
        }]
    }, {
        id: "reu2-263",
        img: "histoire2/263.png",
        ambiance: "vote.mp3",
        hideBag: true,
        draggableObjects: {
            clearOnExit: true,
            spawnOnEnter: {
                type: 'erable',
                fromStep: 'reu2-264',
                repositionOnEnter: true,
                left: 45,
                top: 81,
                width: 30,
                rotation: 0
            }
        },
        vote: {
            id: 'bulletin-vote',
            opponentDelay: 450,
            opponentRemovesVote: true,
            resumeReduction: 30,
            resumeAt: 'reu2-268',
            checkpoint: {
                opponent: 75,
                player: 35
            },
            pos: {
                left: 60,
                top: 64,
                width: 30,
                height: 20
            },
            opponentPos: {
                left: 8,
                top: 64,
                width: 30,
                height: 20
            },
            toStep: 'reu2-265',
            loseStep: 'reu2-266',
            pauseAt: {
                opponent: 30,
                toStep: 'reu2-264'
            },
            earlyLoss: {
                duration: 3000,
                minClicks: 3,
                fillDuration: 1000
            },
            count: 50,
            rowHeight: 5.5,
            fastLoss: {
                opponent: 50,
                player: 20,
                delay: 100
            },
            delayedObject: {
                delay: 8000,
                afterPause: true,
                type: 'erable',
                left: 45,
                top: 81,
                width: 30,
                rotation: 0
            },
        },
        clickZones: [{
            toStep: null,
            type: 'oval',
            vote: true,
            pos: {
                left: 47,
                top: 84.5,
                width: 26,
                height: 12
            }
        }]
    }, {
        id: "reu2-265",
        img: "histoire2/265.png",
        ambiance: "vote.mp3",
        hideBag: true,
        clickZones: [{
            'toStepCondition': (currentGame) => {
                const bagId = currentGame.bagContent?.id;
                const bagObject = currentGame.draggableObjects?.[bagId];

                return bagObject?.type === 'kristen' &&
                    bagObject.inBag &&
                    !bagObject.consumed
                    ? "reu2-268"
                    : "reu2-269";
            },
            'type': 'oval',
            'pos': {
                'left': 24.5,
                'top': 37.5,
                'width': 53,
                'height': 18
            },
        }, {
            'toStep': "zz2-158",
            'path': "zblugzor2",
            'type': 'oval',
            'pos': {
                'left': 27.5,
                'top': 66.5,
                'width': 49,
                'height': 17
            },
        }]
    }, {
        id: "reu2-268",
        img: "histoire2/268.png",
        ambiance: "vote.mp3",
        hideBag: true,
        draggableObjects: {
            consumeBagObject: 'kristen'
        },
        vote: {
            id: 'bulletin-vote',
            count: 50,
            rowHeight: 5.5,

            resumeReduction: 30,
            resumeOpponentMax: 40,

            opponentDelay: 600,
            opponentRemovesVote: true,
            playerRemovesVotes: 2,

            pos: {
                left: 60,
                top: 64,
                width: 30,
                height: 20
            },
            opponentPos: {
                left: 8,
                top: 64,
                width: 30,
                height: 20
            },
            fastLoss: {
                opponent: 50,
                player: 30,
                delay: 100
            },
            toStep: 'reu2-267',
            loseStep: 'reu2-266'
        },
        clickZones: [{
            toStep: null,
            type: 'oval',
            vote: true,
            pos: {
                left: 47,
                top: 84.5,
                width: 26,
                height: 12
            }
        }]
    }, {
        id: "reu2-264",
        img: "histoire2/264.png",
        ambiance: "vote.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-263",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 24,
                'height': 9
            },
        }]
    }, {
        id: "reu2-266",
        img: "histoire2/266.png",
        sound: "fail.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-270",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 24,
                'height': 9
            },
        }]
    }, {
        id: "reu2-270",
        img: "histoire2/270.png",
        ambiance: "neodep.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-271",
            'type': 'square',
            'pos': {
                'left': 0,
                'top': 20,
                'width': 100,
                'height': 80
            },
        }]
    }, {
        id: "reu2-271",
        img: "histoire2/271.png",
        ambiance: "neodep.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWinGame2 ? "HEPETT-victoire" : currentGame.YglorgWin ? "HEPETT-losers" : "HEPETT",
            'path': "HEPETT",
            'type': 'oval',
            'pos': {
                'left': 34.5,
                'top': 37,
                'width': 34,
                'height': 16
            },
        }]
    }, {
        id: "reu2-267",
        img: "histoire2/267.png",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-272",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 89,
                'width': 24,
                'height': 9
            },
        }]
    }, {
        id: "reu2-269",
        img: "histoire2/269.png",
        sound: "fail.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-263",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 24,
                'height': 9
            },
        }]
    }, {
        id: "reu2-272",
        img: "histoire2/272.png",
        ambiance: "dnb_club_marlene.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-273",
            'type': 'oval',
            'pos': {
                'left': 30.5,
                'top': 78,
                'width': 35,
                'height': 15
            },
        }]
    }, {
        id: "reu2-273",
        img: "histoire2/273.png",
        ambiance: "dnb_club_marlene2.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-274",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 88,
                'width': 23,
                'height': 9
            },
        }]
    }, {
        id: "reu2-274",
        img: "histoire2/274.png",
        ambiance: "dnb_club_marlene2.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-275",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 88,
                'width': 23,
                'height': 9
            },
        }]
    }, {
        id: "reu2-275",
        img: "histoire2/275.png",
        ambiance: "dnb_club_marlene2.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-276",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 88,
                'width': 23.5,
                'height': 9
            },
        }]
    }, {
        id: "reu2-276",
        img: "histoire2/276.png",
        ambiance: "dnb_club_marlene2.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-277",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 88,
                'width': 23.5,
                'height': 9
            },
        }]
    }, {
        id: "reu2-277",
        img: "histoire2/277.png",
        ambiance: "dnb_club_marlene2.mp3",
        hideBag: true,
        clickZones: [{
            'toStep': "reu2-278",
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 24,
                'height': 9
            },
        }]
    }, {
        id: "reu2-278",
        img: "histoire2/278.png",
        hideBag: true,
        clickZones: [{
            'toStep': "HEPETT-victoire",
            'path': "HEPETT",
            'type': 'oval',
            'pos': {
                'left': 25,
                'top': 38,
                'width': 52,
                'height': 18
            },
        }]
    }
];

async function remplirSudoku() {

    const sudoku = MarlenBrando.Sudoku;
    const objects = MarlenBrando.Objects;
    const game = MarlenBrando.currentGame;

    if (!sudoku.isActive()) {
        return console.warn("Le sudoku n'est pas ouvert.");
    }

    const solution = sudoku.config.solution;

    if (!solution) {
        return console.warn("Solution introuvable.");
    }

    // Réinitialiser les chiffres placés par le joueur
    sudoku.resetGrid();

    // Remplir toutes les cases non imposées
    for (let cell = 0; cell < 81; cell++) {

        if (sudoku.getFixedValue(cell)) continue;

        const row = Math.floor(cell / 9);
        const col = cell % 9;
        const value = solution[row][col];

        const geometry = sudoku.getCellGeometry(cell);

        const id = objects.createDraggableObject(
            `sudoku-digit-${value}`,
            game.stepId,
            geometry.top,
            geometry.left,
            geometry.width,
            0
        );

        game.draggableObjects[id].sudokuCell = cell;
    }

    await objects.showDraggableObjects();

    sudoku.refreshLayout();

    MarlenBrando.saveGameInLS();

    console.log("Sudoku résolu :", sudoku.isSolved());
}