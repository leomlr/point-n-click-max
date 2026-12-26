MarlenBrando.GamePaths.SLPPE = [
    {
        id: "SLPPE",
        img: "histoire1/SLPPE.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE2",
            'type': 'arrow',
            'pos': {
                left: 74,
                top: 90,
                width: 23.5,
                height: 9,
            }
        }, {
            'toStep': "SLPPE-corridor",
            'type': 'square',
            'pos': {
                left: 69,
                top: 4,
                width: 14.5,
                height: 21,
            }
        }]
    }, {
        id: "SLPPE2",
        img: "histoire1/SLPPE2.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': "game-over",
            'type': 'arrow',
            'pos': {
                left: 74,
                top: 90,
                width: 23.5,
                height: 8,
            }
        }]
    }, {
        id: "SLPPE-corridor",
        img: "histoire1/SLPPE corridor.png",
        ambiance: "SLPPE.mp3",
        level: 1,
        sprite: [{
            id: 'miroir',
            left: 74,
            top: 40,
            width: 22,
            condition: currentGame => currentGame.SLPPEMirrorUnlocked
        }],
        clickZones: [{
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWin ? "SLPPE-victoire" : "SLPPE",
            'type': 'arrow',
            'pos': {
                'left': 1,
                'top': 92,
                'width': 20.5,
                'height': 7.5,
                'rotate': 180
            }
        }, {
            'toStep': "oeuvres",
            'type': 'square',
            'pos': {
                'left': 27.5,
                'top': 78.5,
                'width': 16,
                'height': 22
            }
        }, {
            'toStep': "statistiques",
            'type': 'square',
            'pos': {
                'left': 52.5,
                'top': 78,
                'width': 16,
                'height': 22
            }
        }, {
            'toStep': "credits",
            'type': 'square',
            'pos': {
                'left': 25.5,
                'top': 45.5,
                'width': 13,
                'height': 19
            }
        }, {
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.tickets > 0 ? "porte-piscine-2" : "porte-piscine-1",
            'type': 'square',
            'pos': {
                'left': 43.5,
                'top': 42,
                'width': 21,
                'height': 23
            }
        }, {
            'toStep': 'porte-SLPPE-premium',
            'type': 'square',
            'pos': {
                'left': 56.5,
                'top': 9,
                'width': 22,
                'height': 23
            }
        }, {
            toStep: "SLPPE-miroir",
            type: "oval",
            spriteId: "miroir",
            condition: currentGame => currentGame.SLPPEMirrorUnlocked
        }]
    }, {
        id: "oeuvres",
        img: "histoire1/Oeuvres.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE-corridor",
            'type': 'arrow',
            'pos': {
                'left': 3.5,
                'top': 89.5,
                'width': 25,
                'height': 8,
                'rotate': 180
            }
        }]
    }, {
        id: "statistiques",
        img: "histoire1/Statistiques.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE-corridor",
            'type': 'arrow',
            'pos': {
                'left': 3.5,
                'top': 89.5,
                'width': 25,
                'height': 8,
                'rotate': 180
            }
        }]
    }, {
        id: "credits",
        img: "histoire1/Crédits.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE-corridor",
            'type': 'arrow',
            'pos': {
                'left': 4.5,
                'top': 89,
                'width': 23.5,
                'height': 8,
                'rotate': 180
            }
        }, {
            'toStep': "credits-2",
            'type': 'oval',
            'pos': {
                'left': 36.5,
                'top': 87,
                'width': 15.5,
                'height': 7.5
            }
        }]
    }, {
        id: "credits-2",
        img: "histoire1/Crédits2.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "credits",
            'type': 'arrow',
            'pos': {
                'left': 4.5,
                'top': 89,
                'width': 23.5,
                'height': 8,
                'rotate': 180
            }
        }, {
            'toStep': "start-1",
            'path': 'VDN1',
            'reset': true,
            'type': 'oval',
            'pos': {
                'left': 36.5,
                'top': 38,
                'width': 25.5,
                'height': 12.5
            }
        }]
    }, {
        id: "porte-piscine-1",
        img: "histoire1/Porte piscine1.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE-corridor",
            'type': 'arrow',
            'pos': {
                'left': 3.5,
                'top': 89.5,
                'width': 22.5,
                'height': 8,
                'rotate': 180
            }
        }]
    }, {
        id: "porte-piscine-2",
        img: "histoire1/Porte piscine2.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE-corridor",
            'type': 'arrow',
            'pos': {
                'left': 3.5,
                'top': 89.5,
                'width': 22.5,
                'height': 8,
                'rotate': 180
            }
        }, {
            'toStep': "piscine-1",
            'type': 'oval',
            'pos': {
                'left': 48.5,
                'top': 84.5,
                'width': 24.5,
                'height': 9.5
            }
        }]
    }, {
        id: "SLPPE-victoire",
        img: "histoire1/SLPPE victoire.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "start-1",
            'path': 'VDN1',
            'type': 'oval',
            'pos': {
                left: 7,
                top: 85.5,
                width: 17.5,
                height: 9,
            }
        }, {
            'toStep': "SLPPE-corridor",
            'type': 'square',
            'pos': {
                left: 69,
                top: 4,
                width: 14.5,
                height: 21,
            }
        }]
    }, {
        id: "porte-SLPPE-premium",
        img: "histoire1/Porte SLPPE premium.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE-corridor",
            'type': 'arrow',
            'pos': {
                'left': 2.5,
                'top': 90,
                'width': 18.5,
                'height': 7.5,
                'rotate': 180
            }
        }, {
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWin ? "oui-sincere" : "oui-menteur",
            'type': 'oval',
            'pos': {
                'left': 36.5,
                'top': 81.5,
                'width': 20.5,
                'height': 9.5,
                'rotate': 180
            }
        }, {
            'toStep': null,
            'toStepCondition': (currentGame) => currentGame.playerWin ? "non-menteur" : "non-sincere",
            'type': 'oval',
            'pos': {
                'left': 72.5,
                'top': 81.5,
                'width': 20.5,
                'height': 9.5,
                'rotate': 180
            }
        }]
    }, {
        id: "oui-sincere",
        img: "histoire1/Oui sincère.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE-premium-corridor",
            'type': 'oval',
            'pos': {
                'left': 57.5,
                'top': 83.5,
                'width': 21,
                'height': 9.5
            }
        }]
    }, {
        id: "oui-menteur",
        img: "histoire1/Oui menteur.png",
        ambiance: "Baston.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'oval',
            'pos': {
                'left': 11.5,
                'top': 82.5,
                'width': 24.5,
                'height': 10
            }
        }]
    }, {
        id: "non-sincere",
        img: "histoire1/Non sincère1.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "non-sincere-2",
            'type': 'oval',
            'pos': {
                'left': 40.5,
                'top': 79.5,
                'width': 23.5,
                'height': 11
            }
        }]
    }, {
        id: "non-sincere-2",
        img: "histoire1/Non sincère2.png",
        sound: "epiphanie.mp3",
        clickZones: [{
            'toStep': "SLPPE-corridor",
            'type': 'arrow',
            'pos': {
                'left': 8,
                'top': 86,
                'width': 28.5,
                'height': 11.5,
                'rotate': 180
            }
        }]
    }, {
        id: "non-menteur",
        img: "histoire1/Non menteur.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "game-over",
            'path': 'game-over',
            'type': 'oval',
            'pos': {
                'left': 36.5,
                'top': 82.5,
                'width': 23.5,
                'height': 11
            }
        }]
    }, {
        id: "piscine-1",
        img: "histoire1/Piscine1.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE-corridor",
            'type': 'arrow',
            'pos': {
                'left': 2,
                'top': 90,
                'width': 21.5,
                'height': 8.5,
                'rotate': 180
            }
        }, {
            'toStep': "oubliettes",
            'path': 'game-over',
            'type': 'oval',
            'pos': {
                'left': 5.5,
                'top': 21.5,
                'width': 46.5,
                'height': 11
            }
        }, {
            'toStep': "piscine-2",
            'type': 'oval',
            'pos': {
                'left': 63.5,
                'top': 22,
                'width': 34,
                'height': 10
            }
        }]
    }, {
        id: "piscine-2",
        img: "histoire1/Piscine2.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "piscine-1",
            'type': 'arrow',
            'pos': {
                'left': 2,
                'top': 90,
                'width': 21.5,
                'height': 8.5,
                'rotate': 180
            }
        }]
    }, {
        id: "SLPPE-premium-corridor",
        img: "histoire1/SLPPE premium corridor.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE-corridor",
            'type': 'arrow',
            'pos': {
                'left': -2,
                'top': 88,
                'width': 23.5,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "SLPPE-premium-bibliotheque",
            'type': 'door',
            'pos': {
                'left': 7,
                'top': 40,
                'width': 22,
                'height': 43
            }
        }, {
            'toStep': "SLPPE-premium-cine",
            'setFlag': "SLPPEMirrorUnlocked",
            'type': 'door',
            'pos': {
                'left': 48,
                'top': 47.5,
                'width': 16,
                'height': 27
            }
        }, {
            'toStep': "SLPPE-premium-distributeur",
            'type': 'square',
            'pos': {
                'left': 75.5,
                'top': 49,
                'width': 8,
                'height': 7.5
            }
        }]
    }, {
        id: "SLPPE-premium-bibliotheque",
        img: "histoire1/SLPPE premium bibliothèque.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE-premium-corridor",
            'type': 'arrow',
            'pos': {
                'left': -2,
                'top': 88,
                'width': 23.5,
                'height': 8.5,
                'rotate': 90
            }
        }, {
            'toStep': "mag-1",
            'type': 'oval',
            'pos': {
                'left': 38,
                'top': 81,
                'width': 25.5,
                'height': 12
            }
        }]
    }, {
        id: "mag-1",
        img: "histoire1/mag1.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "mag-2",
            'type': 'arrow',
            'pos': {
                'left': 62,
                'top': 87.5,
                'width': 30,
                'height': 10.5
            }
        }]
    }, {
        id: "mag-2",
        img: "histoire1/mag2.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE-premium-bibliotheque",
            'type': 'arrow',
            'pos': {
                'left': 62,
                'top': 87.5,
                'width': 30,
                'height': 10.5
            }
        }]
    }, {
        id: "SLPPE-premium-cine",
        img: "histoire1/SLPPE premium ciné.png",
        video: "Rencontre Brandon_Marlene.mp4",
        playbackRate: 1,
        loopVideo: true,
        atEndStep: "SLPPE-premium-corridor",
        clickZones: [{
            toStep: null,
            toStepCondition: currentGame => !currentGame.miroirWarningViewed ? "SLPPE-miroir-apparu" : "SLPPE-premium-corridor",
            setFlag: "miroirWarningViewed",
            'type': 'arrow',
            'pos': {
                'left': 82,
                'top': 90,
                'width': 17.5,
                'height': 7,
                'rotate': 90
            }
        }]
    }, {
        id: "SLPPE-premium-distributeur",
        img: "histoire1/SLPPE premium distributeur.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE-premium-corridor",
            'type': 'arrow',
            'pos': {
                'left': 2.5,
                'top': 90,
                'width': 16.5,
                'height': 7,
                'rotate': 90
            }
        }, {
            'toStep': "SLPPE-premium-ticket",
            'type': 'oval',
            'pos': {
                'left': 32,
                'top': 73.5,
                'width': 34.5,
                'height': 15
            }
        }]
    }, {
        id: "SLPPE-premium-ticket",
        img: "histoire1/SLPPE premium ticket.png",
        ambiance: "SLPPE.mp3",
        sound: "epiphanie.mp3",
        clickZones: [{
            'toStep': "SLPPE-premium-corridor",
            'type': 'arrow',
            'pos': {
                'left': 7.5,
                'top': 86,
                'width': 29.5,
                'height': 11,
                'rotate': 180
            }
        }]
    }, {
        id: "SLPPE-miroir",
        img: "histoire1/SLPPE miroir avertissement.png",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE-corridor",
            'type': 'oval',
            'pos': {
                'left': 11,
                'top': 81,
                'width': 28.5,
                'height': 10
            }
        }, {
            'toStep': "transition-histoires",
            'path': 'Transition',
            'type': 'oval',
            'pos': {
                'left': 60.5,
                'top': 80.5,
                'width': 24.5,
                'height': 11
            }
        }]
    }, {
        id: "SLPPE-miroir-apparu",
        img: "histoire1/SLPPE miroir apparu.png",
        sound: "hyper_suspens.mp3",
        ambiance: "SLPPE.mp3",
        clickZones: [{
            'toStep': "SLPPE-premium-corridor",
            'type': 'arrow',
            'pos': {
                'left': 72,
                'top': 89,
                'width': 23.5,
                'height': 9
            }
        }]
    }
];