MarlenBrando.Sudoku = {
    config: null,
    grid: null,
    fixedLayer: null,
    pairLayer: null,
    SIZE: 9,

    FIXED_BG_COLOR: "rgba(232, 90, 31, 0.28)",

    RED_COLOR: "#E85A1F",
    BLACK_COLOR: "#111111",
    PAIR_COLOR: "#215CFF",

    IMG: {
        1: 'pressoir',
        2: 'grille-pain',
        3: 'cafetiere',
        4: 'raclette',
        5: 'yaourtiere',
        6: 'autocuiseur',
        7: 'four',
        8: 'lave-linge',
        9: 'frigo'
    },

    _symbolImages: {},
    _resizeHandler: null,
    _resizeRaf: null,

    init: async function (config = {}) {
        this.reset();

        if (config === true) config = {};
        if (!config || typeof config !== "object") return;

        this.config = {
            gridId: "grille-sudoku",
            gridImage: "grille-sudoku.png",

            left: 5,
            top: 24,
            width: 90,

            stockTop: 10,
            stockWidth: 8,

            inset: {
                left: 0,
                right: 0,
                top: 0,
                bottom: 0
            },

            redGrid: this.emptyGrid(),

            ...config,

            stepId: MarlenBrando.currentGame.stepId,
            path: MarlenBrando.currentGame.path
        };

        this.config.inset = {
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
            ...(this.config.inset ?? {})
        };

        this.config.redGrid = this.normalizeGrid(
            config.redGrid ?? config.initialGrid
        );

        this.config.toStep = "HEPETT-premium-victoire-badge"

        ObjectMedias[this.config.gridId] = this.config.gridImage;

        for (let n = 1; n <= 9; n++) {
            ObjectMedias[`sudoku-digit-${n}`] = `sudoku-digit-${n}.png`;
        }

        // Précharger les images des objets
        const activeConfig = this.config;
        const symbolImages = await this.loadSymbolImages();

        if (
            this.config !== activeConfig ||
            !this.isActiveFor(activeConfig)
        ) return;

        this._symbolImages = symbolImages;

        const grid = await MarlenBrando.Objects.showSprite(
            this.config.gridId,
            this.config.left,
            this.config.top,
            this.config.width
        );

        if (
            this.config !== activeConfig ||
            !this.isActiveFor(activeConfig)
        ) {
            grid?.remove();
            return;
        }

        this.grid = grid;
        this.grid.style.pointerEvents = "none";

        // Créer les 9 stocks au-dessus de la grille
        for (let n = 1; n <= 9; n++) {

            MarlenBrando.addClickableZone({
                toStep: null,
                type: "square",
                spriteId: `sudoku-stock-${n}`,

                extractObject: {
                    id: `sudoku-digit-${n}`,
                    width: this.config.width / 9 * 0.72,

                    stock: {
                        left:
                            this.config.left +
                            (n - 0.5) * this.config.width / 9 -
                            this.config.stockWidth / 2,

                        top: this.config.stockTop,
                        width: this.config.stockWidth
                    }
                }
            });
        }

        this.cleanSavedDigits();
        this.refreshLayout();
        this.bindResize();

        MarlenBrando.saveGameInLS();
    },

    reset: function () {

        this.fixedLayer?.remove();
        this.pairLayer?.remove();

        this.fixedLayer = null;
        this.pairLayer = null;
        this.grid = null;
        this.config = null;

        this._symbolImages = {};

        if (this._resizeHandler) {
            window.removeEventListener(
                "resize",
                this._resizeHandler
            );

            this._resizeHandler = null;
        }

        if (this._resizeRaf) {
            cancelAnimationFrame(this._resizeRaf);
            this._resizeRaf = null;
        }
    },

    bindResize: function () {

        this._resizeHandler = () => {

            if (this._resizeRaf) {
                cancelAnimationFrame(this._resizeRaf);
            }

            this._resizeRaf = requestAnimationFrame(() => {

                if (this.isActive()) {
                    this.refreshLayout();
                }
            });
        };

        window.addEventListener(
            "resize",
            this._resizeHandler
        );
    },

    resetGrid: function () {

        if (!this.isActive()) return;

        const game = MarlenBrando.currentGame;

        delete game.sudokuErrorActive;

        // Supprimer les objets placés par le joueur
        for (const [id, data] of this.entries()) {

            document.getElementById(id)?.remove();

            delete game.draggableObjects[id];
        }

        this.updateContinueArrow();
    },

    refreshLayout: function () {

        if (!this.isActive() || !this.grid) return;

        // Recaler les objets déjà posés
        for (const [id, data] of this.entries()) {

            if (!Number.isInteger(data.sudokuCell)) continue;

            if (this.getFixedValue(data.sudokuCell)) {

                delete MarlenBrando.currentGame.draggableObjects[id];

                document.getElementById(id)?.remove();

                continue;
            }

            const geometry = this.getCellGeometry(
                data.sudokuCell
            );

            if (!geometry) continue;

            Object.assign(data, geometry, {
                rotation: 0
            });

            const element = document.getElementById(id);

            if (element) {
                this.applyGeometry(element, data, geometry);
            }
        }

        this.showFixedDigits();
        this.updateContinueArrow(true);
    },

    isActive: function () {

        if (!this.config) return false;

        return this.isActiveFor(this.config);
    },

    isActiveFor: function (config) {

        const game = MarlenBrando.currentGame;

        return !!config &&
            game.stepId === config.stepId &&
            game.path === config.path;
    },

    emptyGrid: function () {

        return Array.from(
            { length: 9 },
            () => Array(9).fill(0)
        );
    },

    normalizeGrid: function (grid) {

        const out = this.emptyGrid();

        for (let r = 0; r < 9; r++) {

            for (let c = 0; c < 9; c++) {

                out[r][c] =
                    Number(grid?.[r]?.[c] ?? 0) || 0;
            }
        }

        return out;
    },

    // ========================================
    // AFFICHAGE DES CHIFFRES ET DES IMAGES
    // ========================================

    createTextCanvas: function (
        text,
        {
            width = 220,
            height = 220,
            color = "#111111",
            font = "normal 155px Arial, sans-serif",
            strokeColor = "rgba(255,255,255,0.95)",
            strokeWidth = 10,
            shadowColor = "rgba(0,0,0,0.15)",
            shadowBlur = 4
        } = {}
    ) {

        const canvas = document.createElement("canvas");

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");

        ctx.clearRect(0, 0, width, height);

        ctx.font = font;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.shadowColor = shadowColor;
        ctx.shadowBlur = shadowBlur;

        if (strokeWidth > 0) {

            ctx.lineJoin = "round";
            ctx.lineWidth = strokeWidth;
            ctx.strokeStyle = strokeColor;

            ctx.strokeText(
                text,
                width / 2,
                height / 2 + 4
            );
        }

        ctx.fillStyle = color;

        ctx.fillText(
            text,
            width / 2,
            height / 2 + 4
        );

        return canvas;
    },

    // Précharger les images déclarées dans IMG
    loadSymbolImages: async function () {

        const images = {};

        await Promise.all(
            Object.entries(this.IMG).map(async ([value, id]) => {

                if (!/^[1-9]$/.test(value)) return;

                const file = ObjectMedias[id];

                if (!file) {

                    console.warn(
                        `Sudoku : image introuvable dans ObjectMedias (${id})`
                    );

                    return;
                }

                try {

                    const img = new Image();

                    img.src = `media/objets/${file}`;

                    await img.decode();

                    images[value] = img;

                } catch (error) {

                    console.warn(
                        `Sudoku : impossible de charger ${file}`,
                        error
                    );
                }
            })
        );

        return images;
    },

    // Créer un chiffre ou une image selon le dictionnaire IMG
    createSymbolCanvas: function (
        value,
        { fixed = false } = {}
    ) {

        const img = this._symbolImages[value];

        // Aucun PNG associé : afficher le chiffre
        if (!img) {

            return this.createTextCanvas(
                String(value),
                {
                    width: 220,
                    height: 220,

                    color: fixed
                        ? this.RED_COLOR
                        : this.BLACK_COLOR,

                    font: fixed
                        ? "bold 155px Arial, sans-serif"
                        : "normal 155px Arial, sans-serif"
                }
            );
        }

        // Créer le canvas transparent de l'objet
        const canvas = document.createElement("canvas");

        canvas.width = 220;
        canvas.height = 220;

        const ctx = canvas.getContext("2d");

        const size = fixed ? 212 : 216;

        // Conserver les proportions de l'image
        const ratio = Math.min(
            size / img.naturalWidth,
            size / img.naturalHeight
        );

        const w = img.naturalWidth * ratio;
        const h = img.naturalHeight * ratio;

        // Centrer l'image dans le canvas
        ctx.drawImage(
            img,
            (220 - w) / 2,
            (220 - h) / 2,
            w,
            h
        );

        return canvas;
    },

    // Utilisé par DraggableObjects.createSpriteCanvas()
    createDigitCanvas: function (src) {

        const match =
            /(?:^|\/)sudoku-digit-([1-9])\.png$/.exec(src);

        if (!match) return null;

        return this.createSymbolCanvas(
            Number(match[1])
        );
    },

    // ========================================
    // GESTION DES OBJETS DU SUDOKU
    // ========================================

    entries: function () {

        if (!this.isActive()) return [];

        return Object.entries(
            MarlenBrando.currentGame.draggableObjects ?? {}
        ).filter(([, data]) =>

            data.stepId === this.config.stepId &&

            /^sudoku-digit-[1-9]$/.test(data.type) &&

            !data.consumed &&
            !data.inBag
        );
    },

    cleanSavedDigits: function () {

        if (!this.isActive()) return;

        const seen = new Set();

        for (const [id, data] of this.entries()) {

            if (!Number.isInteger(data.sudokuCell)) {

                delete MarlenBrando.currentGame.draggableObjects[id];

                document.getElementById(id)?.remove();

                continue;
            }

            if (
                this.getFixedValue(data.sudokuCell) ||
                seen.has(data.sudokuCell)
            ) {

                delete MarlenBrando.currentGame.draggableObjects[id];

                document.getElementById(id)?.remove();

                continue;
            }

            seen.add(data.sudokuCell);

            const geometry = this.getCellGeometry(
                data.sudokuCell
            );

            if (!geometry) continue;

            Object.assign(data, geometry, {
                rotation: 0
            });
        }
    },

    getFixedValue: function (cell) {

        if (
            !Number.isInteger(cell) ||
            cell < 0 ||
            cell >= 81
        ) {
            return 0;
        }

        const row = Math.floor(cell / 9);
        const col = cell % 9;

        return this.config?.redGrid?.[row]?.[col] ?? 0;
    },

    getFixedColor: function (cell) {

        return this.getFixedValue(cell)
            ? this.RED_COLOR
            : null;
    },

    // ========================================
    // POSITIONNEMENT DANS LA GRILLE
    // ========================================

    getBoardRect: function () {

        if (
            !this.grid?.isConnected ||
            !this.isActive()
        ) return null;

        const rect = this.grid.getBoundingClientRect();

        const inset = this.config.inset;

        const width =
            rect.width * (1 - inset.left - inset.right);

        const height =
            rect.height * (1 - inset.top - inset.bottom);

        if (!(width > 0 && height > 0)) return null;

        return {
            left: rect.left + rect.width * inset.left,
            top: rect.top + rect.height * inset.top,
            width,
            height
        };
    },

    getCellAt: function (x, y) {

        const board = this.getBoardRect();

        if (!board) return null;

        const col = Math.floor(
            (x - board.left) / board.width * this.SIZE
        );

        const row = Math.floor(
            (y - board.top) / board.height * this.SIZE
        );

        if (
            row < 0 ||
            row >= this.SIZE ||
            col < 0 ||
            col >= this.SIZE
        ) {
            return null;
        }

        return row * this.SIZE + col;
    },

    getCellGeometry: function (cell) {

        if (
            !Number.isInteger(cell) ||
            cell < 0 ||
            cell >= 81
        ) {
            return null;
        }

        const board = this.getBoardRect();

        const container = document.getElementById(
            "draggable-container"
        );

        if (!board || !container) return null;

        const rect = container.getBoundingClientRect();

        if (!rect.width || !rect.height) return null;

        const w = board.width / 9;
        const h = board.height / 9;

        const size = Math.min(w, h) * 0.92;

        const row = Math.floor(cell / 9);
        const col = cell % 9;

        return {

            left: (
                board.left +
                col * w +
                (w - size) / 2 -
                rect.left
            ) / rect.width * 100,

            top: (
                board.top +
                row * h +
                (h - size) / 2 -
                rect.top
            ) / rect.height * 100,

            width: size / rect.width * 100
        };
    },

    applyGeometry: function (element, data, geometry) {

        Object.assign(data, geometry, {
            rotation: 0
        });

        Object.assign(element.style, {
            left: `${data.left}%`,
            top: `${data.top}%`,
            width: `${data.width}%`,
            transform: "none"
        });
    },

    createOverlayLayer: function (id, zIndex = 11) {

        const layer = document.createElement("div");

        layer.id = id;

        layer.classList.add("custom-sprite");

        Object.assign(layer.style, {

            position: "absolute",

            left: this.grid.style.left,
            top: this.grid.style.top,
            width: this.grid.style.width,

            aspectRatio:
                `${this.grid.width} / ${this.grid.height}`,

            pointerEvents: "none",

            zIndex: String(zIndex)
        });

        this.grid.parentElement.appendChild(layer);

        return layer;
    },

    // ========================================
    // AFFICHAGE DES CASES IMPOSEES
    // ========================================

    showFixedDigits: function () {

        this.fixedLayer?.remove();
        this.fixedLayer = null;

        if (!this.grid || !this.isActive()) return;

        const layer = this.createOverlayLayer(
            "sudoku-fixed-digits",
            11
        );

        const inset = this.config.inset;

        const boardWidth =
            1 - inset.left - inset.right;

        const boardHeight =
            1 - inset.top - inset.bottom;

        for (let cell = 0; cell < 81; cell++) {

            const value = this.getFixedValue(cell);

            if (!value) continue;

            const row = Math.floor(cell / 9);
            const col = cell % 9;

            // Fond rouge/orangé semi-transparent dans la case
            const bg = document.createElement("div");

            Object.assign(bg.style, {
                position: "absolute",
                left: `${(inset.left + col * boardWidth / 9) * 100}%`,
                top: `${(inset.top + row * boardHeight / 9) * 100}%`,
                width: `${boardWidth / 9 * 100}%`,
                height: `${boardHeight / 9 * 100}%`,
                backgroundColor: this.FIXED_BG_COLOR,
                pointerEvents: "none"
            });

            layer.appendChild(bg);

            // Image ou chiffre imposé
            const digit = this.createSymbolCanvas(
                value,
                { fixed: true }
            );

            Object.assign(digit.style, {
                position: "absolute",
                left: `${(inset.left + (col + 0.5) * boardWidth / 9) * 100}%`,
                top: `${(inset.top + (row + 0.5) * boardHeight / 9) * 100}%`,
                width: `${boardWidth / 9 * 92}%`,
                height: "auto",
                transform: "translate(-50%, -50%)",
                pointerEvents: "none"
            });

            layer.appendChild(digit);
        }

        this.fixedLayer = layer;
    },

    // ========================================
    // LOGIQUE DU SUDOKU
    // ========================================

    getValues: function () {

        // Récupérer les valeurs imposées
        const values = this.config.redGrid.map(
            row => [...row]
        );

        // Ajouter les valeurs des objets du joueur
        for (const [, data] of this.entries()) {

            const cell = data.sudokuCell;

            if (
                !Number.isInteger(cell) ||
                cell < 0 ||
                cell >= 81
            ) {
                continue;
            }

            if (this.getFixedValue(cell)) continue;

            const row = Math.floor(cell / 9);
            const col = cell % 9;

            values[row][col] = Number(
                data.type.split("-").pop()
            );
        }

        return values;
    },

    getCandidates: function (cell, values = null) {

        if (
            !Number.isInteger(cell) ||
            cell < 0 ||
            cell >= 81
        ) {
            return [];
        }

        if (this.getFixedValue(cell)) return [];

        values ??= this.getValues();

        const row = Math.floor(cell / 9);
        const col = cell % 9;

        if (values[row][col] !== 0) return [];

        const used = new Set();

        // Lignes et colonnes
        for (let i = 0; i < 9; i++) {

            if (values[row][i]) {
                used.add(values[row][i]);
            }

            if (values[i][col]) {
                used.add(values[i][col]);
            }
        }

        // Blocs de 3 x 3
        const br = Math.floor(row / 3) * 3;
        const bc = Math.floor(col / 3) * 3;

        for (let r = br; r < br + 3; r++) {

            for (let c = bc; c < bc + 3; c++) {

                if (values[r][c]) {
                    used.add(values[r][c]);
                }
            }
        }

        const candidates = [];

        for (let n = 1; n <= 9; n++) {

            if (!used.has(n)) {
                candidates.push(n);
            }
        }

        return candidates;
    },

    getUnits: function () {

        const units = [];

        // Lignes
        for (let r = 0; r < 9; r++) {

            units.push(
                Array.from(
                    { length: 9 },
                    (_, c) => r * 9 + c
                )
            );
        }

        // Colonnes
        for (let c = 0; c < 9; c++) {

            units.push(
                Array.from(
                    { length: 9 },
                    (_, r) => r * 9 + c
                )
            );
        }

        // Blocs de 3 x 3
        for (let br = 0; br < 3; br++) {

            for (let bc = 0; bc < 3; bc++) {

                const unit = [];

                for (let r = 0; r < 3; r++) {

                    for (let c = 0; c < 3; c++) {

                        unit.push(
                            (br * 3 + r) * 9 +
                            (bc * 3 + c)
                        );
                    }
                }

                units.push(unit);
            }
        }

        return units;
    },

    // ========================================
    // DETECTION ET AFFICHAGE DES DOUBLETTES
    // ========================================

    getNakedPairs: function () {

        const values = this.getValues();

        const pairMap = new Map();

        const candidates = Array.from(
            { length: 81 },

            (_, cell) =>
                this.getCandidates(cell, values)
        );

        // Parcourir les 27 unités
        for (const unit of this.getUnits()) {

            const groups = new Map();

            for (const cell of unit) {

                const pair = candidates[cell];

                if (pair.length !== 2) continue;

                const key = pair.join("-");

                if (!groups.has(key)) {
                    groups.set(key, []);
                }

                groups.get(key).push(cell);
            }

            for (const [key, cells] of groups) {

                if (cells.length !== 2) continue;

                const pair = key.split("-").map(Number);

                for (const cell of cells) {

                    pairMap.set(cell, pair);
                }
            }
        }

        return pairMap;
    },

    showPairHints: function () {

        this.pairLayer?.remove();
        this.pairLayer = null;

        if (!this.grid || !this.isActive()) return;

        const layer = this.createOverlayLayer(
            "sudoku-pair-hints",
            10
        );

        const inset = this.config.inset;

        const boardWidth =
            1 - inset.left - inset.right;

        const boardHeight =
            1 - inset.top - inset.bottom;

        const pairMap = this.getNakedPairs();

        for (const [cell, pair] of pairMap.entries()) {

            const row = Math.floor(cell / 9);
            const col = cell % 9;

            // Les doublettes restent affichées en chiffres bleus
            const hint = this.createTextCanvas(
                pair.join(" "),
                {
                    width: 360,
                    height: 170,

                    color: this.PAIR_COLOR,

                    font:
                        "900 132px Arial Black, Arial, sans-serif",

                    strokeColor:
                        "rgba(255,255,255,0.98)",

                    strokeWidth: 12,

                    shadowColor:
                        "rgba(0,0,0,0.08)",

                    shadowBlur: 2
                }
            );

            Object.assign(hint.style, {

                position: "absolute",

                left: `${(
                    inset.left +
                    (col + 0.08) * boardWidth / 9
                ) * 100
                    }%`,

                top: `${(
                    inset.top +
                    (row + 0.08) * boardHeight / 9
                ) * 100
                    }%`,

                width: `${boardWidth / 9 * 65}%`,

                height: "auto",

                pointerEvents: "none"
            });

            layer.appendChild(hint);
        }

        this.pairLayer = layer;
    },

    // ========================================
    // DEPOT DES OBJETS DANS LA GRILLE
    // ========================================

    handleDrop: async function (
        element,
        event,
        initialStyle
    ) {

        if (!this.isActive()) return false;

        const game = MarlenBrando.currentGame;

        const data = game.draggableObjects[element.id];

        if (
            !data ||
            !/^sudoku-digit-[1-9]$/.test(data.type)
        ) {
            return false;
        }

        const cell = this.getCellAt(
            event.clientX,
            event.clientY
        );

        // Déposé hors de la grille : supprimer l'objet
        if (!Number.isInteger(cell)) {

            delete game.draggableObjects[element.id];

            element.remove();

            MarlenBrando.saveGameInLS();
            this.updateContinueArrow();

            return true;
        }

        // Vérifier si la case est déjà occupée
        const occupiedByFixed =
            !!this.getFixedValue(cell);

        const occupiedByDigit = this.entries().some(

            ([id, obj]) =>

                id !== element.id &&
                obj.sudokuCell === cell
        );

        if (occupiedByFixed || occupiedByDigit) {

            // Restaurer la position précédente
            if (Number.isInteger(data.sudokuCell)) {

                const geometry = this.getCellGeometry(
                    data.sudokuCell
                );

                if (geometry) {

                    this.applyGeometry(
                        element,
                        data,
                        geometry
                    );

                } else {

                    element.style.cssText = initialStyle;
                }

            } else {

                // Annuler l'extraction
                delete game.draggableObjects[element.id];

                element.remove();
            }

            MarlenBrando.saveGameInLS();
            this.updateContinueArrow();

            return true;
        }

        const geometry = this.getCellGeometry(cell);

        if (!geometry) {

            delete game.draggableObjects[element.id];

            element.remove();

            MarlenBrando.saveGameInLS();
            this.updateContinueArrow();

            return true;
        }

        // Enregistrer la nouvelle position
        data.sudokuCell = cell;
        data.stepId = this.config.stepId;
        data.inBag = false;

        this.applyGeometry(
            element,
            data,
            geometry
        );

        MarlenBrando.saveGameInLS();
        this.updateContinueArrow();

        return true;
    },

    updateContinueArrow: function () {

        if (!this.isActive()) return;

        const game = MarlenBrando.currentGame;

        const arrow = document.getElementById("sudoku-continuer");

        const backZone = document.getElementById(
            "HEPETT-premium-corridor-zone"
        );

        // Conserver l'état d'erreur tant que le sudoku
        // n'a pas été réinitialisé
        if (game.sudokuErrorActive) {

            if (arrow) arrow.style.display = "none";

            if (backZone) backZone.style.display = "";

            // Restaurer les flammes si elles ne sont plus affichées
            if (!document.querySelector(".gif-sudoku-erreur")) {
                this.showErrorGifs();
            }

            return;
        }

        // Fonctionnement normal
        if (arrow) {
            arrow.style.display = this.isFull() ? "block" : "none";
        }

        if (backZone) {
            backZone.style.display = "";
        }

        document.querySelectorAll(".gif-sudoku-erreur")
            .forEach(element => element.remove());

        MarlenBrando.saveGameInLS();
    },

    validateGrid: function () {

        if (!this.isFull()) return false;

        const values = this.getValues();
        const solution = this.config.solution;

        // Comparer chaque case avec la solution
        const correct = values.every((row, r) =>
            row.every((value, c) =>
                value === solution[r][c]
            )
        );

        // Retirer les anciens GIF d'erreur
        document.querySelectorAll(".gif-sudoku-erreur")
            .forEach(element => element.remove());

        if (!correct) {

            MarlenBrando.updateAudioChannel(
                "fail.mp3",
                "nextShortEl",
                "short-sound"
            );

            this.showErrorGifs();
        }

        return correct;
    },

    showErrorGifs: function () {

        MarlenBrando.currentGame.sudokuErrorActive = true;
        MarlenBrando.saveGameInLS();

        // Masquer la flèche de validation
        const arrow = document.getElementById("sudoku-continuer");

        if (arrow) {
            arrow.style.display = "none";
        }

        const board = this.getBoardRect();

        if (!board) return;

        // Zone intérieure autorisée pour les flammes
        const area = {
            left: board.left + board.width * 0.12,
            top: board.top + board.height * 0.12,
            width: board.width * 0.76,
            height: board.height * 0.73
        };

        const scene = MarlenBrando.imageEl.parentElement
            .getBoundingClientRect();

        for (const gif of this.config.errorGifs ?? []) {

            const count = gif.count ?? 1;

            // Les 9 blocs du sudoku
            const sectors = Array.from({ length: 9 }, (_, i) => i);

            for (let i = 0; i < count; i++) {

                const promise = MarlenBrando.showImage(gif.src, {
                    class: `sudoku-erreur ${gif.class ?? ""}`
                });

                if (!gif.randomInGrid) continue;

                // Choisir un bloc aléatoire encore disponible
                if (!sectors.length) continue;

                const index = Math.floor(Math.random() * sectors.length);
                const sector = sectors.splice(index, 1)[0];

                const col = sector % 3;
                const row = Math.floor(sector / 3);

                // Position aléatoire à l'intérieur du bloc
                const x = board.left + board.width *
                    (col + 0.3 + Math.random() * 0.4) / 3;

                const y = board.top + board.height *
                    (row + 0.3 + Math.random() * 0.4) / 3;

                promise.then(img => {

                    if (!img?.isConnected || !this.isActive()) return;

                    img.style.width = `${18 + Math.random() * 8}%`;

                    img.style.maxWidth = `${area.width}px`;
                    img.style.maxHeight = `${area.height}px`;

                    const rect = img.getBoundingClientRect();

                    // Tenir compte de la taille réelle de la flamme
                    const availableWidth = Math.max(0, area.width - rect.width);
                    const availableHeight = Math.max(0, area.height - rect.height);

                    const x = area.left + rect.width / 2 +
                        availableWidth * (col + 0.3 + Math.random() * 0.4) / 3;

                    const y = area.top + rect.height / 2 +
                        availableHeight * (row + 0.3 + Math.random() * 0.4) / 3;

                    Object.assign(img.style, {
                        left: `${(x - scene.left) / scene.width * 100}%`,
                        top: `${(y - scene.top) / scene.height * 100}%`,
                        visibility: "visible"
                    });
                });
            }
        }
    },

    isFull: function () {

        if (!this.isActive()) return false;

        return this.getValues().every(row =>
            row.every(value => value >= 1 && value <= 9)
        );
    },

    isSolved: function () {

        const values = this.getValues();

        const valid = group =>

            group.length === 9 &&

            group.every(n => n >= 1 && n <= 9) &&

            new Set(group).size === 9;

        for (let i = 0; i < 9; i++) {

            // Vérifier la ligne
            if (!valid(values[i])) {
                return false;
            }

            // Vérifier la colonne
            if (!valid(values.map(row => row[i]))) {
                return false;
            }

            // Vérifier le bloc
            const block = [];

            const br = Math.floor(i / 3) * 3;
            const bc = (i % 3) * 3;

            for (let r = 0; r < 3; r++) {

                for (let c = 0; c < 3; c++) {

                    block.push(
                        values[br + r][bc + c]
                    );
                }
            }

            if (!valid(block)) {
                return false;
            }
        }

        return true;
    }
};