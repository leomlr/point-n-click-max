MarlenBrando.Coverage = {

    // Paramètres par défaut
    DEFAULT_THRESHOLD: 70,
    COMPUTATION_WIDTH: 270,

    // État du recouvrement
    config: null,
    reference: null,
    targetMask: null,
    coverageMask: null,
    targetSurface: 0,
    currentCoverage: 0,
    validated: false,

    timerInterval: null,
    timerTimeout: null,
    timerDeadline: null,

    init: function (config) {

        this.reset();

        if (!config) return;

        this.config = {
            ...config,
            threshold: MarlenBrando.adminMode
                ? (config.thresholdAdmin ?? config.threshold)
                : config.threshold
        };

        if (this.config.timeLimit) {
            this.startTimer();
        }
    },

    reset: function () {
        this.stopTimer();

        this.config = null;
        this.reference = null;

        this.targetMask = null;
        this.coverageMask = null;

        this.targetSurface = 0;
        this.currentCoverage = 0;
        this.validated = false;

        document.getElementById("coverage-debug")?.remove();
    },

    // Déterminer l'intersection entre la scène et le sprite
    getReference: function () {
        if (!this.config) return null;

        const target = document.getElementById(
            this.config.target
        );

        if (!target) return null;

        const sceneRect =
            MarlenBrando.imageEl.getBoundingClientRect();

        const targetRect =
            target.getBoundingClientRect();

        const left = Math.max(
            sceneRect.left,
            targetRect.left
        );

        const top = Math.max(
            sceneRect.top,
            targetRect.top
        );

        const right = Math.min(
            sceneRect.right,
            targetRect.right
        );

        const bottom = Math.min(
            sceneRect.bottom,
            targetRect.bottom
        );

        const width = right - left;
        const height = bottom - top;

        if (width <= 0 || height <= 0) return null;

        // Résolution de calcul proportionnelle à la scène
        const scale =
            this.COMPUTATION_WIDTH / sceneRect.width;

        return {
            left,
            top,
            right,
            bottom,
            width,
            height,
            scale
        };
    },

    // Créer un canvas invisible
    createMask: function () {
        const canvas = document.createElement("canvas");

        canvas.width = Math.max(
            1,
            Math.round(
                this.reference.width * this.reference.scale
            )
        );

        canvas.height = Math.max(
            1,
            Math.round(
                this.reference.height * this.reference.scale
            )
        );

        return canvas;
    },

    // Dessiner un sprite dans le référentiel de calcul
    drawElement: function (ctx, element) {
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);

        if (
            !rect.width ||
            !rect.height ||
            style.visibility === "hidden" ||
            style.display === "none"
        ) {
            return;
        }

        const reference = this.reference;

        // Dimensions avant rotation CSS
        const width = element.offsetWidth;
        const height = element.offsetHeight;

        if (!width || !height) return;

        // Position du centre de l'objet dans le référentiel
        const centerX =
            rect.left + rect.width / 2 - reference.left;

        const centerY =
            rect.top + rect.height / 2 - reference.top;

        // Récupérer la transformation CSS, notamment la rotation
        const matrix = style.transform === "none"
            ? new DOMMatrix()
            : new DOMMatrix(style.transform);

        let drawWidth = width;
        let drawHeight = height;

        // Respecter les proportions de l'image
        // lorsque object-fit: contain est utilisé
        if (style.objectFit === "contain") {

            const ratio = Math.min(
                width / element.width,
                height / element.height
            );

            drawWidth = element.width * ratio;
            drawHeight = element.height * ratio;
        }

        ctx.save();

        // Appliquer la réduction de résolution
        ctx.scale(reference.scale, reference.scale);

        // Se placer au centre de l'objet
        ctx.translate(centerX, centerY);

        // Appliquer la rotation et les transformations CSS
        ctx.transform(
            matrix.a,
            matrix.b,
            matrix.c,
            matrix.d,
            0,
            0
        );

        ctx.globalAlpha = parseFloat(style.opacity);

        // Dessiner l'image en conservant sa transparence
        ctx.drawImage(
            element,
            -drawWidth / 2,
            -drawHeight / 2,
            drawWidth,
            drawHeight
        );

        ctx.restore();
    },

    // Calculer une surface à partir du canal alpha
    getSurface: function (canvas) {
        const ctx = canvas.getContext("2d", {
            willReadFrequently: true
        });

        const pixels = ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        ).data;

        let surface = 0;

        // Lire uniquement le canal alpha
        for (let i = 3; i < pixels.length; i += 4) {
            surface += pixels[i] / 255;
        }

        return surface;
    },

    // Récupérer les objets autorisés pour le recouvrement
    getCoveringObjects: function () {
        const objects = [];

        const draggableObjects =
            MarlenBrando.currentGame.draggableObjects;

        for (const [id, data] of Object.entries(
            draggableObjects
        )) {

            if (data.consumed) continue;
            if (data.inBag) continue;

            if (
                MarlenBrando.currentGame.bagContent?.id === id
            ) continue;

            if (
                data.stepId !== MarlenBrando.currentGame.stepId
            ) continue;

            // Vérifier le type de l'objet
            const type = data.type ?? id.replace(/-\d+$/, "");

            if (!this.config.objects.includes(type)) {
                continue;
            }

            const element = document.getElementById(id);

            if (!element) continue;

            // Uniquement les objets déplaçables de la scène
            if (
                element.parentElement?.id !== "draggable-container"
            ) continue;

            objects.push(element);
        }

        return objects;
    },

    // Calculer le pourcentage de recouvrement
    calculateCoverage: function () {
        if (!this.config) return 0;

        const target = document.getElementById(
            this.config.target
        );

        this.reference = this.getReference();

        if (!target || !this.reference) {
            this.currentCoverage = 0;
            return 0;
        }

        // 1. Créer le masque du personnage
        this.targetMask = this.createMask();

        const targetCtx = this.targetMask.getContext("2d", {
            willReadFrequently: true
        });

        this.drawElement(targetCtx, target);

        // Calculer la surface non transparente du personnage
        this.targetSurface = this.getSurface(
            this.targetMask
        );

        if (!this.targetSurface) {
            this.currentCoverage = 0;
            return 0;
        }

        // 2. Créer le masque de recouvrement
        this.coverageMask = this.createMask();

        const coverageCtx = this.coverageMask.getContext("2d", {
            willReadFrequently: true
        });

        const objects = this.getCoveringObjects();

        // Dessiner toutes les feuilles
        for (const element of objects) {

            const rect = element.getBoundingClientRect();

            // Ignorer les objets en dehors du référentiel
            if (
                rect.right <= this.reference.left ||
                rect.left >= this.reference.right ||
                rect.bottom <= this.reference.top ||
                rect.top >= this.reference.bottom
            ) {
                continue;
            }

            this.drawElement(coverageCtx, element);
        }

        // 3. Conserver uniquement l'intersection
        // entre les feuilles et le personnage
        coverageCtx.globalCompositeOperation =
            "destination-in";

        coverageCtx.drawImage(this.targetMask, 0, 0);

        coverageCtx.globalCompositeOperation =
            "source-over";

        // 4. Calculer la surface réellement recouverte
        const coveredSurface = this.getSurface(
            this.coverageMask
        );

        // 5. Calculer le pourcentage
        this.currentCoverage = Math.min(
            100,
            coveredSurface / this.targetSurface * 100
        );

        return this.currentCoverage;
    },

    // Afficher le pourcentage en mode administrateur
    showDebug: function () {
        if (!MarlenBrando.adminMode || !this.config) return;

        let label = document.getElementById(
            "coverage-debug"
        );

        if (!label) {
            label = document.createElement("div");

            label.id = "coverage-debug";

            MarlenBrando.gameContainer.appendChild(label);
        }

        label.textContent =
            `Recouvrement : ${this.currentCoverage.toFixed(1)} %` +
            ` / ${this.config.threshold} %`;

        label.classList.toggle(
            "validated",
            this.currentCoverage >= this.config.threshold
        );
    },

    // Vérifier si l'énigme est résolue
    checkCoverage: async function () {

        if (!this.config || this.validated) return false;

        // Vérifier si le temps est écoulé
        if (
            this.timerDeadline !== null &&
            performance.now() >= this.timerDeadline
        ) {
            return await this.finishCoverage(
                this.config.toStepTimeout
            );
        }

        // Calculer le recouvrement
        const percent = this.calculateCoverage();

        this.showDebug();

        if (!this.targetSurface) return false;

        // Vérifier si l'objectif est atteint
        if (percent >= this.config.threshold) {

            return await this.finishCoverage(
                this.config.toStep
            );
        }

        return false;
    },

    clearCoveringObjects: function () {

        if (!this.config) return;

        const reference = this.getReference();

        if (!reference) return;

        const objects = this.getCoveringObjects();

        let removed = 0;

        for (const element of objects) {

            const rect = element.getBoundingClientRect();

            // Vérifier si l'objet intersecte
            // le référentiel de calcul
            const intersects = (
                rect.right > reference.left &&
                rect.left < reference.right &&
                rect.bottom > reference.top &&
                rect.top < reference.bottom
            );

            if (!intersects) continue;

            // Supprimer l'objet des données du jeu
            delete MarlenBrando.currentGame.draggableObjects[element.id];

            // Supprimer le canvas
            element.remove();

            removed++;
        }

        if (removed > 0) {
            MarlenBrando.saveGameInLS();
        }

        return removed;
    },

    startTimer: function () {

        if (!this.config?.timeLimit) return;

        const duration = this.config.timeLimit * 1000;

        this.timerDeadline = performance.now() + duration;

        const chrono = document.querySelector(".chrono-wrapper");
        const countdown = document.getElementById("countdown");

        document.querySelector('.chrono-wrapper').classList.toggle('visible', MarlenBrando.adminMode);

        const updateTimer = () => {

            const remaining = Math.max(
                0,
                this.timerDeadline - performance.now()
            );

            const seconds = Math.ceil(remaining / 1000);

            if (countdown) {
                countdown.textContent =
                    "00:" + String(seconds).padStart(2, "0");
            }
        };

        updateTimer();

        this.timerInterval = setInterval(updateTimer, 50);

        this.timerTimeout = setTimeout(() => {

            if (!this.config || this.validated) return;

            this.finishCoverage(this.config.toStepTimeout);

        }, duration);
    },

    stopTimer: function () {

        clearInterval(this.timerInterval);
        clearTimeout(this.timerTimeout);

        if (this.timerDeadline !== null) {
            document.querySelector(".chrono-wrapper")
                ?.classList.remove("visible");
        }

        this.timerInterval = null;
        this.timerTimeout = null;
        this.timerDeadline = null;
    },

    finishCoverage: async function (toStep) {

        if (!this.config || this.validated) return false;

        this.validated = true;

        this.stopTimer();

        if (toStep) {
            await MarlenBrando.applyStep(toStep);
        }

        return true;
    },
};