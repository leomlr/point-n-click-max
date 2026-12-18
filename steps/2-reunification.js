MarlenBrando.GamePaths.reunification2 = [
    {
        id: "reu2-227",
        img: "histoire2/227.png",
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
        clickZones: [{
            'toStepCondition': (currentGame) => {
                const bagId = currentGame.bagContent?.id;
                const bagObject = bagId ? currentGame.draggableObjects?.[bagId] : null;
                return bagObject?.type === "millenium-droit" && bagObject.inBag &&
                    !bagObject.consumed ? "reu2-231" : "reu2-229";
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
        receptacles: [{
            id: 'millenium',
            pos: {
                left: 42,
                top: 51,
                width: 15,
                height: 9
            }
        }],
        onReceptaclesComplete: {
            receptacles: ['millenium'],
            types: ['millenium-droit'],
            toStep: 'reu2-233'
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
        clickZones: [{
            'toStepCondition': (currentGame) => currentGame.marleneEssuiGlaceDropped ? null : "reu2-234",
            'type': 'arrow',
            'pos': {
                'left': 71.5,
                'top': 88,
                'width': 23.5,
                'height': 9
            },
            setFlag: 'milleniumReady'
        }]
    }, {
        id: "reu2-234",
        img: "histoire2/234.png",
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
        sprite: {
            id: 'faucon-feu-gauche',
            'left': 48,
            'top': 43,
            'width': 37,
        },
        clickZones: [{
            'toStep': "reu2-241",
            'type': 'oval',
            'pos': {
                'left': 46.5,
                'top': 48,
                'width': 28.5,
                'height': 12
            },
        }]
    }, {
        id: "reu2-241",
        img: "histoire2/241.png",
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
        sprite: {
            id: 'faucon-feu-droit',
            'left': 15,
            'top': 18,
            'width': 37,
        },
        clickZones: [{
            'toStep': "reu2-252",
            'type': 'oval',
            'pos': {
                'left': 73,
                'top': 32.5,
                'width': 15,
                'height': 8.5
            },
        }]
    }, {
        id: "reu2-252",
        img: "histoire2/252.png",
        draggableObjects: {
            spawnOnEnter: {
                type: 'kristen',
                unique: true,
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
        sprite: {
            id: 'faucon-feu-gauche',
            'left': 47,
            'top': 9,
            'width': 37,
        },
        clickZones: [{
            'toStep': "reu2-254",
            'type': 'oval',
            'pos': {
                'left': 10.5,
                'top': 19.5,
                'width': 17,
                'height': 10
            },
        }]
    }, {
        id: "reu2-254",
        img: "histoire2/254.png",
        clickZones: [{
            'toStep': "reu2-255",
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
        id: "reu2-255",
        img: "histoire2/255.png",
        sound: "Trop_tard.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'arrow',
            'pos': {
                'left': 65.5,
                'top': 86,
                'width': 30,
                'height': 12
            },
        }]
    }, {
        id: "reu2-256",
        img: "histoire2/256.png",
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
        sprite: {
            id: 'faucon-feu-droit',
            'left': 11,
            'top': 39,
            'width': 37,
        },
        clickZones: [{
            'toStep': "reu2-257",
            'type': 'oval',
            'pos': {
                'left': -6,
                'top': 13,
                'width': 134.5,
                'height': 85.5
            },
        }]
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
        clickZones: [{
            'toStep': "HEPETT-corridor",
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
        id: "reu2-258",
        img: "histoire2/258.png",
        clickZones: [{
            'toStep': "reu2-259",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 90,
                'width': 23,
                'height': 9
            },
        }]
    }, {
        id: "reu2-259",
        img: "histoire2/259.png",
        clickZones: [{
            'toStep': "reu2-260",
            'type': 'arrow',
            'pos': {
                'left': 72.5,
                'top': 90,
                'width': 23,
                'height': 9
            },
        }]
    }, {
        id: "reu2-260",
        img: "histoire2/260.png",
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
        draggableObjects: {
            clearOnExit: true,
            spawnOnEnter: {
                type: 'erable',
                fromStep: 'reu2-264',
                repositionOnEnter: true,
                left: 47,
                top: 78,
                width: 30,
                rotation: 0
            }
        },
        vote: {
            id: 'bulletin-vote',
            count: 100,
            opponentDelay: 350,
            opponentRemovesVote: true,
            resumeReduction: 30,
            resumeAt: 'reu2-268',
            checkpoint: {
                opponent: 75,
                player: 50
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
            count: 50,
            rowHeight: 5.5,
            fastLoss: {
                opponent: 50,
                player: 30,
                delay: 100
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
        vote: {
            id: 'bulletin-vote',
            count: 50,
            rowHeight: 5.5,

            resumeReduction: 30,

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
        clickZones: [{
            'toStep': "HEPETT-losers",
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
        clickZones: [{
            'toStep': "HEPETT-victoire",
            'path': 'HEPETT',
            'type': 'arrow',
            'pos': {
                'left': 73,
                'top': 89,
                'width': 24,
                'height': 9
            },
        }]
    }
];