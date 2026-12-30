
const MarlenBrando = {
    currentGame: null,
    imageEl: document.getElementById("current-img"),
    gameContainer: document.querySelector(".img-wrapper"),
    videoEl: document.getElementById("video-step"),
    cataEl: document.getElementById("catapultes-container"),
    adminMode: false,
    onEndsVideo: {},
    nextAmbianceEl: 'bg-sound-B',
    nextShortEl: 'short-sound-B',
    CONSTRUCT_DELAYS: {
        'adminMode': 10,
        'players': 52
    },
    LOADING_TEXTS: [
        'Chargement du moteur 3D ...',
        'Vidange du réservoir d\'huile du serveur...',
        'Retour au village de Noël ...'
    ],
    ADVENTURE_PATHS: {
        1: [
            "VDN1",
            "brandon",
            "marlene",
            "reunification1",
            "SLPPE"
        ],
        2: [
            "VDN2",
            "zblugzor2",
            "marlene2",
            "reunification2",
            "HEPETT"
        ],
        common: [
            "game-over",
            "troptard",
        ]
    },
    MAX_CATA: 64,
    MDP: 'U0xJUFZPVVBMQUk=',
    ascenseur0name: 'Émanslipation',
    ascenseur1name: 'Isildur Caillera',
    _fadeInRaf: {},
    _fadeOutRaf: {},
    _audioVolumes: {},
    _duckFactor: 1,
    DUCKING_VOLUME: 0.35,
    rotationAnimations: {},
    rotationSpeeds: {},
    currentRotatingSprites: [],
    sleep_ms: (ms) => new Promise(resolve => setTimeout(resolve, ms)),
    init: async function () {

        const params = new URLSearchParams(window.location.search);
        this.adminMode = params.get("admin") === "1" || params.get("admin") === 1;

        this.totalSteps = this.getTotalSteps();
        this.isArrivingToGame = true;
        this.getGameFromLS();

        this.Objects.init(this.currentGame, this.adminMode);

        const adventure =
            params.get("adventure") ?? document.documentElement.dataset.adventure ?? "1";

        await this.initAdventure(adventure);
    },
    initAdventure: async function (adventure) {

        const path = this.currentGame.path;

        const isInAdventure2 =
            this.ADVENTURE_PATHS[2].includes(path) ||
            (
                ["game-over", "troptard"].includes(path) &&
                this.currentGame.level?.stepId === "village-1"
            );

        // Supprimer l'exception si l'histoire 2
        // est ouverte directement depuis son URL
        if (adventure == "2" || !isInAdventure2) {
            delete this.currentGame.fromSLPPEMirror;
        }

        // Autoriser la reprise après un passage par le miroir
        const resumeFromMirror =
            adventure == "1" &&
            this.currentGame.fromSLPPEMirror === true &&
            isInAdventure2;

        const resumeCurrentStep =
            resumeFromMirror ||
            path === "troptard" ||
            (adventure == "1" && path === "SLPPE") ||
            (adventure == "2" && path === "HEPETT") ||
            (
                path === "game-over" && (
                    (adventure == "1" && this.currentGame.level?.stepId === "start-1") ||
                    (adventure == "2" && this.currentGame.level?.stepId === "village-1")
                )
            );

        if (resumeCurrentStep && this.currentGame.stepId) {

            this.currentGame.history ??= [];

            return await this.applyStep(
                this.currentGame.stepId
            );
        }
        if (!this.currentGame.stepId) {
            this.currentGame.history = [];
            if (adventure == "2") {
                this.currentGame.stepId = 'village-1';
                this.currentGame.path = 'VDN2';
                this.currentGame.discovery = ['village-1'];
            } else {
                this.currentGame.stepId = 'start-1';
                this.currentGame.path = 'VDN1';
                this.currentGame.discovery = ['start-1'];
            }
            this.currentGame.catapultes = 0;
            this.currentGame.deads = 0;
            this.currentGame.deads2 = 0;
            this.currentGame.tickets = 0;
            this.currentGame.jetons = 0;
            this.currentGame.hasBag = false;
            this.currentGame.bagContent = null;
        } else {
            if (!this.currentGame.history) {
                this.currentGame.history = [];
            }
            if (!this.currentGame.catapultes) {
                this.currentGame.catapultes = 0;
            }
            const knowHistory2 = this.currentGame.history.some(obj => obj.stepId === 'village-1');
            if (adventure == "2") {
                if (!knowHistory2 || this.isInFirstAdventure(this.currentGame.stepId)) {
                    if (!knowHistory2) {
                        this.currentGame.discovery.push(('village-1'));
                    }
                    this.currentGame.history.push({ path: 'VDN2', stepId: 'village-1' });
                    this.currentGame.stepId = 'village-1';
                    this.currentGame.path = 'VDN2';
                    this.currentGame.player = null;
                }
            } else {
                if (knowHistory2) {
                    if (!this.currentGame.history.some(obj => obj.stepId === 'start-1')) {
                        this.currentGame.discovery.push(('start-1'));
                    }
                    if (!this.isInFirstAdventure(this.currentGame.stepId)) {
                        this.currentGame.history.push({ path: 'VDN1', stepId: 'start-1' });
                        this.currentGame.stepId = 'start-1';
                        this.currentGame.path = 'VDN1';
                        this.currentGame.player = null;
                    }
                }
            }
        }
        const followingSteps = this.getFollowingSteps(this.currentGame.stepId);
        if (this.currentGame.player && ['brandon', 'marlene', 'zblugzor-2', 'marlene-2'].includes(this.currentGame.player) && this.currentGame.stepId !== 'game-over') {
            const reStep = Object.assign({}, this.GamePaths[this.currentGame.player].find(obj => obj.id == 're-' + this.currentGame.player));
            await this.showImage(reStep.img);
            if (reStep.clickZones) {
                for (const newClickZone of reStep.clickZones) {
                    if (newClickZone.toStep == null && newClickZone.isRe) {
                        newClickZone.toStep = this.currentGame.stepId;
                    }
                    this.addClickableZone(newClickZone, followingSteps);
                }
            }
        } else {
            return await this.applyStep(this.currentGame.stepId, false, followingSteps);
        }
    },
    resetGame: function () {

        // Déterminer l'histoire depuis laquelle le reset est effectué
        const adventure = this.currentGame.path === "HEPETT" ? "2" : "1";
        const startStep = adventure === "2" ? "village-1" : "start-1";
        const startPath = adventure === "2" ? "VDN2" : "VDN1";

        // Conserver uniquement l'historique précédent
        const history = [...(this.currentGame.history ?? [])];

        // Ajouter le retour au village de Noël
        history.push({
            path: startPath,
            stepId: startStep
        });

        // Créer une sauvegarde entièrement neuve
        const newGame = {
            history: history,
            stepId: startStep,
            path: startPath,
            player: null,

            level: {
                stepId: startStep,
                path: startPath
            },

            discovery: [startStep],
            catapultes: 0,
            tickets: 0,
            jetons: 0,
            deads: 0,
            deads2: 0,
            snakeMaxScore: 0,

            hasBag: false,
            bagContent: null,
            draggableObjects: {},

            electricianUnlocked: false,
            trappeUnlocked: false,
            HEPETTAccess1: false,
            HEPETTAccess2: false,
            marleneInLand: false
        };

        // Remplacer intégralement l'ancienne sauvegarde
        localStorage.setItem(
            "currentGame",
            JSON.stringify(newGame)
        );

        // Réinitialiser le sac
        this.Objects.resetBag();

        // Remplacer la partie en mémoire
        this.currentGame = newGame;
        this.Objects.currentGame = this.currentGame;

        // Réinitialiser les objets
        this.Objects.createDraggableObjects();

        // Sauvegarder la nouvelle partie
        this.saveGameInLS();

        // Actualiser l'histoire dans l'URL
        const url = new URL(window.location.href);
        url.searchParams.set("adventure", adventure);
        window.history.replaceState(window.history.state, "", url.href);

        // Afficher l'étape de départ sans recharger la page
        this.isArrivingToGame = true;
        return this.applyStep(startStep);
    },
    isThrowStep: (id) => ["page-suspens", "page-suspens-bis", "continuer-plus-haut", "m-104", "m-192", "m-187"].includes(id),
    getFollowingSteps: function (toStepId) {
        let followingSteps = null;
        if (this.isThrowStep(toStepId)) {
            const Steps = this.GamePaths[this.currentGame.path];
            const getPreviousStepId = (previousStepId, index) => {
                const previousStep = Steps.find(obj => obj.id == previousStepId);
                if (previousStep) {
                    if (previousStep.isThrowStep) {
                        return getPreviousStepId(this.currentGame.history[index--].stepId, index);
                    } else {
                        const previousStepZones = previousStep.clickZones;
                        for (const zone of previousStepZones) {
                            if (zone.throwSteps) {
                                followingSteps = [];
                                let throws = zone.throwSteps;
                                if (!Array.isArray(zone.throwSteps) && zone.toStepCondition) {
                                    throws = zone.throwSteps[zone.toStepCondition(this.currentGame)];
                                }
                                for (var i = throws.indexOf(toStepId) + 1; i < throws.length; i++) {
                                    followingSteps.push(throws[i]);
                                }
                                if (zone.toStepCondition) {
                                    followingSteps.push(zone.toStepCondition(this.currentGame))
                                } else if (zone.toStep) {
                                    followingSteps.push(zone.toStep);
                                }
                            }
                        }
                    }
                }
            }
            const i = this.currentGame.history.length - 2;
            const previousStepId = this.currentGame.history[i].stepId;
            getPreviousStepId(previousStepId, i);
        }
        return followingSteps;
    },
    encodeText: function (text) {
        return btoa(text.trim().toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
    },
    isInFirstAdventure: function (stepId) {
        const paths = ["SLPPE", "reunification1", "brandon", "marlene", "game-over", "VDN1"];
        return paths.some(path =>
            this.GamePaths[path]?.some(step => step.id === stepId)
        );
    },
    showImage: function (src, overlay = null) {
        return new Promise((resolve) => {
            const img = overlay ? new Image() : this.imageEl;

            const cleanup = () => {
                img.removeEventListener('load', onLoad);
                img.removeEventListener('error', onError);
            };

            const onLoad = () => {
                cleanup();
                this.resizeTextLabel();
                resolve(img);
            };

            const onError = () => {
                cleanup();

                if (overlay) {
                    img.remove();
                    console.error("Unable to find overlay:", src);
                }

                resolve(null);
            };

            img.addEventListener('load', onLoad);
            img.addEventListener('error', onError);

            if (overlay) {
                img.classList.add("gif-overlay");
                if (overlay.class) {
                    img.classList.add(
                        ...overlay.class.trim().split(/\s+/).map(c => "gif-" + c)
                    );
                }
                this.imageEl.parentNode.appendChild(img);
            } else {
                img.classList.add("current-img");
            }

            if (src == null && !overlay) {
                const width = 1080;
                const height = 1920;

                const svg = `<svg xmlns="http://www.w3.org/2000/svg"
                width="${width}" height="${height}">
                <rect width="100%" height="100%" fill="black"/>
            </svg>`;

                img.src = "data:image/svg+xml," + encodeURIComponent(svg);
            } else {
                img.src = 'media/image/' + src;
            }
        });
    },
    addClickableZone: function (clickZone, followingSteps = null) {

        // Réserver certaines zones au mode admin
        if (clickZone.adminOnly && !this.adminMode) {
            return;
        }

        if (
            typeof clickZone.condition === "function" &&
            !clickZone.condition(this.currentGame)
        ) {
            return;
        }

        const zone = this.createZone(clickZone.toStep, clickZone);

        // Afficher une image dans la zone cliquable
        if (clickZone.img) {
            const src = `media/objets/${ObjectMedias[clickZone.img] ?? clickZone.img + ".png"}`;
            Object.assign(zone.style, {
                backgroundImage: this.adminMode
                    ? `linear-gradient(rgba(0, 100, 255, 0.25), rgba(0, 100, 255, 0.25)), url("${src}")`
                    : `url("${src}")`,
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                backgroundColor: "transparent"
            });
        }

        this.gameContainer.appendChild(zone);

        if (clickZone.vote) {
            zone.classList.add("vote-zone");
            zone.style.touchAction = "manipulation";
            zone.style.pointerEvents = "none";
            return;
        }

        // Zone de déplacement par clics
        if (clickZone.clickMove) {

            zone.classList.add("click-move-zone");

            Object.assign(zone.style, {
                touchAction: "manipulation",
                userSelect: "none",
                pointerEvents: "none"
            });

            return;
        }

        // NOUVEAU : extraction d'un objet depuis un stock
        if (clickZone.extractObject) {

            const config = clickZone.extractObject;

            if (config.stock) {

                this.Objects.showExtractionStock(
                    zone,
                    clickZone.spriteId,
                    config
                ).then(canvas => {

                    if (canvas && zone.isConnected) {
                        this.Objects.enableObjectExtraction(
                            zone,
                            config
                        );
                    }

                }).catch(error => {
                    console.error("Erreur de création du stock :", error);
                });

            } else {

                this.Objects.enableObjectExtraction(
                    zone,
                    config
                );
            }

            return;
        }

        zone.onclick = async () => {
            // Gestion du clavier numérique
            if (clickZone.key != null) {

                const input = document.getElementById("mdp-input");

                if (!input) return;

                if (clickZone.key === "removeDigit") {

                    input.value = input.value.slice(0, -1);

                } else if (/^[0-9*#]$/.test(clickZone.key)) {

                    if (input.maxLength < 0 ||
                        input.value.length < input.maxLength) {

                        input.value += clickZone.key;
                    }
                }

                return;
            }

            // Gestion de la vitesse de rotation
            // Accélérer la rotation
            // Accélérer tous les sprites en rotation
            // Accélérer les sprites tournants
            // Accélérer les sprites tournants
            if (clickZone.accelerateRotation) {

                this.currentRotatingSprites.forEach(id => {

                    const speed = this.rotationSpeeds[id];

                    //console.log("Vitesse avant accélération :", id, speed);

                    if (speed !== undefined) {

                        this.changeRotationSpeed(id, 1.25);

                        // Calculer la vitesse après accélération
                        const newSpeed = speed * 1.25;

                        //console.log("Nouvelle vitesse :", newSpeed);

                        if (newSpeed > 1500) {
                            this.currentGame.lavelingeTooFast = true;
                        }
                    }
                });

                if (this.currentGame.lavelingeTooFast) {
                    return this.applyStep("HEPETT-lave-linge-trop-rapide");
                }

                return;
            }

            // Ralentir les sprites tournants
            if (clickZone.slowRotation) {

                this.currentRotatingSprites.forEach(id => {

                    const speed = this.rotationSpeeds[id];

                    //console.log("Ralentissement :", id, speed);

                    if (speed !== undefined) {
                        this.changeRotationSpeed(id, 0.8);
                    }
                });

                return;
            }

            if (clickZone.resetSudoku) {
                this.Sudoku.resetGrid();
                return;
            }

            if (clickZone.reset) {
                return this.resetGame();
            }

            if (clickZone.manageCatapultes && typeof clickZone.manageCatapultes == 'function') {
                return this.managingCatapultes(clickZone.manageCatapultes);
            }

            if (clickZone.pickUpBag) {
                if (!this.currentGame.hasBag) {
                    this.currentGame.hasBag = true;
                    return await this.applyStep('m2-31');
                }
            }

            if (clickZone.fillReceptacles) {

                if (!this.adminMode) return;

                this.Objects.fillReceptacles(
                    clickZone.fillReceptacles
                );

                return;
            }

            if (clickZone.addObject) {
                await this.Objects.addObject(clickZone);

                if (this.Coverage.config) {
                    await this.Coverage.checkCoverage();
                }
                return;
            }

            if (clickZone.giveBagObject) {

                const success = await this.Objects.giveBagObject(
                    clickZone.giveBagObject
                );

                if (!success) return;
            }

            if (clickZone.isBack) {
                clearInterval(this.intervalId);
                this.currentGame.history.pop();
            }

            if (clickZone.toStepCondition) {

                // Actualiser le contenu du lave-linge au moment du clic
                if (this.currentGame.stepId === "HEPETT-lave-linge") {

                    const occupant = Object.entries(
                        this.currentGame.draggableObjects ?? {}
                    ).find(([objectId, data]) =>
                        data.stepId === this.currentGame.stepId &&
                        data.receptacleId === "lave-linge" &&
                        !data.consumed &&
                        !data.inBag
                    );

                    this.currentGame.lavelingeContent = occupant?.[1]?.type ?? null;

                    this.currentGame.laveLingeVide = !this.currentGame.lavelingeContent;

                    //console.log("Contenu :", this.currentGame.lavelingeContent);
                    //console.log("Lave-linge vide :", this.currentGame.laveLingeVide);
                }

                clickZone.toStep = clickZone.toStepCondition(this.currentGame);

                if (clickZone.blockIfNull && clickZone.toStep === null) {
                    return;
                }
            }
            let toStepId = clickZone.toStep;

            if (toStepId == "demolir-machine") {
                clearInterval(this.intervalId);
                delete this.currentGame.endTime;
            }

            if (clickZone.testPwd) {
                const input = document.getElementById("mdp-input");

                if (input.value) {
                    const inputValue = this.encodeText(input.value);

                    if (inputValue == this.MDP) {
                        return await this.applyStep(
                            clickZone.testPwd.correct.toStep,
                            clickZone.isBack,
                            followingSteps
                        );
                    } else {
                        return await this.applyStep(
                            clickZone.testPwd.incorrect.toStep,
                            clickZone.isBack,
                            followingSteps
                        );
                    }
                } else {
                    return false;
                }
            }

            if (clickZone.testInput) {

                const input = document.getElementById("mdp-input");
                const config = clickZone.testInput;

                if (!input?.value.trim()) return;

                const normalize = value => String(value)
                    .trim()
                    .toLowerCase()
                    .normalize("NFD")
                    .replace(/[\u0300-\u036f]/g, "")
                    .replace(/\s+/g, " ");

                const correct =
                    normalize(input.value) === normalize(config.answer);

                return await this.applyStep(
                    correct
                        ? config.correct.toStep
                        : config.incorrect.toStep,
                    clickZone.isBack,
                    followingSteps
                );
            }

            // add time to machine construction
            if (
                toStepId == 'time-machine-construct' &&
                !clickZone.addTime &&
                !clickZone.isRe
            ) {
                delete this.currentGame.endTime;
            }

            if (clickZone.randomSteps) {
                toStepId = clickZone.randomSteps[
                    Math.floor(Math.random() * clickZone.randomSteps.length)
                ];
            }

            if (clickZone.toSavedStep) {
                toStepId = this.currentGame.saveStepId;
                this.currentGame.path = this.currentGame.player;

                delete this.currentGame.endTime;
                delete this.currentGame.remainingTime;
            }

            if (!clickZone.isBack) {
                let throws;

                if (Array.isArray(clickZone.throwSteps)) {
                    throws = clickZone.throwSteps;
                } else if (
                    clickZone.throwSteps &&
                    clickZone.throwSteps[toStepId]
                ) {
                    throws = clickZone.throwSteps[toStepId];
                }

                if (clickZone.toStep && throws) {
                    followingSteps = [];

                    if (throws) {
                        for (var i = 1; i < throws.length; i++) {
                            followingSteps.push(throws[i]);
                        }

                        followingSteps.push(toStepId);
                        toStepId = throws[0];
                    }

                } else if (
                    clickZone.toStep == null &&
                    followingSteps &&
                    followingSteps.length > 0
                ) {
                    toStepId = followingSteps.shift();
                }
            }

            // Mémoriser le changement d'histoire via le miroir
            if (clickZone.spriteId === 'miroir') {

                if (this.currentGame.path === 'SLPPE' && clickZone.path === 'HEPETT') {
                    this.currentGame.fromSLPPEMirror = true;
                }

                if (this.currentGame.path === 'HEPETT' && clickZone.path === 'SLPPE') {
                    delete this.currentGame.fromSLPPEMirror;
                }
            }

            if (clickZone.path) {
                if (clickZone.throwSteps) {
                    this.currentGame.nextPath = clickZone.path;
                } else {
                    this.currentGame.path = clickZone.path;
                }

                if (
                    ['brandon', 'marlene', 'marlene2', 'zblugzor2']
                        .includes(clickZone.path)
                ) {
                    this.currentGame.player = clickZone.path;
                }
            }

            // Changement conditionnel de chemin
            if (typeof clickZone.toPathCondition === "function") {
                const nextPath = clickZone.toPathCondition(this.currentGame, toStepId);

                if (nextPath) {
                    this.currentGame.path = nextPath;
                }
            }

            if (clickZone.isBack) {
                followingSteps = this.getFollowingSteps(toStepId);
            }

            // Configurer le temps du programme du lave-linge
            if (
                this.currentGame.stepId === "HEPETT-lave-linge-choisir-programme" &&
                clickZone.timer
            ) {

                // Vérifier la disponibilité d'un jeton
                if ((this.currentGame.jetons ?? 0) <= 0) {
                    return await this.applyStep("HEPETT-lave-linge-demande-jeton");
                }

                // Consommer le jeton au lancement du programme
                this.currentGame.jetons -= 1;
                delete this.currentGame.laveLingeJetonInsere;
                // Réinitialiser les objets pour le prochain lavage
                this.Objects.removeStepObjects("HEPETT-lave-linge");

                this.currentGame.laveLingeDuration = clickZone.timer;

                this.currentGame.laveLingeEndTime =
                    Date.now() + clickZone.timer * 1000;

                this.currentGame.lavelingeUneHeure =
                    this.currentGame.laveLingeDuration === 3599;

                this.currentGame.laveLingeRemainingTime = clickZone.timer;

                this.saveGameInLS();
            }

            if (clickZone.setFlag) {
                this.currentGame[clickZone.setFlag] = true;
            }

            await this.applyStep(
                toStepId,
                clickZone.isBack,
                followingSteps
            );
        };
    },
    getTotalSteps: function () {
        let n = 0;
        for (const path in this.GamePaths) {
            if (path !== 'bouzin') {
                n += this.GamePaths[path].length;
            }
        }
        return n - 3;
    },
    addDiscoveredStep: function (id) {
        if (!this.currentGame.discovery.includes(id)) {
            this.currentGame.discovery.push(id);
        }
    },
    getAdventureDiscoveryPercent: function (adventure) {

        const paths = [
            ...(this.ADVENTURE_PATHS[adventure] ?? []),
            ...this.ADVENTURE_PATHS.common
        ];
        // Récupérer toutes les étapes de l'histoire
        const steps = paths.flatMap(
            path => this.GamePaths[path] ?? []
        );

        // Récupérer les identifiants uniques
        const stepIds = new Set(
            steps.map(step => step.id)
        );

        // Compter les étapes découvertes dans cette histoire
        const discovered = new Set(
            this.currentGame.discovery
        );

        const discoveredCount = [...stepIds].filter(
            id => discovered.has(id)
        ).length;

        return stepIds.size > 0
            ? Math.round(discoveredCount / stepIds.size * 100)
            : 0;
    },
    updateDiscoveryPercent: function () {
        this.discoveryPercent = this.getAdventureDiscoveryPercent(1);
        this.discoveryPercent2 = this.getAdventureDiscoveryPercent(2);
    },
    applyStep: async function (id, isBack = false, followingSteps = null) {
        const stepRenderId = this._stepRenderId = (this._stepRenderId ?? 0) + 1;
        this.Coverage.reset();
        this.Sudoku.reset();
        this.Snake.reset();
        //console.log(id, isBack, followingSteps)
        if (id == 'start-1' || id == 'village-1') {
            this.currentGame.player = null;
            delete this.currentGame.endTime;
            delete this.currentGame.remainingTime;
            delete this.currentGame.saveStepId;
        }
        if (id == "fabrique-de-catapultes") {
            document.querySelector('#catapultes-container').style.display = 'block';
        }
        if (id === "HEPETT-porte-salle-des-machines") {
            this.currentGame.lavelingeContent = null;
            this.currentGame.laveLingeVide = !this.currentGame.lavelingeContent;
        }
        if (id === "HEPETT-lave-linge-en-marche") {
            this.currentGame.lavelingeTooFast = false;
        }

        this.removeElementsFromPreviousStep();
        // get step by id
        let step;
        if (id == 'bouzin') {
            step = this.GamePaths.bouzin;
        } else {
            if (!this.isThrowStep(id) && this.currentGame.nextPath) {
                this.currentGame.path = this.currentGame.nextPath;
                delete this.currentGame.nextPath;
            }
            const pathSteps = this.GamePaths[this.currentGame.path];
            if (pathSteps) {
                step = pathSteps.find(obj => obj?.id === id);
            } else {
                return console.error("Le chemin '" + this.currentGame.path + "' est introuvable.")
            }
        }
        if (!step) {
            console.error("Unable to find step: " + id + " for player " + this.currentGame.player + " (check also path)");
            return await this.applyStep('bouzin');
        } else {
            const path = this.currentGame.path;

            // Retrouver l'histoire d'origine lors d'une transition
            const levelPath = path === "Transition"
                ? (this.currentGame.history ?? []).findLast(entry =>
                    this.ADVENTURE_PATHS[1].includes(entry.path) ||
                    this.ADVENTURE_PATHS[2].includes(entry.path)
                )?.path
                : path;

            if (this.ADVENTURE_PATHS[1].includes(levelPath)) {
                this.currentGame.level = { stepId: "start-1", path: "VDN1" };
            } else if (this.ADVENTURE_PATHS[2].includes(levelPath)) {
                this.currentGame.level = { stepId: "village-1", path: "VDN2" };
            }
            this.addDiscoveredStep(step.id);
            this.updateDiscoveryPercent();
            if (this.adminMode) {
                document.getElementById("stepId-text").style.display = 'block';
                document.getElementById("stepId-text").textContent = id + ": " + step.img;
            }
        }
        this.updateAudio(step);

        if (id === "game-over" && !this.isArrivingToGame) {

            // Vider le sac de Marlène s'il contient un œuf
            if (this.currentGame.player === "marlene") {

                const bagId = this.currentGame.bagContent?.id;

                const bagObject =
                    this.currentGame.draggableObjects?.[bagId];

                if (["oeuf", "oeuf-rigolo", "beurre", "farine"].includes(bagObject?.type)) {

                    delete this.currentGame.draggableObjects[bagId];

                    this.currentGame.bagContent = {};

                    document.getElementById(bagId)?.remove();

                    this.saveGameInLS();
                }
            }

            if (this.currentGame.level?.stepId === "start-1") {
                this.currentGame.deads += 1;

            } else if (this.currentGame.level?.stepId === "village-1") {
                this.currentGame.deads2 += 1;

                // Restaurer Kristina à son emplacement initial
                this.Objects.restoreKristen();
            }
        }

        if (step.isSaveStep) {
            this.currentGame.saveStepId = id;
        }
        if (!this.Objects.manageAdminRiverHistory(step, isBack, this.isArrivingToGame)) {
            this.Objects.prepareStepObjects(step);
        }

        if (
            this.currentGame.stepId === "reu2-269" &&
            step.id === "reu2-263"
        ) {
            const savedVote = this.currentGame.votePause;

            this.currentGame.votePause = {
                ...savedVote,
                stepId: "reu2-263",
                path: "reunification2",
                kind: "pause",
                pauseDone: true,
                forcedLoss: true
            };
        }

        this.currentGame.stepId = step.id;
        this.updatePremiumBadge();
        if (this.isArrivingToGame && step.video && step.atEndStep) {
            this.isArrivingToGame = false;
            return await this.onVideoEnd(step);
        }
        // show image
        if (!step.video || step.img != null) {
            const loadedImage = await this.showImage(step.img);

            if (!loadedImage) {
                console.error(
                    "Unable to find image: " + id +
                    " for player " + this.currentGame.player
                );

                if (id !== "bouzin") {
                    return await this.applyStep("bouzin");
                }

                await this.showImage(null);
            }
        }

        if (step.video) {
            await this.playVideo(step);
        } else if (this.readingVideoId) {
            this.stopVideo();
            delete this.readingVideoId;
        }
        // add click zones
        if (step.clickZones) {
            for (const newClickZone of step.clickZones) {
                if (step.id == 'm2-30' && this.currentGame.hasBag && newClickZone.pickUpBag) {
                    continue;
                }
                this.addClickableZone(newClickZone, followingSteps);
            }
        }
        // add input
        if (step.onInput) {
            this.showStepInput(step.onInput);
        }

        // Manage game history
        if (!isBack) {
            const currentStep = {
                path: this.currentGame.path,
                stepId: this.currentGame.stepId
            };
            if (!this.isArrivingToGame) {
                this.currentGame.history.push(currentStep);
            } else {
                this.isArrivingToGame = false;
                if (this.currentGame.history.length == 0) {
                    this.currentGame.history.push(currentStep);
                }
            }
        }
        // Save game in localStorage
        this.saveGameInLS();
        if (this.adminMode && this.currentGame.history.length > 1) {
            this.addClickableZone({
                "toStep": this.currentGame.history[this.currentGame.history.length - 2].stepId,
                "type": 'arrow',
                "path": this.currentGame.history[this.currentGame.history.length - 2].path,
                "isBack": true,
                'pos': {
                    'left': 4,
                    'top': 2,
                    'width': 27,
                    'height': 9,
                    'rotate': 180
                }
            })
        }
        if (Array.isArray(step.gif)) {
            for (const gif of step.gif) {
                this.showImage(gif.src, { class: gif.class });
            }
        }
        if (step.id == 'time-machine-construct') {
            document.querySelector('.chrono-wrapper').classList.add('visible');
            this.startCountDown();
        }
        if (["fabrique-de-catapultes", "fabrique-de-catapultes-2"].includes(step.id)) {
            this.currentGame.catapultes = 0;
        }
        if (step.id == "TROP-TARD4") {
            delete this.currentGame.remainingTime;
        }
        if (step.id == "game-win") {
            const stats = "Tu as découvert " + this.discoveryPercent + " % des étapes.</b></br>Tu es mort " + this.currentGame.deads + " fois.";
            document.getElementById("stats-BG").style.display = 'block';
            document.getElementById("stats-BG").innerHTML = stats;
            this.currentGame.playerWin = true;
        }
        if (step.id == "reu2-267") {
            this.currentGame.playerWinGame2 = true;
            this.currentGame.YglorgWin = false;
        }
        if (step.id == "reu2-266") {
            this.currentGame.playerWinGame2 = false;
            this.currentGame.YglorgWin = true;
        }

        // Démarrer le timer du lave-linge
        if (step.id === "HEPETT-lave-linge-en-marche") {
            this.startLaveLingeCountDown();
        }

        // Affichage des sprites
        if (step.sprite) {

            // Accepter aussi bien un objet unique qu'un tableau
            const sprites = Array.isArray(step.sprite)
                ? step.sprite
                : step.sprite ? [step.sprite] : [];

            for (const sprite of sprites) {
                if (this._stepRenderId !== stepRenderId) return;

                // Vérifier la condition individuelle
                if (
                    !sprite.condition ||
                    sprite.condition(this.currentGame)
                ) {
                    const imageId = sprite.id === "lavelingeContent"
                        ? this.currentGame.lavelingeContent
                        : sprite.id;

                    const randomBetween = (min, max) =>
                        Math.random() * (max - min) + min;

                    const getRandomValue = (value) => {
                        if (Array.isArray(value)) {
                            return randomBetween(value[0], value[1]);
                        }
                        return value;
                    };

                    if (!imageId) {
                        console.error("Aucun objet dans le lave-linge !");
                        continue;
                    }

                    const renderedSprite = await this.Objects.showSprite(
                        imageId,
                        getRandomValue(sprite.left),
                        getRandomValue(sprite.top),
                        getRandomValue(sprite.width),
                        getRandomValue(sprite.rotation ?? 0)
                    );

                    if (this._stepRenderId !== stepRenderId) {
                        renderedSprite?.remove();
                        return;
                    }
                }
            }
        }
        if (step.rotatingSprites) {

            this.currentRotatingSprites = [];

            for (const config of step.rotatingSprites) {

                const imageId = config.id === "lavelingeContent"
                    ? this.currentGame.lavelingeContent
                    : config.id;

                if (!imageId) {
                    console.error("Aucun objet dans le lave-linge !");
                    continue;
                }

                const sprite = await this.Objects.showSprite(
                    imageId,
                    config.left,
                    config.top,
                    config.width ?? 15
                );

                if (!sprite) {
                    console.error("Impossible d'afficher le sprite :", imageId);
                    continue;
                }

                this.currentRotatingSprites.push(imageId);

                this.startSpriteRotation(
                    sprite,
                    config.speed ?? 180
                );
            }
        }
        if (step.id === "statistiques" && ["SLPPE", "HEPETT"].includes(this.currentGame.path)) {
            this.showStatistics();
        }
        if (this.currentGame.path == 'SLPPE') {
            if (["non-sincere-2", "SLPPE-premium-ticket"].includes(step.id)) {
                this.currentGame.tickets += 1;
            }
            if (step.id == "piscine-1") {
                this.currentGame.tickets -= 1;
            }
        }
        if (this.currentGame.path === 'HEPETT') {
            if (["HEPETT-premium-non-sincere", "HEPETT-premium-jeton"].includes(step.id)) {
                this.currentGame.jetons += 1;
            }

            if (
                step.id === "HEPETT-tigre-ascenseur-0-victoire" &&
                !this.currentGame.HEPETTAccess1
            ) {
                this.currentGame.HEPETTAccess1 = true;
                this.currentGame.HEPETTCloud1Pending = true;

                this.saveGameInLS();
            }

            if (
                step.id === "HEPETT-serveur-ascenseur-1-victoire" &&
                !this.currentGame.HEPETTAccess2
            ) {
                this.currentGame.HEPETTAccess2 = true;
                this.currentGame.HEPETTCloud2Pending = true;

                this.saveGameInLS();
            }
        }
        if (step.id == "m2-30" && !this.currentGame.hasBag) {
            await this.Objects.showSprite("bag", 10, 40, 25);
        }

        // Garantir la présence du sac lors de la réunification
        if (step.id === "reu2-227") {
            this.currentGame.hasBag = true;
        }

        await this.Objects.manageBagView(step);

        // Donner automatiquement un objet à l'arrivée dans une étape
        const bagReward = step.giveBagObjectOnEnter;

        if (
            bagReward &&
            this.currentGame.hasBag &&
            (!this.currentGame.bagContent?.id || step.id === "reu2-227") &&
            (!bagReward.condition || bagReward.condition(this.currentGame))
        ) {
            await this.Objects.giveBagObject(
                step.id === "reu2-227" ? {
                    ...bagReward,
                    dropPrevious: {
                        stepId: step.id,
                        left: 40,
                        top: 65
                    },
                    reuseExisting: true
                } : bagReward
            );
        }

        if (step.sudoku) {
            await this.Sudoku.init(step.sudoku);
        }

        if (step.snakeBrandon) {
            await this.Snake.init(step.snakeBrandon);
        }

        if (step.snakeMarlene) {
            await this.Snake.init(step.snakeMarlene);
        }

        if (step.id == "snake-score") {
            document.getElementById("snake-score").style.display = 'block';
            document.getElementById("snake-max-score").style.display = 'block';
            document.getElementById("snake-score").innerHTML = this.Snake.score;
            document.getElementById("snake-max-score").innerHTML = this.currentGame.snakeMaxScore;
        }

        await this.Objects.showDraggableObjects();
        if (step.showPirogue) {
            await this.Objects.showPirogue();
        }

        if (step.clickMove) {
            await this.initClickMove(step.clickMove);
        }

        if (step.vote) {
            this.initVote(step.vote);
        }

        if (step.id === "zz2-108") {
            document.querySelectorAll("#draggable-container .draggable")
                .forEach(el => el.style.pointerEvents = "none");
        }

        if (step.coverage) {
            this.Coverage.init(step.coverage);

            this.Coverage.calculateCoverage();
            this.Coverage.showDebug();
        }

        if (step.spriteMove) {
            await this.Objects.animateSpriteMove(step.spriteMove);
        }

        if (step.id === "HEPETT-corridor") {
            if (this._stepRenderId !== stepRenderId) return;

            await this.animateHEPETTClouds(step, followingSteps, stepRenderId);

            if (this._stepRenderId !== stepRenderId) return;
        }

        this.updateAdventureUrl();
    },
    createZone: function (id, clickZone) {
        if (!id) {
            id = Math.random().toString(36).substring(2, 10);
        }
        const z = document.createElement('a');
        z.id = id + '-zone';
        z.className = 'clickable-zone' +
            (clickZone.type ? ' clickable-' + clickZone.type : '');

        if (clickZone.spriteId) {
            z.style.display = "none";
            requestAnimationFrame(() => {
                this.bindZoneToSprite(z, clickZone.spriteId);
            });

        } else if (clickZone.pos) {

            z.style.left = clickZone.pos.left + "%";
            z.style.top = clickZone.pos.top + "%";
            z.style.width = clickZone.pos.width + "%";
            if (clickZone.pos.height) {
                z.style.height = clickZone.pos.height + "%";
            }
            if (clickZone.pos['aspect-ratio']) {
                z.style['aspect-ratio'] =
                    clickZone.pos['aspect-ratio'];
            }
            if (clickZone.pos.rotate) {
                z.style.transform =
                    "rotate(" + clickZone.pos.rotate + "deg)";
            }
        }

        if (this.adminMode) {
            if (clickZone.isBack) {
                z.classList.add('clickable-back');
            } else {
                z.classList.add('adminMode');
            }
        }

        return z;
    },
    bindZoneToSprite: function (zone, spriteId) {

        const update = () => {

            if (!zone.isConnected) return;

            const sprite = document.getElementById(spriteId);

            if (!sprite) {
                zone.style.display = "none";
            } else {

                const rect = sprite.getBoundingClientRect();
                const parent = this.gameContainer.getBoundingClientRect();

                zone.style.left = `${rect.left - parent.left}px`;
                zone.style.top = `${rect.top - parent.top}px`;

                zone.style.width = `${rect.width}px`;
                zone.style.height = `${rect.height}px`;

                zone.style.display =
                    rect.width && rect.height ? "block" : "none";
            }

            requestAnimationFrame(update);
        };

        requestAnimationFrame(update);
    },
    showStatistics: function () {

        const path = this.currentGame.path;

        const isAdventure2 = path === "HEPETT";

        const deads = isAdventure2
            ? this.currentGame.deads2
            : this.currentGame.deads;

        const percent = isAdventure2
            ? this.discoveryPercent2
            : this.discoveryPercent;

        const deadsEl = document.getElementById(
            `${path}-stats-game-over`
        );

        const percentEl = document.getElementById(
            `${path}-stats-percent`
        );

        deadsEl.style.display = "block";
        percentEl.style.display = "block";

        deadsEl.textContent = deads;
        percentEl.textContent = `${percent} %`;
    },
    resizeTextLabel: function () {

        const img = this.imageEl;
        if (!img) return;

        const baseHeight = 900;

        const h = img.clientHeight;
        if (!h) return;

        const scale = h / baseHeight;

        document.querySelectorAll('.text-label:not(.text-number)')
            .forEach(el => {
                const baseFontPx = 22;
                el.style.fontSize = `${baseFontPx * scale}px`;
            });

        document.querySelectorAll('.text-label.text-number')
            .forEach(el => {
                const baseFontPx = 78;
                el.style.fontSize = `${baseFontPx * scale}px`;
            });

        // Redimensionnement de la police du champ de texte
        const input = document.getElementById('mdp-input');

        if (input) {

            const fontSize = input.dataset.fontSize
                ? `${Number(input.dataset.fontSize) * scale}px`
                : "";

            input.style.fontSize = fontSize;

            document.querySelector('.input-group')
                .style.fontSize = fontSize;
        }
    },

    removeElementsFromPreviousStep: function () {
        this.stopVote();
        Object.keys(this.rotationAnimations).forEach(id => {
            this.stopSpriteRotation(id);
        });
        this.currentRotatingSprites = [];
        this.Objects.removeSprites('draggable');
        this.Objects.removeSprites('bag');
        this.Objects.removeReceptacles();

        document.querySelectorAll('.img-wrapper .custom-sprite')
            .forEach(el => {
                if (!el.closest('#attached-bag-container')) {
                    el.remove();
                }
            });

        if (
            this.readingVideoId &&
            this.onEndsVideo[this.readingVideoId]
        ) {
            this.videoEl.removeEventListener(
                'ended',
                this.onEndsVideo[this.readingVideoId]
            );

            delete this.onEndsVideo[this.readingVideoId];
        }

        document.querySelectorAll('.clickable-zone')
            .forEach(el => el.remove());

        document.querySelectorAll('.gif-overlay')
            .forEach(el => el.remove());

        document.querySelector('.chrono-wrapper')
            .classList.remove('visible');

        document.querySelector('.chrono-wrapper')
            .classList.remove('chrono-lave-linge');

        const inputGroup = document.querySelector('.input-group');

        inputGroup.classList.remove(
            'visible',
            'wrap-placeholder',
            'square'
        );

        delete inputGroup.dataset.placeholder;

        document.getElementById("mdp-input").value = "";

        clearInterval(this.intervalId);

        document.getElementById("loading-text").style.display = 'none';

        this.cataEl.innerHTML = "";

        document.getElementById("stats-BG").style.display = "none";

        document.getElementById("SLPPE-stats-game-over").style.display = "none";
        document.getElementById("SLPPE-stats-percent").style.display = "none";

        document.getElementById("snake-score").style.display = 'none';
        document.getElementById("snake-max-score").style.display = 'none';

        document.getElementById("HEPETT-stats-game-over").style.display = "none";
        document.getElementById("HEPETT-stats-percent").style.display = "none";

        // Arrêter le timer du lave-linge
        clearInterval(this.laveLingeInterval);
        delete this.currentGame.laveLingeEndTime;
        delete this.currentGame.laveLingeStartTime;
        delete this.currentGame.laveLingeRemainingTime;

        // Masquer le chrono commun
        document.querySelector('.chrono-wrapper')
            .classList.remove('visible');

        const boutonFinLavage = document.getElementById("bouton-fin-lavage");

        if (boutonFinLavage) {
            boutonFinLavage.remove();
        }
    },
    showStepInput: function (config) {

        if (config === true) {
            config = {};
        }

        const group = document.querySelector('.input-group');
        const input = document.getElementById('mdp-input');
        const pos = config.pos ?? {};

        input.value = "";
        input.readOnly = config.readOnly ?? false;

        if (config.maxLength != null) {
            input.maxLength = config.maxLength;
        } else {
            input.removeAttribute("maxlength");
        }

        input.placeholder =
            config.placeholder ?? "Écris le mot magique ici ...";

        group.dataset.placeholder = input.placeholder;

        group.classList.toggle(
            "wrap-placeholder",
            config.wrapPlaceholder === true
        );

        group.classList.toggle(
            "square",
            config.square === true
        );

        Object.assign(group.style, {
            left: pos.left != null ? `${pos.left}%` : "",
            top: pos.top != null ? `${pos.top}%` : "",
            width: pos.width != null ? `${pos.width}%` : "",
            height: config.square || pos['aspect-ratio'] != null
                ? "auto"
                : pos.height != null ? `${pos.height}%` : "",

            aspectRatio: config.square
                ? "1 / 1"
                : pos['aspect-ratio'] ?? "",
            transform: pos.left != null ? "none" : "",
            backgroundColor: config.backgroundColor ?? "",
            zIndex: "140"
        });

        Object.assign(input.style, {
            color: config.color ?? "",
            textAlign: config.textAlign ?? "",
            height: "100%",
            aspectRatio: "",
            boxSizing: "border-box",
            fontSize: "",
            fontFamily: config.fontFamily ?? "",
            fontWeight: config.fontWeight ?? ""
        });

        if (config.fontSize != null) {
            input.dataset.fontSize = config.fontSize;
        } else {
            delete input.dataset.fontSize;
        }

        group.classList.add('visible');

        this.resizeTextLabel();
    },
    initClickMove: async function (config) {

        const totalClicks = typeof config.clicks === "function"
            ? config.clicks()
            : (config.clicks ?? 100);
        const decaySpeed = config.decaySpeed ?? 10;
        const decayDelay = config.decayDelay ?? 300;

        const [fromLeft, fromTop] = config.from;
        const [toLeft, toTop] = config.to;

        let currentClicks = 0;
        let completed = false;

        const stepId = this.currentGame.stepId;
        const path = this.currentGame.path;

        // Récupérer la zone cliquable existante
        const zone = this.gameContainer.querySelector(
            ".click-move-zone"
        );

        if (!zone) {
            console.error("clickMove : zone cliquable introuvable");
            return;
        }

        // Créer le sprite au point A
        let sprite;

        try {

            sprite = await this.Objects.showSprite(
                config.id,
                fromLeft,
                fromTop,
                config.width ?? 15
            );

        } catch (error) {

            console.error("clickMove : erreur de chargement", error);
            return;
        }

        // Vérifier que le joueur est toujours sur la bonne étape
        const isActive = () =>
            zone.isConnected &&
            sprite.isConnected &&
            this.currentGame.stepId === stepId &&
            this.currentGame.path === path;

        if (!isActive()) {
            sprite.remove();
            return;
        }

        this.gameContainer.appendChild(sprite);

        sprite.classList.add("click-move-sprite");

        Object.assign(sprite.style, {
            position: "absolute",
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
            transition: "none"
        });

        // Activer la zone cliquable
        zone.style.pointerEvents = "auto";

        let lastClickTime = performance.now();
        let lastUpdateTime = lastClickTime;

        // Actualiser la position du sprite
        const updatePosition = () => {

            const progress = Math.max(
                0,
                Math.min(currentClicks / totalClicks, 1)
            );

            const left =
                fromLeft + (toLeft - fromLeft) * progress;

            const top =
                fromTop + (toTop - fromTop) * progress;

            sprite.style.left = `${left}%`;
            sprite.style.top = `${top}%`;
        };

        // Faire reculer progressivement le sprite
        const applyDecay = (now) => {

            const decayStart = Math.max(
                lastUpdateTime,
                lastClickTime + decayDelay
            );

            const elapsed = Math.max(
                0,
                now - decayStart
            ) / 1000;

            lastUpdateTime = now;

            if (elapsed > 0 && currentClicks > 0) {

                currentClicks = Math.max(
                    0,
                    currentClicks - decaySpeed * elapsed
                );

                updatePosition();
            }
        };

        // Boucle d'animation
        const animate = () => {

            if (completed || !isActive()) return;

            applyDecay(performance.now());

            requestAnimationFrame(animate);
        };

        // Initialisation
        updatePosition();

        requestAnimationFrame(animate);

        // Déplacement à chaque clic
        zone.onclick = async (event) => {

            event.preventDefault();

            if (completed || !isActive()) return;

            const now = performance.now();

            applyDecay(now);

            lastClickTime = now;

            currentClicks = Math.min(
                totalClicks,
                currentClicks + 1
            );

            updatePosition();

            // Le centre du sprite atteint le point B
            if (currentClicks >= totalClicks) {

                completed = true;

                zone.style.pointerEvents = "none";

                await this.sleep_ms(120);

                if (!isActive()) return;

                if (config.path) {
                    this.currentGame.path = config.path;
                }

                await this.applyStep(config.toStep);
            }
        };
    },
    saveGameInLS: function () {

        if (typeof localStorage === 'undefined') return;

        const savedGame = {
            ...this.currentGame,

            draggableObjects: Object.fromEntries(
                Object.entries(
                    this.currentGame.draggableObjects ?? {}
                ).filter(([id, data]) =>
                    !data.piroguePassenger ||
                    data.inBag ||
                    this.currentGame.bagContent?.id === id
                )
            )
        };

        localStorage.currentGame = JSON.stringify(savedGame);
    },
    getGameFromLS: function () {
        this.currentGame = {};
        if (typeof localStorage !== 'undefined' && localStorage.currentGame) {
            this.currentGame = JSON.parse(localStorage.currentGame);
        }
        // Migration des anciens noms de chemins
        const pathAliases = {
            "starter": "VDN1",
            "village": "VDN2",
            "Zblugzor": "reunification1"
        };

        const migratePath = path => {
            return pathAliases[path] ?? path;
        };

        let migrated = false;

        // Chemin actuel
        if (this.currentGame.path) {
            const newPath = migratePath(this.currentGame.path);

            if (newPath !== this.currentGame.path) {
                this.currentGame.path = newPath;
                migrated = true;
            }
        }

        // Chemin suivant éventuel
        if (this.currentGame.nextPath) {
            const newPath = migratePath(this.currentGame.nextPath);

            if (newPath !== this.currentGame.nextPath) {
                this.currentGame.nextPath = newPath;
                migrated = true;
            }
        }

        // Chemin du niveau de référence
        if (this.currentGame.level?.path) {
            const newPath = migratePath(this.currentGame.level.path);

            if (newPath !== this.currentGame.level.path) {
                this.currentGame.level.path = newPath;
                migrated = true;
            }
        }

        // Chemins présents dans l'historique
        if (Array.isArray(this.currentGame.history)) {

            this.currentGame.history.forEach(entry => {

                if (!entry.path) return;

                const newPath = migratePath(entry.path);

                if (newPath !== entry.path) {
                    entry.path = newPath;
                    migrated = true;
                }
            });
        }

        // Sauvegarder automatiquement les chemins migrés
        if (migrated) {
            localStorage.currentGame = JSON.stringify(this.currentGame);

            console.log("Migration des chemins effectuée !");
        }
        if (!this.currentGame.discovery) {
            this.currentGame.discovery = [];
        }
        if (!this.currentGame.deads) {
            this.currentGame.deads = 0;
        }
        if (!this.currentGame.deads2) {
            this.currentGame.deads2 = 0;
        }
        if (!this.currentGame.tickets) {
            this.currentGame.tickets = 0;
        }
        if (!this.currentGame.jetons) {
            this.currentGame.jetons = 0;
        }
        if (!this.currentGame.catapultes) {
            this.currentGame.catapultes = 0;
        }
        if (!this.currentGame.draggableObjects) {
            this.currentGame.draggableObjects = {};
        }
        // Vérifier la validité du contenu du sac
        const bagId = this.currentGame.bagContent?.id;
        const bagObject = this.currentGame.draggableObjects[bagId];

        if (!bagObject || bagObject.consumed) {
            this.currentGame.bagContent = {};
        }

        // Synchroniser les objets avec le contenu réel du sac
        const validBagId = this.currentGame.bagContent?.id;

        for (const [id, data] of Object.entries(this.currentGame.draggableObjects)) {
            data.inBag = id === validBagId;
        }
        if (this.currentGame.hasBag === undefined) {
            this.currentGame.hasBag = false;
        }
        if (!this.currentGame.snakeMaxScore) {
            this.currentGame.snakeMaxScore = 0;
        }
        if (!this.currentGame.HEPETTAccess1) {
            this.currentGame.HEPETTAccess1 = false
        }
        if (!this.currentGame.HEPETTAccess2) {
            this.currentGame.HEPETTAccess2 = false
        }
    },
    startCountDown: async function () {
        let remainingTime_s;
        if (this.currentGame.endTime) {
            const now = Date.now();
            remainingTime_s = Math.floor((this.currentGame.endTime - now) / 1000); // en secondes
        } else {
            remainingTime_s = this.adminMode ? this.CONSTRUCT_DELAYS['adminMode'] : this.CONSTRUCT_DELAYS['players'];
            if (this.currentGame.remainingTime) {
                remainingTime_s += this.currentGame.remainingTime;
            }
            this.currentGame.endTime = Date.now() + remainingTime_s * 1000;
            this.saveGameInLS();
        }
        if (remainingTime_s <= 0) {
            this.currentGame.endTime = null;
            return await this.applyStep('TROP-TARD5');
        }
        const countdownEl = document.getElementById("countdown");
        const updateCountdown = async () => {
            this.currentGame.remainingTime = remainingTime_s;
            const minutes = Math.floor(remainingTime_s / 60);
            const seconds = remainingTime_s % 60;
            const minStr = String(minutes).padStart(2, "0");
            const secStr = String(seconds).padStart(2, "0");
            countdownEl.textContent = `${minStr}:${secStr}`;
            if (remainingTime_s <= 0) {
                delete this.currentGame.remainingTime;
                clearInterval(this.intervalId);
                delete this.currentGame.endTime;
                await this.applyStep('TROP-TARD5');
            } else {
                remainingTime_s--;
            }
        }
        updateCountdown();
        this.intervalId = setInterval(updateCountdown, 1000);
    },



    startLaveLingeCountDown: async function () {
        let remainingTime_s;

        // Arrêter un éventuel ancien timer du lave-linge
        if (this.laveLingeInterval) {
            delete this.currentGame.laveLingeEndTime;
            delete this.currentGame.laveLingeStartTime;
            delete this.currentGame.laveLingeRemainingTime;
            clearInterval(this.laveLingeInterval);
            this.laveLingeInterval = null;
        }

        // Récupérer le compteur existant
        const countdownEl = document.getElementById("countdown");

        if (!countdownEl) {
            console.error("Compteur du lave-linge introuvable : #countdown");
            return;
        }

        // Afficher le chrono du lave-linge en haut à gauche
        document.querySelector('.chrono-wrapper')
            .classList.add('visible', 'chrono-lave-linge');

        // console.log("laveLingeEndTime :", this.currentGame.laveLingeEndTime);
        // console.log("Date actuelle :", Date.now());
        // console.log("Durée configurée :", this.currentGame.laveLingeDuration);

        // Reprendre le timer existant si nécessaire
        if (this.currentGame.laveLingeEndTime) {

            remainingTime_s = Math.max(
                0,
                Math.ceil(
                    (this.currentGame.laveLingeEndTime - Date.now()) / 1000
                )
            );

        } else {

            remainingTime_s = this.currentGame.laveLingeDuration || 60;

            this.currentGame.laveLingeEndTime =
                Date.now() + remainingTime_s * 1000;

            this.currentGame.laveLingeStartTime = Date.now();

            this.saveGameInLS();
        }

        const updateCountdown = async () => {

            remainingTime_s = Math.max(
                0,
                Math.ceil(
                    (this.currentGame.laveLingeEndTime - Date.now()) / 1000
                )
            );

            this.currentGame.laveLingeRemainingTime = remainingTime_s;
            // Apparition du bouton vert après 30 secondes réellement écoulées
            if (
                this.currentGame.laveLingeStartTime &&
                (Date.now() - this.currentGame.laveLingeStartTime) >= 30000 &&
                this.currentGame.stepId === "HEPETT-lave-linge-en-marche" &&
                !document.getElementById("bouton-fin-lavage")
            ) {
                await this.Objects.showSprite(
                    "bouton-fin-lavage",
                    68,
                    1.5,
                    25
                );
            }
            // Format HH:MM:SS ou MM:SS
            const hours = Math.floor(remainingTime_s / 3600);
            const minutes = Math.floor((remainingTime_s % 3600) / 60);
            const seconds = remainingTime_s % 60;

            if (hours > 0) {

                countdownEl.textContent =
                    String(hours).padStart(2, "0") + ":" +
                    String(minutes).padStart(2, "0") + ":" +
                    String(seconds).padStart(2, "0");

            } else {

                countdownEl.textContent =
                    String(minutes).padStart(2, "0") + ":" +
                    String(seconds).padStart(2, "0");
            }

            // Fin du programme
            if (remainingTime_s <= 0) {

                clearInterval(this.laveLingeInterval);
                this.laveLingeInterval = null;

                delete this.currentGame.laveLingeEndTime;
                delete this.currentGame.laveLingeRemainingTime;
                delete this.currentGame.laveLingeStartTime;

                this.saveGameInLS();

                if (this.currentGame.lavelingeUneHeure) {
                    await this.applyStep(
                        "HEPETT-lave-linge-fin-programme-une-heure"
                    )
                } else {
                    await this.applyStep(
                        "HEPETT-lave-linge-fin-programme"
                    )
                };

                return;
            }

            this.saveGameInLS();
        };

        // Première actualisation
        await updateCountdown();

        // Démarrer un seul intervalle
        if (remainingTime_s > 0) {

            this.laveLingeInterval = setInterval(
                () => { void updateCountdown(); },
                1000
            );
        }
    },

    playVideo: async function (step) {

        // Nettoyer un éventuel ancien affichage du game-over
        if (this._loadingTextHandler) {
            this.videoEl.removeEventListener(
                "timeupdate",
                this._loadingTextHandler
            );

            this._loadingTextHandler = null;

            document.getElementById("loading-text").style.display = "none";
        }

        if (!step.loopVideo) {
            this.onEndsVideo[step.id] = async () => {
                await this.onVideoEnd(step);
            };

            this.videoEl.addEventListener(
                'ended',
                this.onEndsVideo[step.id]
            );
        }

        this.videoEl.src = "media/video/" + step.video;
        this.videoEl.style.display = "block";
        this.videoEl.classList.add("video-" + step.id);
        this.videoEl.autoplay = true;
        this.videoEl.volume = 1;
        this.videoEl.loop = step.loopVideo ? true : false;
        this.videoEl.playbackRate = step.playbackRate ? step.playbackRate : 1;

        if (this.adminMode && step.id == "course-poursuite") {
            this.videoEl.playbackRate = 5;
        }

        this.readingVideoId = step.id;

        // Affichage des textes uniquement pendant le game-over
        if (step.id === "game-over") {

            const loadingText = document.getElementById("loading-text");

            loadingText.style.display = "block";
            loadingText.textContent = this.LOADING_TEXTS[0];

            this._loadingTextHandler = () => {

                const duration = this.videoEl.duration;

                if (!Number.isFinite(duration) || duration <= 0) {
                    return;
                }

                const progress = this.videoEl.currentTime / duration;

                const index = Math.min(
                    this.LOADING_TEXTS.length - 1,
                    Math.floor(progress * this.LOADING_TEXTS.length)
                );

                loadingText.textContent = this.LOADING_TEXTS[index];
            };

            this.videoEl.addEventListener(
                "timeupdate",
                this._loadingTextHandler
            );
        }

        this.videoEl.play().catch(() => {
            // si besoin, gérer l’erreur (rare si muted)
        });
    },

    stopVideo() {

        // Nettoyage spécifique aux textes du game-over
        if (this._loadingTextHandler) {

            this.videoEl.removeEventListener(
                "timeupdate",
                this._loadingTextHandler
            );

            this._loadingTextHandler = null;

            document.getElementById("loading-text").style.display = "none";
        }

        this.videoEl.pause();
        this.videoEl.currentTime = 0;
        this.videoEl.removeAttribute('src');
        this.videoEl.load();
        this.videoEl.style.display = 'none';
        this.videoEl.classList.remove(this.videoEl.classList[1]);
    },

    onVideoEnd: async function (step) {
        if (!step?.atEndStep) return;
        this.videoEl.style.display = "none";
        const handler = this.onEndsVideo[step.id];
        if (handler) {
            this.videoEl.removeEventListener("ended", handler);
            delete this.onEndsVideo[step.id];
        }
        this.imageEl.src = "";
        if (step.atEndPath) {
            this.currentGame.path = step.atEndPath;
        }
        let nextStepId = step.atEndStep;
        if (step.id == 'game-over') {
            this.currentGame.path = this.currentGame.level.path;
            nextStepId = this.currentGame.level.stepId;
        }
        return await this.applyStep(nextStepId);
    },
    managingCatapultes: function (incrementor) {
        const n = document.querySelectorAll('.catapulte').length;
        this.currentGame.catapultes = Math.max(0, Math.min(this.MAX_CATA, incrementor(this.currentGame.catapultes)));
        const diff = this.currentGame.catapultes - (isNaN(n) ? 0 : n);
        if (diff > 0) {
            this.showCatapulte(this.currentGame.catapultes);
        } else if (diff < 0) {
            const index = n;
            const el = document.querySelector('.catapulte.cata-' + index);
            if (el) el.remove();
        }
    },
    showCatapulte: function (n) {
        return new Promise((resolve) => {
            const img = new Image();
            const onLoad = () => {
                img.removeEventListener('load', onLoad);
                resolve(img);
            };
            img.addEventListener('load', onLoad);
            img.src = 'media/objets/catapulte.png';
            img.classList.add("catapulte");
            img.classList.add("cata-" + n);
            const col = (n - 1) % 8;              // 0 → 8
            const row = Math.floor((n - 1) / 8);  // 0 → 7
            img.style.left = (col * 12.5) + "%";
            img.style.top = (row * 12) + "%";
            this.cataEl.appendChild(img);
        });
    },

    animateHEPETTClouds: async function (step, followingSteps, stepRenderId) {

        const clouds = [{
            id: "HEPETT-nuage",
            flag: "HEPETTCloud1Pending"
        }, {
            id: "HEPETT-nuage-etage2",
            flag: "HEPETTCloud2Pending"
        }];

        // Identifier les clickzones actuellement verrouillées
        const waitingZones = (step.clickZones ?? []).filter(zone =>
            typeof zone.condition === "function" &&
            !zone.condition(this.currentGame)
        );

        await Promise.all(clouds.map(async config => {

            if (!this.currentGame[config.flag]) return;

            const cloud = document.getElementById(config.id);

            if (!cloud) return;

            // Mémoriser immédiatement le déclenchement de l'animation
            delete this.currentGame[config.flag];

            this.saveGameInLS();

            this.updateAudioChannel(
                "Bravo.mp3",
                "nextShortEl",
                "short-sound"
            );

            const animation = cloud.animate([
                { opacity: 1 },
                { opacity: 0 }
            ], {
                duration: 2500,
                easing: "ease-in-out",
                fill: "forwards"
            });

            try {
                await animation.finished;
            } catch {
                // L'animation a été interrompue
            } finally {
                // Supprimer le nuage dans tous les cas
                cloud.remove();
            }
        }));

        // Vérifier que le rendu est toujours d'actualité
        if (
            this._stepRenderId !== stepRenderId ||
            this.currentGame.path !== "HEPETT" ||
            this.currentGame.stepId !== "HEPETT-corridor"
        ) {
            return;
        }

        // Activer les clickzones nouvellement accessibles
        for (const zone of waitingZones) {
            if (zone.condition(this.currentGame)) {
                this.addClickableZone(zone, followingSteps);
            }
        }
    },

    putObjectInBag: async function (type) {
        this.currentGame.draggableObjects[type + "-0"].inBag = true;
        this.currentGame.draggableObjects[type + "-0"].consumed = false;
        this.currentGame.bagContent = {
            id: type + "-0"
        };
        this.saveGameInLS();
        await this.Objects.attachBag();
    },
    updatePremiumBadge: function () {

        const unlocked = this.currentGame.discovery?.includes(
            "HEPETT-premium-victoire-badge"
        );

        let badge = document.getElementById("badge-premium");

        if (!unlocked) {
            badge?.remove();
            return;
        }

        // Éviter les doublons
        if (badge) return;

        badge = document.createElement("img");
        badge.id = "badge-premium";
        badge.src = `media/objets/${ObjectMedias["badge-premium"]}`;
        badge.draggable = false;

        this.gameContainer.appendChild(badge);
    },

    updateAudioChannel: function (file, channel, prefix, startAt = 0, instant = false) {

        const currentId = this[channel];

        if (!file) {
            if (instant) {
                this.stopAudio(currentId);
            } else {
                this.fadeOutAndStop(currentId);
            }
            return;
        }

        const src = `media/audio/${file}`;
        const audio = this.audioEl(currentId);

        if (!audio) return;

        const sameAudio =
            audio.src === new URL(src, document.baseURI).href;

        const isVillageMusic =
            prefix === "bg-sound" &&
            [
                "village_de_noel.mp3",
                "village_de_noel_histoire_2.mp3"
            ].includes(file);

        // Gestion spécifique des musiques du village
        if (isVillageMusic) {

            if (!this._villageMusic ||
                this._villageMusic.file !== file) {

                this._villageMusic = {
                    file: file,
                    finished: false
                };
            }

            // La musique a déjà été jouée entièrement
            if (this._villageMusic.finished) {
                return;
            }

            if (sameAudio) {

                // La musique vient de se terminer
                if (audio.ended) {
                    this._villageMusic.finished = true;
                    return;
                }

                // Retenter la lecture si elle a été bloquée
                if (audio.paused) {
                    audio.play().catch(() => { });
                }

                // Ne jamais recommencer depuis le début
                return;
            }
        }

        // Comportement habituel des autres ambiances
        if (
            prefix === "bg-sound" &&
            sameAudio &&
            !audio.paused &&
            !audio.ended
        ) {
            return;
        }

        if (instant) {
            this.stopAudio(currentId);
        } else {
            this.fadeOutAndStop(currentId);
        }

        const nextId = currentId === `${prefix}-A`
            ? `${prefix}-B`
            : `${prefix}-A`;

        this[channel] = nextId;

        const nextAudio = this.audioEl(nextId);

        // Restaurer le comportement initial de la boucle
        if (nextAudio._originalLoop !== undefined) {
            nextAudio.loop = nextAudio._originalLoop;
            delete nextAudio._originalLoop;
        }

        // Supprimer l'ancien gestionnaire de fin du village
        if (nextAudio._villageEndedHandler) {
            nextAudio.removeEventListener(
                "ended",
                nextAudio._villageEndedHandler
            );

            delete nextAudio._villageEndedHandler;
        }

        nextAudio.src = src;
        nextAudio.currentTime = startAt;

        if (isVillageMusic) {

            const cycle = this._villageMusic;

            // Désactiver la boucle uniquement pour le village
            nextAudio._originalLoop = nextAudio.loop;
            nextAudio.loop = false;

            // Mémoriser la fin naturelle de la musique
            nextAudio._villageEndedHandler = () => {
                if (this._villageMusic === cycle) {
                    cycle.finished = true;
                }
            };

            nextAudio.addEventListener(
                "ended",
                nextAudio._villageEndedHandler,
                { once: true }
            );
        }

        this.fadeInAndPlay(nextId);
    },

    updateAudio: function (step) {

        // Nouveau cycle musical à chaque passage par village-1
        if (step.id === "village-1") {

            this._villageMusic = null;

            const villageFiles = [
                "village_de_noel.mp3",
                "village_de_noel_histoire_2.mp3"
            ];

            // Réinitialiser les anciennes lectures du village
            for (const id of ["bg-sound-A", "bg-sound-B"]) {

                const audio = this.audioEl(id);

                if (audio && villageFiles.some(file =>
                    audio.src === new URL(
                        `media/audio/${file}`,
                        document.baseURI
                    ).href
                )) {
                    this.stopAudio(id);
                }
            }
        }

        // Conserver la suite de la fonction existante
        const donjon = "donjon 22.12.2026.mp3";
        const donjonSrc = new URL(
            "media/audio/" + donjon, document.baseURI
        ).href;

        const pauseDonjon = [
            "sous-sol-1",
            "sous-sol-6",
            "sous-sol-8",
            "sous-sol-13"
        ].includes(step.locationId);

        let startAt = step.ambianceStart ?? 0;

        if (pauseDonjon) {

            const id = this.nextAmbianceEl;
            const audio = this.audioEl(id);

            if (audio?.src === donjonSrc) {
                this._donjonPause = {
                    id,
                    src: donjonSrc,
                    time: audio.currentTime
                };
            }

        } else {

            const saved = this._donjonPause;

            if (saved && step.ambiance === donjon) {

                const audio = this.audioEl(saved.id);

                startAt = audio?.src === saved.src
                    ? audio.currentTime
                    : saved.time;
            }

            this._donjonPause = null;
        }

        this.updateAudioChannel(
            step.ambiance,
            "nextAmbianceEl",
            "bg-sound",
            startAt,
            step.instantAudioStop
        );

        this.updateAudioChannel(
            step.sound,
            "nextShortEl",
            "short-sound",
            step.instantAudioStop
        );
    },

    stopAudio: function (id) {

        const audio = this.audioEl(id);

        if (!audio) return;

        if (
            this._donjonPause?.id === id &&
            audio.src === this._donjonPause.src
        ) {
            this._donjonPause.time = audio.currentTime;
        }

        cancelAnimationFrame(this._fadeInRaf[id]);
        cancelAnimationFrame(this._fadeOutRaf[id]);

        delete this._fadeInRaf[id];
        delete this._fadeOutRaf[id];

        audio.pause();
        audio.currentTime = 0;
        audio.removeAttribute("src");
        audio.load();

        this.setAudioVolume(id, 1);
    },
    fadeOutAndStop: function (id, ms = 1200) {

        const audio = this.audioEl(id);

        if (!audio || audio.paused || audio.ended) return;

        // Ne pas relancer un fondu déjà en cours
        if (this._fadeOutRaf[id] != null) return;

        // Arrêter un éventuel fondu d'entrée
        cancelAnimationFrame(this._fadeInRaf[id]);
        delete this._fadeInRaf[id];

        const startVolume = this._audioVolumes[id] ?? audio.volume;
        const startTime = performance.now();

        const tick = (now) => {

            const t = Math.min(1, (now - startTime) / ms);

            this.setAudioVolume(id, startVolume * (1 - t));

            if (t < 1) {
                this._fadeOutRaf[id] = requestAnimationFrame(tick);
            } else {
                this.stopAudio(id);
            }
        };

        this._fadeOutRaf[id] = requestAnimationFrame(tick);
    },
    fadeInAndPlay: function (id, ms = 1000, targetVolume = 1) {

        const audio = this.audioEl(id);

        if (!audio) return;

        cancelAnimationFrame(this._fadeInRaf[id]);
        cancelAnimationFrame(this._fadeOutRaf[id]);

        delete this._fadeInRaf[id];
        delete this._fadeOutRaf[id];

        const endVolume = Math.max(0, Math.min(1, targetVolume));
        const startTime = performance.now();

        this.setAudioVolume(id, 0);

        if (audio.paused) {
            audio.play().catch(() => { });
        }

        const tick = (now) => {

            const t = Math.min(1, (now - startTime) / ms);

            this.setAudioVolume(id, endVolume * t);

            if (t < 1) {
                this._fadeInRaf[id] = requestAnimationFrame(tick);
            } else {
                delete this._fadeInRaf[id];
            }
        };

        this._fadeInRaf[id] = requestAnimationFrame(tick);
    },
    audioEl: function (id) {
        return document.getElementById(id);
    },
    setAudioVolume: function (id, volume) {
        const audio = this.audioEl(id);
        if (!audio) return;

        volume = Math.max(0, Math.min(1, volume));
        this._audioVolumes[id] = volume;

        audio.volume = id.startsWith("bg-sound-")
            ? volume * this._duckFactor
            : volume;
    },

    initAudioDucking: function () {

        const soundIds = ["short-sound-A", "short-sound-B"];
        const ambianceIds = ["bg-sound-A", "bg-sound-B"];

        let raf;
        let target = 1;

        const refresh = () => {

            const isPlaying = soundIds.some(id => {
                const audio = this.audioEl(id);

                return audio &&
                    !audio.paused &&
                    !audio.ended &&
                    !audio.error;
            });

            const nextTarget = isPlaying
                ? this.DUCKING_VOLUME
                : 1;

            if (nextTarget === target) return;

            target = nextTarget;

            cancelAnimationFrame(raf);

            const start = this._duckFactor;
            const startTime = performance.now();
            const duration = 300;

            const tick = (now) => {
                const t = Math.min(1, (now - startTime) / duration);

                this._duckFactor = start + (target - start) * t;

                for (const id of ambianceIds) {
                    this.setAudioVolume(
                        id,
                        this._audioVolumes[id] ?? 1
                    );
                }

                if (t < 1) {
                    raf = requestAnimationFrame(tick);
                }
            };

            raf = requestAnimationFrame(tick);
        };

        for (const id of soundIds) {
            const audio = this.audioEl(id);
            if (!audio) continue;

            for (const event of ["play", "pause", "ended", "emptied", "error"]) {
                audio.addEventListener(event, refresh);
            }
        }
    },
    startSpriteRotation: function (sprite, speed = 180) {

        const id = sprite.id;

        this.stopSpriteRotation(id);

        this.rotationSpeeds[id] = speed;

        //console.log("Démarrage rotation :", id, this.rotationSpeeds[id]);

        let rotation = 0;
        let lastTime = performance.now();

        const animate = (now) => {

            if (!sprite.isConnected) {
                this.stopSpriteRotation(id);
                return;
            }

            const delta = (now - lastTime) / 1000;

            lastTime = now;

            rotation += this.rotationSpeeds[id] * delta;

            sprite.style.transform = `rotate(${rotation}deg)`;

            this.rotationAnimations[id] = requestAnimationFrame(animate);
        };

        this.rotationAnimations[id] = requestAnimationFrame(animate);
    },

    stopSpriteRotation: function (id) {

        cancelAnimationFrame(this.rotationAnimations[id]);

        delete this.rotationAnimations[id];
        delete this.rotationSpeeds[id];
    },

    changeRotationSpeed: function (id, increment) {

        // console.log("ID :", id);
        // console.log("Vitesses actuelles :", this.rotationSpeeds);

        const currentSpeed = this.rotationSpeeds[id];

        if (currentSpeed === undefined) {
            console.warn("Rotation introuvable :", id);
            return;
        }

        this.rotationSpeeds[id] = Math.max(
            0,
            currentSpeed * increment
        );

        //console.log("Nouvelle vitesse :", this.rotationSpeeds[id]);
    },
    stopVote: function () {

        clearInterval(this.voteTimer);
        this.voteTimer = null;

        document.querySelectorAll(".vote-urn")
            .forEach(el => el.remove());
    },

    initVote: function (config) {

        this.stopVote();

        const zone = this.gameContainer.querySelector(".vote-zone");

        if (!zone) return;

        const total = config.count ?? 50;
        const stepId = this.currentGame.stepId;
        const path = this.currentGame.path;

        // Récupération du vote sauvegardé
        const savedVote = this.currentGame.votePause;

        const resume =
            savedVote?.stepId === stepId &&
                savedVote.path === path
                ? savedVote
                : null;

        // Ne jamais appliquer de réduction après une simple pause
        const isPauseResume =
            resume?.kind === "pause" ||
            (resume && !resume.kind && config.pauseAt);

        const reduction = isPauseResume ? 0 : Math.max(0, Math.min(100, config.resumeReduction ?? 0));

        const retained = 1 - reduction / 100;

        let playerVotes = Math.round(
            (resume?.playerVotes ?? 0) * retained
        );

        let opponentVotes = Math.round(
            (resume?.opponentVotes ?? 0) * retained
        );

        // Limiter l'avance adverse lors d'une reprise
        if (resume && config.resumeOpponentMax != null) {
            opponentVotes = Math.min(
                opponentVotes,
                Math.floor(total * config.resumeOpponentMax / 100)
            );
        }

        let pauseDone = resume?.pauseDone ?? Boolean(isPauseResume);
        let completed = false;
        const forcedLoss = resume?.forcedLoss === true;
        let doomed = forcedLoss;
        let timer = null;

        let playerClicks = 0;
        const voteStartTime = performance.now();

        // Vérification uniquement lors du premier vote
        let earlyLossChecked = !config.earlyLoss || pauseDone;

        // Création des conteneurs des urnes
        const createUrn = (pos) => {

            const urn = document.createElement("div");

            urn.className = "vote-urn";

            Object.assign(urn.style, {
                left: `${pos.left}%`,
                top: `${pos.top}%`,
                width: `${pos.width}%`,
                height: pos.height != null
                    ? `${pos.height}%`
                    : "auto",
                aspectRatio: pos.aspectRatio ?? 1.4
            });

            this.gameContainer.appendChild(urn);

            return urn;
        };

        const playerUrn = createUrn(config.pos);
        const opponentUrn = createUrn(config.opponentPos);

        const isActive = () =>
            zone.isConnected &&
            playerUrn.isConnected &&
            opponentUrn.isConnected &&
            this.currentGame.stepId === stepId &&
            this.currentGame.path === path;

        // Création d'une image de bulletin
        const createBallot = () => {

            const ballot = document.createElement("img");

            ballot.src =
                `media/objets/${ObjectMedias[config.id] ?? config.id + ".png"}`;

            ballot.className = "vote-ballot";
            ballot.draggable = false;

            return ballot;
        };

        // Restaurer les bulletins sans animation
        const restoreBallots = (urn, ballots) => {

            for (const style of ballots) {

                const ballot = createBallot();

                ballot.style.cssText = style;

                urn.appendChild(ballot);
            }
        };

        if (resume) {

            restoreBallots(
                playerUrn,
                resume.playerBallots.slice(0, playerVotes)
            );

            restoreBallots(
                opponentUrn,
                resume.opponentBallots.slice(0, opponentVotes)
            );

            delete this.currentGame.votePause;

            this.saveGameInLS();
        }

        // Sauvegarder le vote en cours
        const saveVoteFor = (targetStepId, kind) => {

            const saveBallots = urn =>
                [...urn.querySelectorAll(".vote-ballot:not(.removing)")]
                    .map(ballot => ballot.style.cssText);

            this.currentGame.votePause = {
                stepId: targetStepId,
                path,
                kind,
                pauseDone,
                playerVotes,
                opponentVotes,
                playerBallots: saveBallots(playerUrn),
                opponentBallots: saveBallots(opponentUrn)
            };

            this.saveGameInLS();
        };

        // Ajouter un bulletin dans le tas
        const addBallot = (urn, index) => {

            const ballot = createBallot();

            const row = Math.floor(index / 4);
            const columns = [0, 2, 1, 3];
            const column = columns[index % 4];

            const left =
                3 + column * 19 +
                (Math.random() - 0.5) * 8;

            const bottom =
                (config.startBottom ?? 2) +
                row * (config.rowHeight ?? 9.5) +
                Math.random() * 5;

            const rotation =
                (Math.random() - 0.5) * 65;

            Object.assign(ballot.style, {
                left: `${left}%`,
                bottom: `${bottom}%`,
                width: "40%",
                height: "23%",
                transform: `rotate(${rotation}deg)`
            });

            urn.appendChild(ballot);

            // Animation de chute
            const distance =
                urn.clientHeight *
                Math.max(0, 1 - (bottom + 23) / 100);

            ballot.animate([
                {
                    transform: `translateY(-${distance + 20}px)
                    rotate(${rotation + 40}deg)`
                },
                {
                    transform: `rotate(${rotation}deg)`
                }
            ], {
                duration: 300,
                easing: "ease-in"
            });
        };

        // Retirer un ou plusieurs bulletins
        const removeBallots = (urn, count) => {

            const ballots = [
                ...urn.querySelectorAll(".vote-ballot:not(.removing)")
            ];

            const removed = Math.min(count, ballots.length);

            for (let i = 0; i < removed; i++) {

                const ballot = ballots.pop();

                ballot.classList.add("removing");

                // Annuler l'éventuelle animation de chute
                ballot.getAnimations().forEach(animation => {
                    animation.cancel();
                });

                ballot.animate([
                    {
                        opacity: 1,
                        transform: ballot.style.transform
                    },
                    {
                        opacity: 0,
                        transform: "translateY(-40px) rotate(45deg)"
                    }
                ], {
                    duration: 250,
                    easing: "ease-out",
                    fill: "forwards"
                }).onfinish = () => ballot.remove();
            }

            return removed;
        };

        // Arrêter le timer de cette session
        const stopTimer = () => {

            clearInterval(timer);

            if (this.voteTimer === timer) {
                this.voteTimer = null;
            }

            timer = null;
        };

        // Démarrer ou modifier la vitesse du vote adverse
        const startTimer = delay => {

            stopTimer();

            timer = setInterval(opponentTick, delay);

            this.voteTimer = timer;
        };

        // Fin du vote
        const finish = async (won) => {

            if (completed) return;

            completed = true;

            stopTimer();

            zone.style.pointerEvents = "none";

            await this.sleep_ms(500);

            if (!isActive()) return;

            if (won) {

                // Conserver le vote pour une autre étape
                if (config.resumeAt) {
                    saveVoteFor(config.resumeAt, "transfer");
                }

                await this.applyStep(config.toStep);

            } else if (config.loseStep) {

                await this.applyStep(config.loseStep);

            } else {

                this.initVote(config);
            }
        };

        // Mise en pause du vote
        const pauseVote = async () => {

            if (completed || pauseDone) return;

            pauseDone = true;
            completed = true;

            stopTimer();

            zone.style.pointerEvents = "none";

            // Sauvegarder pour reprendre cette même étape
            saveVoteFor(stepId, "pause");

            await this.applyStep(config.pauseAt.toStep);
        };

        // Vote manuel du joueur
        zone.style.pointerEvents = "auto";

        zone.onclick = event => {

            event.preventDefault();

            if (
                completed ||
                doomed ||
                !isActive() ||
                playerVotes >= total
            ) {
                return;
            }

            addBallot(playerUrn, playerVotes);

            playerVotes++;
            playerClicks++;

            // Pouvoir de Kristen
            if (config.playerRemovesVotes) {

                const count = Math.min(
                    config.playerRemovesVotes,
                    opponentVotes
                );

                opponentVotes -= removeBallots(
                    opponentUrn,
                    count
                );
            }

            // Victoire classique hors checkpoint scénarisé
            if (!config.checkpoint && playerVotes >= total) {
                finish(true);
            }
        };

        // Apparition différée d'un objet pendant le vote
        if (
            !forcedLoss &&
            config.delayedObject &&
            (!config.delayedObject.afterPause || pauseDone)
        ) {
            const obj = config.delayedObject;

            setTimeout(async () => {

                if (completed || doomed || !isActive()) return;

                this.Objects.createDraggableObject(
                    obj.type,
                    stepId,
                    obj.top,
                    obj.left,
                    obj.width,
                    obj.rotation ?? 0
                );

                await this.Objects.showDraggableObjects();

                this.saveGameInLS();

            }, obj.delay);
        }

        // Vote automatique de l'adversaire
        const opponentTick = () => {

            if (completed || !isActive()) {
                stopTimer();
                return;
            }

            // Ajouter un vote à Yglorg
            addBallot(opponentUrn, opponentVotes);
            opponentVotes++;

            // Retirer un vote au joueur
            if (config.opponentRemovesVote && playerVotes > 0) {
                playerVotes -= removeBallots(playerUrn, 1);
            }

            // Défaite anticipée si le joueur ne participe pas assez
            if (
                !earlyLossChecked &&
                performance.now() - voteStartTime >= config.earlyLoss.duration
            ) {
                earlyLossChecked = true;

                if (playerClicks < config.earlyLoss.minClicks) {

                    doomed = true;

                    // Empêcher le joueur de continuer à voter
                    zone.style.pointerEvents = "none";

                    // Calculer le nombre de bulletins restants
                    const remaining = Math.max(1, total - opponentVotes);

                    // Remplir l'urne de Yglorg en une seconde
                    startTimer(
                        (config.earlyLoss.fillDuration ?? 1000) / remaining
                    );

                    return;
                }
            }

            // Déclencher la pause une seule fois
            if (!doomed && config.pauseAt &&
                !pauseDone && opponentVotes >= Math.ceil(total * config.pauseAt.opponent / 100)
            ) {
                pauseVote();
                return;
            }

            // Défaite accélérée
            if (!doomed && config.fastLoss) {

                const opponentThreshold = Math.ceil(
                    total * config.fastLoss.opponent / 100
                );

                const playerThreshold = Math.ceil(
                    total * config.fastLoss.player / 100
                );

                if (
                    opponentVotes >= opponentThreshold &&
                    playerVotes < playerThreshold
                ) {

                    doomed = true;

                    zone.style.pointerEvents = "none";

                    startTimer(
                        config.fastLoss.delay ?? 100
                    );
                }
            }

            // Victoire scénarisée
            if (!doomed && config.checkpoint) {

                const opponentThreshold = Math.ceil(
                    total * config.checkpoint.opponent / 100
                );

                const playerThreshold = Math.ceil(
                    total * config.checkpoint.player / 100
                );

                if (
                    opponentVotes >= opponentThreshold &&
                    playerVotes >= playerThreshold
                ) {

                    finish(true);

                    return;
                }
            }

            // Défaite définitive
            if (opponentVotes >= total) {

                finish(false);
            }
        };

        // Lancer le vote automatique
        if (forcedLoss) {

            zone.style.pointerEvents = "none";

            const remaining = total - opponentVotes;

            if (remaining <= 0) {
                finish(false);
            } else {
                startTimer(3000 / remaining);
            }

        } else {
            startTimer(config.opponentDelay ?? 500);
        }
    },

    updateAdventureUrl: function () {

        const path = this.currentGame.path;

        let adventure;

        if (this.ADVENTURE_PATHS[1].includes(path)) {
            adventure = 1;
        } else if (this.ADVENTURE_PATHS[2].includes(path)) {
            adventure = 2;
        } else {
            return;
        }

        const filename = `adventure${adventure}.html`;
        const url = new URL(window.location.href);

        url.pathname = url.pathname.replace(
            /[^/]*$/,
            filename
        );

        if (url.searchParams.has("adventure")) {
            url.searchParams.set("adventure", adventure);
        }

        if (url.href === window.location.href) return;

        window.history.replaceState(
            window.history.state,
            "",
            url
        );
    },

    GamePaths: {
        bouzin: {
            id: "bouzin",
            img: "common/bouzin-error.png",
            sprite: {
                id: 'bouton-prevenir-admins',
                left: 32,
                top: 0,
                width: 40
            },
            clickZones: [{
                'toStep': 'credits',
                'toPathCondition': (currentGame) => currentGame.level?.path === "VDN2" ? "HEPETT" : "SLPPE",
                'type': 'oval',
                'pos': {
                    'left': 37,
                    'top': 3,
                    'width': 30,
                    'height': 12
                }
            }]
        },
        Transition: [{
            id: "transition-histoires",
            img: "common/Transition jeux 1-2.png",
            sound: "Youhou.mp3",
            clickZones: [{
                toStep: null,
                toStepCondition: (currentGame) =>
                    currentGame.level?.path === "VDN2"
                        ? "start-1"
                        : "village-1",
                toPathCondition: (currentGame, toStepId) =>
                    toStepId === "start-1" ? "VDN1" : "VDN2",
                type: "arrow",
                pos: {
                    left: 74,
                    top: 89.5,
                    width: 23.5,
                    height: 9
                }
            }]
        }],
        VDN1: [
            {
                id: "start-1",
                level: 1,
                img: "histoire1/1.png",
                ambiance: "village_de_noel.mp3",
                clickZones: [{
                    'toStep': "start-2",
                    'type': 'arrow',
                    'pos': {
                        'left': 67,
                        'top': 86.5,
                        'width': 29,
                        'height': 11
                    }
                }]
            }, {
                id: "start-2",
                img: "histoire1/2.png",
                ambiance: "village_de_noel.mp3",
                clickZones: [{
                    'toStep': "start-3",
                    'type': 'arrow',
                    'pos': {
                        'left': 67,
                        'top': 86.5,
                        'width': 29,
                        'height': 11
                    }
                }]
            }, {
                id: "start-3",
                img: "histoire1/3.png",
                ambiance: "village_de_noel.mp3",
                clickZones: [{
                    'toStep': "start-4",
                    'type': 'arrow',
                    'pos': {
                        'left': 67,
                        'top': 86.5,
                        'width': 29,
                        'height': 11
                    }
                }]
            }, {
                id: "start-4",
                img: "histoire1/4.png",
                sound: "hyper_suspens.mp3",
                clickZones: [{
                    'toStep': "start-5",
                    'type': 'arrow',
                    'pos': {
                        'left': 64.5,
                        'top': 26.5,
                        'width': 32,
                        'height': 11
                    }
                }]
            }, {
                id: "start-5",
                img: "histoire1/5.png",
                clickZones: [{
                    'toStep': "start-6",
                    'type': 'arrow',
                    'pos': {
                        'left': 67,
                        'top': 86.5,
                        'width': 29,
                        'height': 11
                    }
                }]
            }, {
                id: "start-6",
                img: "histoire1/6.png",
                clickZones: [{
                    'toStep': "go-partir",
                    'path': 'game-over',
                    'type': 'oval',
                    'pos': {
                        'left': 32.5,
                        'top': 17,
                        'width': 32,
                        'aspect-ratio': 1.35 / 1
                    }
                }, {
                    'toStep': "player-select",
                    'type': 'oval',
                    'pos': {
                        'left': 27.5,
                        'top': 58.5,
                        'width': 45,
                        'aspect-ratio': 1.6 / 1
                    }
                }]
            }, {
                id: "player-select",
                img: "histoire1/7.png",
                ambiance: "Attente.mp3",
                hideBag: true,
                clickZones: [{
                    'path': 'marlene',
                    'toStep': "m-9",
                    'type': 'oval',
                    'pos': {
                        'left': 47,
                        'top': 87.5,
                        'width': 36,
                        'aspect-ratio': 2 / 1

                    }
                }, {
                    'path': 'brandon',
                    'toStep': "b-8",
                    'type': 'oval',
                    'pos': {
                        'left': 13,
                        'top': 52,
                        'width': 35,
                        'aspect-ratio': 2 / 1
                    }
                }]
            }
        ],
        troptard: [{
            id: "TT-255",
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
            id: "TROP-TARD",
            img: "histoire1/Trop tard.png",
            sound: "Trop_tard.mp3",
            clickZones: [{
                'toStep': "TROP-TARD2",
                'type': 'arrow',
                'pos': {
                    'left': 66,
                    'top': 87,
                    'width': 30,
                    'height': 10
                }
            }]
        }, {
            id: "TROP-TARD2",
            img: "histoire1/Trop tard2.png",
            clickZones: [{
                'toStep': "TROP-TARD3",
                'type': 'arrow',
                'pos': {
                    'left': 66,
                    'top': 87,
                    'width': 30,
                    'height': 10
                }
            }]
        }, {
            id: "TROP-TARD3",
            img: "histoire1/Trop tard3.png",
            clickZones: [{
                'toStep': "TROP-TARD7",
                'type': 'oval',
                'pos': {
                    'left': 32.5,
                    'top': 63.5,
                    'width': 39,
                    'aspect-ratio': 1.5 / 1
                }
            }, {
                'toStep': "TROP-TARD4",
                'type': 'oval',
                'pos': {
                    'left': 32.5,
                    'top': 11,
                    'width': 38,
                    'aspect-ratio': 1.35 / 1
                }
            }]
        }, {
            id: "TROP-TARD7",
            img: "histoire1/Trop tard7.png",
            sound: "fail.mp3",
            clickZones: [{
                'toStep': "oubliettes",
                'path': 'game-over',
                'type': 'oval',
                'pos': {
                    'left': 4.5,
                    'top': 76,
                    'width': 40,
                    'aspect-ratio': 1.5 / 1
                }
            }, {
                'toStep': "TROP-TARD4",
                'type': 'oval',
                'pos': {
                    'left': 62.5,
                    'top': 76,
                    'width': 29,
                    'aspect-ratio': 1.3 / 1
                }
            }]
        }, {
            id: "TROP-TARD4",
            img: "histoire1/Trop tard4.png",
            clickZones: [{
                'toStep': "time-machine-construct",
                'type': 'arrow',
                'pos': {
                    'left': 73,
                    'top': 88.5,
                    'width': 24.5,
                    'height': 8
                }
            }]
        }, {
            id: "time-machine-construct",
            ambiance: "Attente.mp3",
            gif: [{
                src: "histoire1/under-construction-animated-gif-8.gif",
                class: "time-machine-construct"
            }],
            img: "histoire1/machine.png",
            clickZones: [{
                'toStep': "demolir-machine",
                'type': 'oval',
                'pos': {
                    'left': 58.5,
                    'top': 77.5,
                    'width': 34,
                    'aspect-ratio': 1.4 / 1
                }
            }]
        }, {
            id: "TROP-TARD5",
            img: "histoire1/Trop tard5.png",
            sound: "Bravo.mp3",
            clickZones: [{
                'toStep': "TROP-TARD6",
                'type': 'oval',
                'pos': {
                    'left': 60,
                    'top': 73.5,
                    'width': 34,
                    'aspect-ratio': 1.3 / 1
                }
            }, {
                'toStep': null,
                'toStepCondition': (currentGame) => currentGame.playerWin ? "SLPPE-victoire" : "SLPPE",
                'path': 'SLPPE',
                'type': 'oval',
                'pos': {
                    'left': 9,
                    'top': 76.5,
                    'width': 33,
                    'aspect-ratio': 1.5 / 1
                }
            }]
        }, {
            id: "TROP-TARD6",
            img: "histoire1/Trop tard6.png",
            sound: "suspens.mp3",
            clickZones: [{
                'toStep': null,
                'toSavedStep': true,
                'type': 'arrow',
                'pos': {
                    'left': 73,
                    'top': 89.5,
                    'width': 22.5,
                    'height': 9
                }
            }]
        }, {
            id: "demolir-machine",
            img: "histoire1/bouzin.png",
            clickZones: [{
                'toStep': "partir-bouzin",
                'type': 'oval',
                'pos': {
                    'left': 9.5,
                    'top': 76.5,
                    'width': 35,
                    'aspect-ratio': 1.5 / 1
                }
            }, {
                'toStep': "time-machine-construct",
                'type': 'oval',
                'addTime': true,
                'pos': {
                    'left': 59,
                    'top': 76,
                    'width': 34,
                    'aspect-ratio': 1.3 / 1
                }
            }]
        }, {
            id: "partir-bouzin",
            img: "histoire1/bouzin2.png",
            sound: "epiphanie.mp3",
            clickZones: [{
                'toStep': "bouzin-3",
                'type': 'arrow',
                'pos': {
                    'left': 73.5,
                    'top': 89,
                    'width': 23,
                    'height': 8
                }
            }]
        }, {
            id: "bouzin-3",
            img: "histoire1/bouzin3.png",
            sound: "fail.mp3",
            clickZones: [{
                'toStep': "game-over",
                'path': 'game-over',
                'type': 'arrow',
                'pos': {
                    'left': 7,
                    'top': 87,
                    'width': 23.5,
                    'height': 9
                }
            }]
        }],
        'game-over': [
            {
                id: "game-over",
                img: "common/Game over.png",
                sound: "Game_over.mp3",
                video: "chargement.mp4",
                playbackRate: 0.1,
                atEndStep: "start-1",
                atEndPath: "VDN1",
                hideBag: true,
                clickZones: []
            }, {
                id: "oubliettes",
                img: "common/Oubliettes.png",
                sound: "Oubliettes.mp3",
                clickZones: [{
                    'toStep': "game-over",
                    'type': 'arrow',
                    'pos': {
                        'left': 74,
                        'top': 89,
                        'width': 23,
                        'height': 9
                    }
                }]
            }, {
                id: "go-partir",
                img: "histoire1/29.png",
                clickZones: [{
                    'toStep': "go-30",
                    'type': 'arrow',
                    'pos': {
                        'left': 72,
                        'top': 88.5,
                        'width': 23,
                        'height': 8
                    }
                }]
            }, {
                id: "go-30",
                img: "histoire1/30.png",
                ambiance: "Baston.mp3",
                clickZones: [{
                    'toStep': "game-over",
                    'type': 'arrow',
                    'pos': {
                        'left': 73,
                        'top': 89,
                        'width': 23,
                        'height': 8
                    }
                }]
            }
        ],
        brandon: BRANDON_STEPS,
        marlene: MARLENE_STEPS,
        VDN2: [{
            id: "village-1",
            level: 2,
            img: "histoire2/1.png",
            ambiance: "village_de_noel_histoire_2.mp3",
            clickZones: [{
                'toStep': "village-2",
                'type': 'arrow',
                'pos': {
                    'left': 71.5,
                    'top': 90,
                    'width': 25,
                    'height': 9
                }
            }]
        }, {
            id: "village-2",
            img: "histoire2/2.png",
            ambiance: "village_de_noel_histoire_2.mp3",
            clickZones: [{
                'toStep': "village-3",
                'type': 'arrow',
                'pos': {
                    'left': 73,
                    'top': 89,
                    'width': 25,
                    'height': 9
                }
            }]
        }, {
            id: "village-3",
            img: "histoire2/3.png",
            ambiance: "village_de_noel_histoire_2.mp3",
            clickZones: [{
                'toStep': "village-4",
                'type': 'arrow',
                'pos': {
                    'left': 73.5,
                    'top': 89,
                    'width': 24,
                    'height': 9
                }
            }]
        }, {
            id: "village-4",
            img: "histoire2/4.png",
            ambiance: "village_de_noel_histoire_2.mp3",
            clickZones: [{
                'toStep': "village-5",
                'type': 'arrow',
                'pos': {
                    'left': 71.5,
                    'top': 89,
                    'width': 25,
                    'height': 9
                }
            }]
        }, {
            id: "village-5",
            img: "histoire2/5.png",
            ambiance: "village_de_noel_histoire_2.mp3",
            clickZones: [{
                'toStep': "village-6",
                'type': 'arrow',
                'pos': {
                    'left': 64.5,
                    'top': 88,
                    'width': 23.5,
                    'height': 9
                }
            }]
        }, {
            id: "village-6",
            img: "histoire2/6.png",
            sound: "hyper_suspens.mp3",
            clickZones: [{
                'toStep': "village-7",
                'type': 'arrow',
                'pos': {
                    'left': 71.5,
                    'top': 89,
                    'width': 24,
                    'height': 9
                }
            }]
        }, {
            id: "village-7",
            img: "histoire2/7.png",
            video: "JT scandale village de noel compressed.mp4",
            loopVideo: true,
            atEndStep: "village-8",
            clickZones: [{
                'toStep': "village-8",
                'type': 'arrow',
                'pos': {
                    'left': 72.5,
                    'top': 89,
                    'width': 24,
                    'height': 8
                }
            }]
        }, {
            id: "village-8",
            img: "histoire2/8.png",
            clickZones: [{
                'toStep': "village-9",
                'type': 'arrow',
                'pos': {
                    'left': 73,
                    'top': 89.5,
                    'width': 24,
                    'height': 9
                }
            }]
        }, {
            id: "village-9",
            img: "histoire2/9.png",
            clickZones: [{
                'toStep': "village-10",
                'type': 'arrow',
                'pos': {
                    'left': 71.5,
                    'top': 88,
                    'width': 24,
                    'height': 9
                }
            }]
        }, {
            id: "village-10",
            img: "histoire2/10.png",
            sound: "Oubliettes.mp3",
            clickZones: [{
                'toStep': "village-11",
                'type': 'arrow',
                'pos': {
                    'left': 71.5,
                    'top': 89,
                    'width': 24,
                    'height': 9
                }
            }]
        }, {
            id: "village-11",
            img: "histoire2/11.png",
            clickZones: [{
                'toStep': "village-12",
                'type': 'arrow',
                'pos': {
                    'left': 71.5,
                    'top': 89,
                    'width': 24,
                    'height': 9
                }
            }]
        }, {
            id: "village-12",
            img: "histoire2/12.png",
            clickZones: [{
                'toStep': "village-13",
                'type': 'arrow',
                'pos': {
                    'left': 72,
                    'top': 90,
                    'width': 24,
                    'height': 9
                }
            }]
        }, {
            id: "village-13",
            img: "histoire2/13.png",
            hideBag: true,
            clickZones: [{
                'toStep': "player-select-2",
                'type': 'square',
                'pos': {
                    'left': 33.5,
                    'top': 29,
                    'width': 31,
                    'height': 18
                }
            }, {
                'toStep': "village-279",
                'type': 'square',
                'pos': {
                    'left': 33.5,
                    'top': 54,
                    'width': 31,
                    'height': 16
                }
            }]
        }, {
            id: "player-select-2",
            img: "histoire2/14.png",
            ambiance: "Attente.mp3",
            hideBag: true,
            clickZones: [{
                'toStep': "zz2-15",
                'path': 'zblugzor2',
                'type': 'oval',
                'pos': {
                    'left': 2,
                    'top': 67.5,
                    'width': 37,
                    'aspect-ratio': 2 / 1
                }
            }, {
                'toStep': "m2-20",
                'path': 'marlene2',
                'type': 'oval',
                'pos': {
                    'left': 50,
                    'top': 86,
                    'width': 38,
                    'aspect-ratio': 2 / 1
                }
            }]
        }, {
            id: "village-279",
            img: "histoire2/279.png",
            clickZones: [{
                'toStep': "HEPETT",
                'path': 'HEPETT',
                'type': 'oval',
                'pos': {
                    'left': 4,
                    'top': 68,
                    'width': 46,
                    'height': 21
                }
            }, {
                'toStep': "village-280",
                'type': 'oval',
                'pos': {
                    'left': 60,
                    'top': 75,
                    'width': 36,
                    'height': 13
                }
            }]
        }, {
            id: "village-280",
            img: "histoire2/280.png",
            clickZones: [{
                'toStep': "village-281",
                'type': 'arrow',
                'pos': {
                    'left': 73,
                    'top': 89,
                    'width': 24,
                    'height': 9
                },
            }]
        }, {
            id: "village-281",
            img: "histoire2/281.png",
            clickZones: [{
                'toStep': "game-over",
                'path': 'game-over',
                'type': 'arrow',
                'pos': {
                    'left': 71,
                    'top': 88,
                    'width': 24,
                    'height': 9
                },
            }]
        }]
    },
}

function removeObject(id) {
    delete MarlenBrando.currentGame.draggableObjects[id];
    document.getElementById(id)?.remove();
    MarlenBrando.saveGameInLS();
}
