MarlenBrando.Objects = {
    DEFAULT_OBJ_SIZE: 32,
    NO_ROTATION_TYPES: [
        'millenium-droit',
        'kristen'
    ],
    BAG_OBJECT_MEDIAS: {
        'essuie-glace': 'essuie-glace + lumière.png',
    },
    init: function (currentGame, adminMode) {
        this.currentGame = currentGame;
        this.adminMode = adminMode;

        if (this.adminMode) {
            this.enableObjectDebug();
        }

        // Initialiser les 10 bottes de paille
        this.createDraggableObjects();
    },

    showSprite: async function (
        id,
        left = null,
        top = null,
        width = null,
        rotation = 0,
        options = {}
    ) {
        const canvas = await this.createSpriteCanvas(
            `media/objets/${ObjectMedias[id] ?? id + ".png"}`
        );

        canvas.classList.add(id);

        const container = document.getElementById(
            id + "-container"
        );

        const parent = container ?? document.querySelector(".img-wrapper");

        if (options.receptacleRendering === true) {

            canvas.id = id;

            const wrapper = document.createElement("div");

            wrapper.classList.add("receptacle-sprite-container");

            wrapper.style.left =
                `${left - options.containerWidth / 2}%`;

            wrapper.style.top =
                `${top - options.containerHeight / 2}%`;

            wrapper.style.width =
                `${options.containerWidth}%`;

            wrapper.style.height =
                `${options.containerHeight}%`;

            wrapper.style.transform = `rotate(${rotation}deg)`;

            wrapper.appendChild(canvas);
            parent.appendChild(wrapper);

            return canvas;
        }

        // Fonctionnement historique inchangé

        if (left !== null || top !== null || width !== null) {

            canvas.classList.add("custom-sprite");
            canvas.id = id;

            canvas.style.left = `${left ?? 0}%`;
            canvas.style.top = `${top ?? 0}%`;

            if (width !== null) {
                canvas.style.width = `${width}%`;
            }

            canvas.style.height = "auto";

            if (this.adminMode) {
                canvas.style.pointerEvents = "auto";
            }

            canvas.style.transform = `rotate(${rotation}deg)`;

        } else {

            canvas.style.left = "70%";
        }

        parent.appendChild(canvas);

        return canvas;
    },
    enableObjectDebug: function () {
        const tooltip = document.createElement("div");
        tooltip.id = "object-debug-tooltip";
        document.body.appendChild(tooltip);

        document.addEventListener("pointermove", (e) => {

            const element = e.target instanceof Element
                ? e.target.closest(".draggable")
                : null;

            if (element) {
                tooltip.textContent = element.id;
                tooltip.style.display = "block";

                tooltip.style.left = `${e.clientX + 15}px`;
                tooltip.style.top = `${e.clientY - 30}px`;
            } else {
                tooltip.style.display = "none";
            }
        });
    },
    addObjectToBag: async function (type) {

        if (!this.currentGame.hasBag) return;

        if (this.currentGame.bagContent?.id) {
            console.warn("Le sac est déjà plein.");
            return;
        }

        const id = this.createDraggableObject(
            type,
            this.currentGame.stepId
        );

        if (!id) return;

        this.currentGame.draggableObjects[id].inBag = true;
        this.currentGame.bagContent = { id };

        await this.attachBag();

        MarlenBrando.saveGameInLS();

        return id;
    },
    removeSprites: function (sprite) {
        const container = document.getElementById(
            sprite + "-container"
        );

        // Supprimer les sprites utilisant un conteneur spécifique
        if (container) {
            container.replaceChildren();
        }

        // Supprimer les sprites positionnés directement dans la scène
        document.querySelectorAll(".custom-sprite")
            .forEach(canvas => {
                if (canvas.classList.contains(sprite)) {
                    canvas.remove();
                }
            });
    },
    showDraggableObjects: async function () {
        const container = document.getElementById("draggable-container");
        const sprites = [];

        for (const [id, data] of Object.entries(this.currentGame.draggableObjects)) {

            // Ne pas afficher les objets consommés
            if (data.consumed) continue;

            // Ne pas afficher les objets transportés dans le sac
            if (data.inBag) continue;
            if (this.currentGame.bagContent?.id === id) continue;

            // Afficher uniquement les objets de l'étape actuelle
            if (!this.isObjectInLocation(data)) continue;

            // Empêcher les doublons dans le DOM
            if (document.getElementById(id)) continue;

            const type = data.type ?? id.replace(/-\d+$/, "");

            const src = ObjectMedias[type]
                ? `media/objets/${ObjectMedias[type]}`
                : data.src;

            if (!src) {
                console.error("Image introuvable pour :", id);
                continue;
            }

            const canvas = await this.createSpriteCanvas(src);

            canvas.id = id;
            canvas.draggable = false;

            canvas.classList.add("draggable");

            canvas.style.top = `${data.top}%`;
            canvas.style.left = `${data.left}%`;
            if (this.NO_ROTATION_TYPES.includes(type)) {
                data.rotation = 0;
            }
            canvas.style.transform = `rotate(${data.rotation ?? 0}deg)`;
            if (data.width !== undefined && data.width !== null) {
                canvas.style.width = `${data.width}%`;
            }

            this.enableDrag(canvas);

            container.appendChild(canvas);

            if (this.applyPendingPlacement(canvas, data)) {
                MarlenBrando.saveGameInLS();
            }

            sprites.push(canvas);
        }

        return sprites;
    },
    createDraggableObject: function (
        type,
        stepId,
        top = 60,
        left = 40,
        rotation = 0
    ) {
        if (!ObjectMedias[type]) {
            console.error("Type d'objet inconnu :", type);
            return null;
        }

        let index = 0;

        while (this.currentGame.draggableObjects[`${type}-${index}`]) {
            index++;
        }

        const id = `${type}-${index}`;

        this.currentGame.draggableObjects[id] = {
            type: type,
            stepId: stepId,
            top: top,
            left: left,
            rotation: rotation,
            inBag: false,
            consumed: false,
            src: `media/objets/${ObjectMedias[type]}`
        };

        return id;
    },
    addObject: async function (clickZone) {

        const config = clickZone.addObject;

        // Empêcher les doublons dans la scène
        if (config.unique) {

            const alreadyExists = Object.values(
                this.currentGame.draggableObjects
            ).some(data =>
                data.type === config.id &&
                data.stepId === this.currentGame.stepId &&
                !data.consumed &&
                !data.inBag
            );

            if (alreadyExists) return;
        }

        const id = this.createDraggableObject(
            config.id,
            this.currentGame.stepId,
            this.getRandomPosition(config.top),
            this.getRandomPosition(config.left),
            config.width,
            config.rotation ?? this.randomObjectRotation()
        );

        if (!id) return;

        await this.showDraggableObjects();

        MarlenBrando.saveGameInLS();

        return id;
    },
    attachBag: async function (zoneId) {
        this.currentGame.bagContent ??= {};

        let bag = document.querySelector(
            "#attached-bag-container .attached-bag"
        );

        if (!bag) {
            bag = await this.showSprite("attached-bag", 3, 83, 25);

            // Restaurer la position sauvegardée
            const position = this.currentGame.bagPosition;

            if (position) {
                bag.style.left = `${position.left}%`;
                bag.style.top = `${position.top}%`;

                bag.style.right = "auto";
                bag.style.bottom = "auto";
            }

            // Activer le déplacement du sac
            this.enableBagDrag(bag);
        }

        if (zoneId) {
            this.removeSprites("bag");
            document.getElementById(zoneId)?.remove();
        }

        const content = this.currentGame.bagContent;

        if (!content.id) {
            MarlenBrando.saveGameInLS();
            return;
        }

        const data = this.currentGame.draggableObjects[content.id];

        if (!data || data.consumed) return;

        const type = data.type ?? content.id.replace(/-\d+$/, "");

        const src = ObjectMedias[type]
            ? `media/objets/${ObjectMedias[type]}`
            : data.src;

        if (!src) {
            console.error("Image introuvable pour :", content.id);
            return;
        }

        let canvas = document.getElementById(content.id);

        if (!canvas) {
            canvas = await this.createSpriteCanvas(src);

            canvas.id = content.id;
            canvas.draggable = false;

            canvas.classList.add("draggable");

            this.enableDrag(canvas);
        }

        if (await this.snapToBag(canvas)) {
            data.inBag = true;
        }

        MarlenBrando.saveGameInLS();
    },
    getBagDropZone: function () {
        const container = document.getElementById(
            "attached-bag-container"
        );

        if (!container || !this.currentGame.hasBag) return null;

        // Le sac est masqué
        if (getComputedStyle(container).display === "none") {
            return null;
        }

        const bag = container.querySelector(".attached-bag");

        if (!bag) return null;

        const bagRect = bag.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();

        if (!containerRect.width || !containerRect.height) {
            return null;
        }

        const dropZone_w = 155 / 470 * bagRect.width;
        const dropZone_h = 155 / 510 * bagRect.height;

        const x = bagRect.left + dropZone_w;
        const y = bagRect.top + dropZone_h;

        const width = dropZone_w * 1.5;
        const height = dropZone_h * 1.5;

        return {
            container: container,

            x: x,
            y: y,
            width: width,
            height: height,

            style: {
                left: `${(x - containerRect.left) / containerRect.width * 100}%`,
                top: `${(y - containerRect.top) / containerRect.height * 100}%`,
                width: `${width / containerRect.width * 100}%`,
                height: `${height / containerRect.height * 100}%`
            }
        };
    },
    updateObjectImage: async function (element, inBag) {

        const data = this.currentGame.draggableObjects[element.id];

        if (!data) return;

        const type = data.type;
        const bagMedia = this.BAG_OBJECT_MEDIAS[type];

        // Ne rien modifier pour les objets sans variante
        if (!bagMedia) return;

        const src = inBag
            ? `media/objets/${bagMedia}`
            : `media/objets/${ObjectMedias[type]}`;

        try {

            const image = await this.createSpriteCanvas(src);

            element.width = image.width;
            element.height = image.height;

            const ctx = element.getContext("2d");
            ctx.drawImage(image, 0, 0);

        } catch (error) {
            console.error("Erreur de changement d'image :", error);
        }
    },
    snapToBag: async function (element) {

        const zone = this.getBagDropZone();

        if (!zone) return false;

        zone.container.appendChild(element);

        Object.assign(element.style, zone.style);

        element.style.objectFit = "contain";
        element.style.transform = "none";

        element.classList.add("in-bag");

        // Afficher la variante de l'objet dans le sac
        await this.updateObjectImage(element, true);

        return true;
    },
    enableBagDrag: function (bag) {
        let activePointer = null;

        let startX = 0;
        let startY = 0;

        let startLeft = 0;
        let startTop = 0;

        let initialStyle = "";

        // Déplacer également le contenu du sac
        const updateBagContent = () => {
            const zone = this.getBagDropZone();

            if (!zone) return;

            const dropZone = document.getElementById("bag-drop-zone");

            if (dropZone) {
                Object.assign(dropZone.style, zone.style);
            }

            const contentId = this.currentGame.bagContent?.id;

            if (!contentId) return;

            const content = document.getElementById(contentId);

            if (content) {
                Object.assign(content.style, zone.style);
            }
        };

        // Début du déplacement
        bag.addEventListener("pointerdown", (e) => {
            if (activePointer !== null) return;
            if (this.activeDraggedObject) return;
            if (e.button !== 0) return;

            const zone = this.getBagDropZone();

            // Vérifier si le sac contient un objet
            const hasContent = !!this.currentGame.bagContent?.id;

            // Bloquer le déplacement depuis le réceptacle
            // uniquement si le sac contient un objet
            if (
                hasContent &&
                zone &&
                e.clientX >= zone.x &&
                e.clientX <= zone.x + zone.width &&
                e.clientY >= zone.y &&
                e.clientY <= zone.y + zone.height
            ) {
                return;
            }

            e.preventDefault();

            activePointer = e.pointerId;
            this.activeDraggedObject = bag;

            initialStyle = bag.style.cssText;

            const rect = bag.parentElement.getBoundingClientRect();
            const bagRect = bag.getBoundingClientRect();

            startX = e.clientX;
            startY = e.clientY;

            startLeft = bagRect.left - rect.left;
            startTop = bagRect.top - rect.top;

            bag.setPointerCapture(e.pointerId);
            bag.classList.add("dragging");
        });

        // Déplacement du sac
        bag.addEventListener("pointermove", (e) => {
            if (e.pointerId !== activePointer) return;

            const rect = bag.parentElement.getBoundingClientRect();
            const bagRect = bag.getBoundingClientRect();

            let x = startLeft + e.clientX - startX;
            let y = startTop + e.clientY - startY;

            // Empêcher le sac de sortir de la scène
            x = Math.max(0, Math.min(rect.width - bagRect.width, x));
            y = Math.max(0, Math.min(rect.height - bagRect.height, y));

            bag.style.left = `${x / rect.width * 100}%`;
            bag.style.top = `${y / rect.height * 100}%`;

            bag.style.right = "auto";
            bag.style.bottom = "auto";

            updateBagContent();
        });

        // Fin du déplacement
        const stopDrag = (e) => {
            if (e.pointerId !== activePointer) return;

            activePointer = null;
            this.activeDraggedObject = null;

            bag.classList.remove("dragging");

            // Annulation du déplacement
            if (e.type !== "pointerup") {
                bag.style.cssText = initialStyle;
                updateBagContent();
                return;
            }

            // Sauvegarde de la position du sac
            const rect = bag.parentElement.getBoundingClientRect();
            const bagRect = bag.getBoundingClientRect();

            this.currentGame.bagPosition = {
                left: (bagRect.left - rect.left) / rect.width * 100,
                top: (bagRect.top - rect.top) / rect.height * 100
            };

            MarlenBrando.saveGameInLS();
        };

        bag.addEventListener("pointerup", stopDrag);
        bag.addEventListener("pointercancel", stopDrag);
        bag.addEventListener("lostpointercapture", stopDrag);
    },
    resetBag: function () {
        const bagObjectId = this.currentGame.bagContent?.id;

        // Supprimer définitivement l'objet contenu dans le sac
        if (bagObjectId) {
            delete this.currentGame.draggableObjects[bagObjectId];
            document.getElementById(bagObjectId)?.remove();
        }

        // Réinitialiser les données du sac
        this.currentGame.hasBag = false;
        this.currentGame.bagContent = {};

        delete this.currentGame.bagPosition;

        // Supprimer le canvas du sac attaché
        document.querySelector(
            "#attached-bag-container .attached-bag"
        )?.remove();

        // Masquer le conteneur du sac
        const container = document.getElementById(
            "attached-bag-container"
        );

        if (container) {
            container.style.display = "none";
        }

        // Masquer le réceptacle sans le supprimer
        const dropZone = document.getElementById("bag-drop-zone");

        if (dropZone) {
            dropZone.style.display = "none";
        }

        // Sauvegarder la partie
        MarlenBrando.saveGameInLS();

        console.log("Sac réinitialisé.");
    },
    manageBagView: async function (step) {
        const bagContainer = document.getElementById("attached-bag-container");
        const allowedBagPaths = ["marlene2", "reunification2"];
        if (
            step.hideBag ||
            !this.currentGame.hasBag ||
            !allowedBagPaths.includes(this.currentGame.path)
        ) {
            bagContainer.style.display = "none";
        } else {
            bagContainer.style.display = "";

            if (!bagContainer.querySelector(".attached-bag")) {
                await this.attachBag();
            }
        }
        this.showReceptacles(step.receptacles ?? []);
    },
    removeBackground: function (img, id = null) {
        const canvas = document.createElement("canvas");

        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        const ctx = canvas.getContext("2d", {
            willReadFrequently: true
        });

        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(
            0, 0, canvas.width, canvas.height
        );

        if (id !== null && (id == 'paille')) {
            const data = imageData.data;

            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];

                const max = Math.max(r, g, b);
                const min = Math.min(r, g, b);

                if (max - min < 40 && min > 100) {
                    data[i + 3] = 0;
                }
            }
        }

        ctx.putImageData(imageData, 0, 0);

        return canvas;
    },
    createSpriteCanvas: async function (src) {
        const digit = MarlenBrando.Sudoku?.createDigitCanvas(src);

        if (digit) return digit;

        this.spriteCache ??= {};

        if (!this.spriteCache[src]) {
            const img = new Image();

            img.src = src;
            await img.decode();

            this.spriteCache[src] = this.removeBackground(img, /paille/.test(src) ? 'paille' : null);
        }

        const source = this.spriteCache[src];

        const canvas = document.createElement("canvas");

        canvas.width = source.width;
        canvas.height = source.height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(source, 0, 0);

        return canvas;
    },
    enableDrag: function (element, initialEvent = null) {

        let offsetX = 0;
        let offsetY = 0;
        let activePointer = null;
        let initialStyle = "";
        let startedInBag = false;
        let hasMoved = false;
        let isExtraction = false;

        const dropZone = document.getElementById("bag-drop-zone");

        const canDropInBag = () => {
            const id = this.currentGame.bagContent?.id;

            return !id || id === element.id;
        };

        // Détection de collision avec le sac
        const getCollision = (zone) => {

            if (!zone) return false;

            const rect = element.getBoundingClientRect();

            return (
                rect.left < zone.x + zone.width &&
                rect.right > zone.x &&
                rect.top < zone.y + zone.height &&
                rect.bottom > zone.y
            );
        };

        // Début du déplacement
        const startDrag = (e, extracted = false) => {

            if (activePointer !== null) return;
            if (this.activeDraggedObject) return;

            e.preventDefault();

            this.activeDraggedObject = element;
            activePointer = e.pointerId;

            isExtraction = extracted;
            hasMoved = extracted;

            initialStyle = element.style.cssText;

            startedInBag = this.currentGame.bagContent?.id === element.id;

            const data = this.currentGame.draggableObjects?.[element.id];

            if (startedInBag && data?.type === "millenium-droit") {

                // Mémoriser la position relative du pointeur
                const oldRect = element.getBoundingClientRect();

                const anchorX = oldRect.width
                    ? (e.clientX - oldRect.left) / oldRect.width
                    : 0.5;

                const anchorY = oldRect.height
                    ? (e.clientY - oldRect.top) / oldRect.height
                    : 0.5;

                // Restaurer la taille normale
                element.style.width =
                    `${data.width ?? this.DEFAULT_OBJ_SIZE}%`;

                element.style.removeProperty("height");
                element.style.removeProperty("object-fit");

                element.classList.remove("in-bag");

                // Repositionner l'objet pour éviter un saut visuel
                const newRect = element.getBoundingClientRect();
                const parentRect = element.parentElement.getBoundingClientRect();

                element.style.left =
                    `${(e.clientX - anchorX * newRect.width - parentRect.left)
                    / parentRect.width * 100}%`;

                element.style.top =
                    `${(e.clientY - anchorY * newRect.height - parentRect.top)
                    / parentRect.height * 100}%`;
            }

            const container = element.parentElement;
            const rect = container.getBoundingClientRect();

            offsetX = e.clientX - rect.left
                - element.offsetLeft * rect.width / container.clientWidth;

            offsetY = e.clientY - rect.top
                - element.offsetTop * rect.height / container.clientHeight;

            element.setPointerCapture(e.pointerId);
            element.classList.add("dragging");
        };

        element.addEventListener("pointerdown", (e) => {
            startDrag(e);
        });

        // Déplacement
        const moveDrag = (e) => {

            if (e.pointerId !== activePointer) return;

            hasMoved = true;

            const rect = element.parentElement.getBoundingClientRect();

            const x = (e.clientX - rect.left - offsetX) / rect.width;
            const y = (e.clientY - rect.top - offsetY) / rect.height;

            element.style.left = `${x * 100}%`;
            element.style.top = `${y * 100}%`;

            // Actualiser les réceptacles visuels
            this.updateReceptacleHover(element, e);

            dropZone.style.display = "none";

            // Gestion du sac
            if (!this.currentGame.hasBag) return;

            const zone = this.getBagDropZone();

            if (!zone) return;

            Object.assign(dropZone.style, zone.style);

            dropZone.style.display =
                getCollision(zone) && canDropInBag()
                    ? "block"
                    : "none";
        };

        element.addEventListener("pointermove", moveDrag);

        // Fin du déplacement
        const stopDrag = async (e) => {

            if (e.pointerId !== activePointer) return;

            activePointer = null;
            this.activeDraggedObject = null;

            element.classList.remove("dragging");

            // Masquer le surlignage des réceptacles
            this.updateReceptacleHover();

            dropZone.style.display = "none";

            const data = this.currentGame.draggableObjects?.[element.id];

            if (!data || data.consumed) return;

            // Annulation ou simple clic
            if (e.type !== "pointerup" || !hasMoved) {

                if (isExtraction) {

                    delete this.currentGame.draggableObjects[element.id];
                    element.remove();

                    MarlenBrando.saveGameInLS();

                } else {

                    element.style.cssText = initialStyle;
                }

                return;
            }

            // Dépôt dans une grille de Sudoku
            if (
                await MarlenBrando.Sudoku?.handleDrop(
                    element,
                    e,
                    initialStyle
                )
            ) {
                return;
            }

            // 1. Dépôt dans le sac
            const zone = this.currentGame.hasBag
                ? this.getBagDropZone()
                : null;

            if (getCollision(zone) && canDropInBag()) {

                if (await this.snapToBag(element)) {

                    this.currentGame.bagContent = {
                        id: element.id
                    };

                    data.inBag = true;

                    MarlenBrando.saveGameInLS();

                    // Changement d'étape après un dépôt dans le sac
                    const step = MarlenBrando.GamePaths[this.currentGame.path]
                        ?.find(step => step.id === this.currentGame.stepId);

                    const config = step?.onBagDrop;

                    if (config?.types?.includes(data.type)) {

                        if (config.setFlag) {
                            this.currentGame[config.setFlag] = true;
                            MarlenBrando.saveGameInLS();
                        }

                        if (config.toStep) {
                            this.currentGame.lastBagDropStep = this.currentGame.stepId;
                            MarlenBrando.saveGameInLS();

                            await MarlenBrando.applyStep(config.toStep);
                        }
                    }

                    return;
                }
            }

            // 2. Validation d'un échange
            const receptacle = this.getReceptacleCollision(element, e);

            if (receptacle) {

                if (this.currentGame.bagContent?.id === element.id) {
                    this.currentGame.bagContent = {};
                }

                data.consumed = true;
                data.inBag = false;

                element.remove();

                if (receptacle.exchange) {

                    this.createDraggableObject(
                        receptacle.exchange,
                        receptacle.toStep,
                        receptacle.exchangeTop ?? 60,
                        receptacle.exchangeLeft ?? 40,
                        receptacle.exchangeWidth ?? this.DEFAULT_OBJ_SIZE,
                        receptacle.exchangeRotation ?? 0
                    );
                }

                if (receptacle.setFlag) {
                    this.currentGame[receptacle.setFlag] = true;
                }

                MarlenBrando.saveGameInLS();

                await MarlenBrando.applyStep(receptacle.toStep);

                return;
            }

            // 3. Dépôt dans la scène
            const visualReceptacle =
                this.getVisualReceptacleCollision(element, e);

            // Récupérer la configuration de l'étape actuelle
            const currentStep = MarlenBrando.GamePaths[
                this.currentGame.path
            ]?.find(step => step.id === this.currentGame.stepId);

            const onLeaveReceptacle =
                currentStep?.draggableObjects?.onLeaveReceptacle;

            // Vérifier que l'objet occupait déjà un réceptacle
            const wasInReceptacle =
                !data.inBag &&
                [...(this.receptacleZones ?? [])].some(([config]) =>
                    !config.request &&
                    config.id === data.receptacleId &&
                    config.id != null
                );

            // Le personnage est relâché hors des réceptacles
            if (
                onLeaveReceptacle &&
                wasInReceptacle &&
                !visualReceptacle
            ) {
                await MarlenBrando.applyStep(onLeaveReceptacle);
                return;
            }

            // Vérifier si une permutation est possible
            const swap = visualReceptacle
                ? this.getReceptacleSwap(element, visualReceptacle)
                : null;

            // Refuser uniquement si le réceptacle est occupé
            // et qu'aucune permutation n'est possible
            if (
                visualReceptacle &&
                this.isReceptacleOccupied(visualReceptacle, element) &&
                !swap
            ) {
                element.style.cssText = initialStyle;
                return;
            }

            const container = document.getElementById(
                "draggable-container"
            );

            if (element.parentElement !== container) {
                this.moveToContainer(element, container);
            }

            // Restaurer l'image originale de l'objet
            if (startedInBag) {
                await this.updateObjectImage(element, false);
            }

            // Restaurer la taille originale de l'objet
            element.style.width =
                `${data.width ?? this.DEFAULT_OBJ_SIZE}%`;

            element.style.removeProperty("height");
            element.style.removeProperty("object-fit");

            element.classList.remove("in-bag");

            if (this.NO_ROTATION_TYPES.includes(data.type)) {
                data.rotation = 0;
            } else if (startedInBag) {
                data.rotation = this.randomObjectRotation();
            }

            element.style.transform =
                `rotate(${data.rotation ?? 0}deg)`;

            if (this.currentGame.bagContent?.id === element.id) {
                this.currentGame.bagContent = {};
            }

            // Positionner l'objet sur le réceptacle visuel
            // Positionner l'objet sur le réceptacle visuel
            if (visualReceptacle) {

                // Permuter les deux personnages si nécessaire
                if (swap) {

                    this.snapToReceptacle(
                        swap.occupantElement,
                        swap.sourceZone
                    );

                    swap.occupantData.receptacleId =
                        data.receptacleId;

                    // Sauvegarder la nouvelle position
                    // du personnage déplacé automatiquement
                    swap.occupantData.left =
                        parseFloat(swap.occupantElement.style.left);

                    swap.occupantData.top =
                        parseFloat(swap.occupantElement.style.top);
                }

                // Positionner le personnage actuellement draggé
                this.snapToReceptacle(element, visualReceptacle);

                const visualConfig =
                    [...this.receptacleZones.entries()]
                        .find(([config, el]) =>
                            el === visualReceptacle
                        )?.[0];

                data.receptacleId = visualConfig?.id;

            } else {

                // Libérer le réceptacle précédent
                delete data.receptacleId;
            }

            // Sauvegarder la nouvelle position
            data.inBag = false;
            data.stepId = this.currentGame.stepId;
            data.top = parseFloat(element.style.top);
            data.left = parseFloat(element.style.left);

            // Actualiser les occupants de la pirogue
            if (currentStep?.piroguePositions?.[data.type]) {

                data.piroguePassenger =
                    ['gauche', 'droite'].includes(data.receptacleId);

                this.savePirogue(this.currentGame.stepId);
            }

            MarlenBrando.saveGameInLS();

            // Vérifier la réussite de la traversée
            if (this.checkRiverSuccess()) {
                await MarlenBrando.applyStep('zz2-155');
                return;
            }

            // Vérifier si tous les réceptacles sont complétés
            if (this.checkReceptaclesComplete(currentStep)) {
                const config = currentStep.onReceptaclesComplete;
                if (config.setFlag) {
                    this.currentGame[config.setFlag] = true;
                    MarlenBrando.saveGameInLS();
                }
                await MarlenBrando.applyStep(config.toStep);
                return;
            }

            await MarlenBrando.Coverage.checkCoverage();
        };

        element.addEventListener("pointerup", stopDrag);
        element.addEventListener("pointercancel", stopDrag);
        element.addEventListener("lostpointercapture", stopDrag);

        // Démarrer immédiatement le déplacement en cas d'extraction
        if (initialEvent) {

            startDrag(initialEvent, true);
            moveDrag(initialEvent);
        }
    },
    enableObjectExtraction: function (zone, config) {
        let activePointer = null;
        let startX = 0;
        let startY = 0;

        let template = null;

        const type = config.id;
        const width = config.width ?? this.DEFAULT_OBJ_SIZE;

        if (!ObjectMedias[type]) {
            console.error("Type d'objet inconnu :", type);
            return;
        }

        // Désactiver les gestes natifs du navigateur
        zone.style.touchAction = "none";
        zone.style.cursor = "grab";

        // Précharger l'image de l'objet
        this.createSpriteCanvas(
            `media/objets/${ObjectMedias[type]}`
        ).then(canvas => {
            template = canvas;
        }).catch(error => {
            console.error("Erreur de chargement :", type, error);
        });

        // Saisie du stock
        zone.addEventListener("pointerdown", (e) => {
            if (activePointer !== null) return;
            if (this.activeDraggedObject) return;
            if (e.button !== 0) return;
            if (!template) return;

            e.preventDefault();

            activePointer = e.pointerId;

            startX = e.clientX;
            startY = e.clientY;

            zone.setPointerCapture(e.pointerId);
            zone.style.cursor = "grabbing";
        });

        // Extraction de l'objet
        zone.addEventListener("pointermove", (e) => {
            if (e.pointerId !== activePointer) return;
            if (this.activeDraggedObject) return;
            if (!template) return;

            const distance = Math.hypot(
                e.clientX - startX,
                e.clientY - startY
            );

            // Ne rien créer lors d'un simple clic
            if (distance < 5) return;

            const container = document.getElementById(
                "draggable-container"
            );

            if (!container) return;

            const rect = container.getBoundingClientRect();

            if (!rect.width || !rect.height) return;

            // Centrer le nouvel objet sous le pointeur
            const size = rect.width * width / 100;

            const left =
                (e.clientX - rect.left - size / 2)
                / rect.width * 100;

            const top =
                (e.clientY - rect.top - size / 2)
                / rect.height * 100;

            const id = this.createDraggableObject(
                type,
                this.currentGame.stepId,
                top,
                left,
                width,
                0
            );

            if (!id) return;

            // Créer un canvas à partir de l'image préchargée
            const canvas = document.createElement("canvas");

            canvas.width = template.width;
            canvas.height = template.height;

            canvas.getContext("2d").drawImage(template, 0, 0);

            canvas.id = id;
            canvas.draggable = false;

            canvas.classList.add("draggable");

            canvas.style.left = `${left}%`;
            canvas.style.top = `${top}%`;
            canvas.style.width = `${width}%`;
            canvas.style.transform = "rotate(0deg)";

            container.appendChild(canvas);

            // Terminer la saisie du stock
            activePointer = null;
            zone.style.cursor = "grab";

            // Transférer directement le déplacement au nouvel objet
            this.enableDrag(canvas, e);
        });

        // Relâchement sans extraction ou annulation
        const stopExtraction = (e) => {
            if (e.pointerId !== activePointer) return;

            activePointer = null;
            zone.style.cursor = "grab";
        };

        zone.addEventListener("pointerup", stopExtraction);
        zone.addEventListener("pointercancel", stopExtraction);
        zone.addEventListener("lostpointercapture", stopExtraction);

        // Cette zone ne doit pas déclencher de navigation
        zone.onclick = (e) => {
            e.preventDefault();
        };
    },
    showExtractionStock: async function (zone, spriteId, config) {

        const stock = config.stock;
        const type = config.id;

        if (!stock || !spriteId || !ObjectMedias[type]) {
            return null;
        }

        const canvas = await this.createSpriteCanvas(
            `media/objets/${ObjectMedias[type]}`
        );

        // Vérifier que le joueur n'a pas changé d'étape
        if (!zone.isConnected) return null;

        canvas.id = spriteId;

        canvas.classList.add(
            "custom-sprite",
            "extraction-stock"
        );

        canvas.style.left = `${stock.left}%`;
        canvas.style.top = `${stock.top}%`;
        canvas.style.width = `${stock.width ?? 20}%`;
        canvas.style.height = "auto";

        // Placer le stock derrière les objets déplacables
        canvas.style.zIndex = "9";

        document.querySelector(".img-wrapper")
            .appendChild(canvas);

        return canvas;
    },
    moveToContainer: function (element, container) {
        const elementRect = element.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();

        const left = (elementRect.left - containerRect.left)
            / containerRect.width * 100;

        const top = (elementRect.top - containerRect.top)
            / containerRect.height * 100;

        container.appendChild(element);

        element.style.left = `${left}%`;
        element.style.top = `${top}%`;
    },
    showReceptacles: function (receptacles = []) {

        this.removeReceptacles();

        this.receptacles = receptacles;
        this.receptacleZones = new Map();

        const container = document.querySelector(".img-wrapper");

        for (const receptacle of receptacles) {

            if (!receptacle.pos) continue;

            const pos = receptacle.pos;
            const zone = document.createElement("div");

            zone.classList.add("receptacle-zone");

            if (this.adminMode) {
                zone.classList.add("admin-visible");
            }

            Object.assign(zone.style, {
                left: `${pos.left}%`,
                top: `${pos.top}%`,
                width: `${pos.width}%`,
                height: `${pos.height}%`
            });

            container.appendChild(zone);

            this.receptacleZones.set(receptacle, zone);
        }
    },
    getReceptacleCollision: function (element, e) {

        const rect = MarlenBrando.imageEl.getBoundingClientRect();

        const insideImage = (
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom
        );

        if (!insideImage) return null;

        const objectId = element.id;
        const data = this.currentGame.draggableObjects[objectId];

        if (!data || data.consumed) return null;

        const objectType = data.type ?? objectId.replace(/-\d+$/, "");

        return (this.receptacles ?? []).find(receptacle => {

            // Vérifier le type d'objet attendu
            if (
                receptacle.request !== objectId &&
                receptacle.request !== objectType
            ) {
                return false;
            }

            // Sans position, conserver le comportement historique
            if (!receptacle.pos) return true;

            // Récupérer la zone du réceptacle
            const zone = this.receptacleZones.get(receptacle);

            if (!zone) return false;

            const bounds = zone.getBoundingClientRect();

            // Vérifier que le relâchement est dans le réceptacle
            const pointerInside = (
                e.clientX >= bounds.left &&
                e.clientX <= bounds.right &&
                e.clientY >= bounds.top &&
                e.clientY <= bounds.bottom
            );

            const objectOverlapping =
                this.isReceptacleOverlapping(element, zone);

            return pointerInside || objectOverlapping;

        }) ?? null;
    },
    isReceptacleOverlapping: function (element, zone) {

        const a = element.getBoundingClientRect();
        const b = zone.getBoundingClientRect();

        return (
            a.left < b.right &&
            a.right > b.left &&
            a.top < b.bottom &&
            a.bottom > b.top
        );
    },
    updateReceptacleHover: function (element = null, e = null) {

        const selectedZone = element && e
            ? this.getVisualReceptacleCollision(element, e)
            : null;

        // Détecter un réceptacle d'échange valide
        const exchangeReceptacle = element && e
            ? this.getReceptacleCollision(element, e)
            : null;

        for (const [config, zone] of this.receptacleZones ?? []) {

            // Gestion des réceptacles d'échange
            if (config.request) {

                zone.classList.toggle(
                    "is-over",
                    config === exchangeReceptacle
                );

                zone.classList.remove("is-occupied");

                continue;
            }

            // Gestion classique des réceptacles
            const isSelected = zone === selectedZone;

            const isOccupied =
                this.isReceptacleOccupied(zone, element);

            const canSwap = isSelected && element
                ? !!this.getReceptacleSwap(element, zone)
                : false;

            const canDrop = !isOccupied || canSwap;

            zone.classList.toggle(
                "is-over",
                isSelected && canDrop
            );

            zone.classList.toggle(
                "is-occupied",
                this.adminMode && isSelected && !canDrop
            );
        }
    },
    removeReceptacles: function () {

        for (const zone of this.receptacleZones?.values() ?? []) {
            zone.remove();
        }

        this.receptacleZones = new Map();
        this.receptacles = [];
    },
    removeStepObjects: function (stepId) {

        const objects = this.currentGame.draggableObjects;
        const bagId = this.currentGame.bagContent?.id;

        for (const [id, data] of Object.entries(objects)) {

            if (data.stepId !== stepId) continue;

            // Protéger les objets transportés
            if (data.inBag || id === bagId) continue;

            // Protéger les objets uniques
            if (this.isUniqueObject(data.type)) continue;

            document.getElementById(id)?.remove();

            delete objects[id];
        }
    },

    transferStepObjects: function (fromStep, toStep) {

        const objects = this.currentGame.draggableObjects;

        for (const data of Object.values(objects)) {

            if (data.stepId === fromStep) {
                data.stepId = toStep;
            }
        }
    },
    giveBagObject: async function (config) {

        // Empêcher de récupérer plusieurs fois la récompense
        if (config.setFlag && this.currentGame[config.setFlag]) {
            return true;
        }

        if (!this.currentGame.hasBag) return false;

        const objects = this.currentGame.draggableObjects;
        const previousId = this.currentGame.bagContent?.id;

        // Ne rien faire si le bon objet est déjà dans le sac
        if (
            config.reuseExisting &&
            objects[previousId]?.type === config.type &&
            !objects[previousId].consumed
        ) {
            return true;
        }

        // Réutiliser un objet existant si possible
        const existingId = config.reuseExisting
            ? Object.entries(objects).find(([id, data]) =>
                data.type === config.type &&
                !data.consumed &&
                !data.inBag
            )?.[0]
            : null;

        // Créer l'objet si nécessaire
        const id = existingId || this.createDraggableObject(
            config.type,
            this.currentGame.stepId,
            60,
            40,
            config.width ?? this.DEFAULT_OBJ_SIZE,
            0
        );

        if (!id) return false;

        // Déposer l'ancien contenu du sac
        if (previousId && objects[previousId]) {

            const previous = objects[previousId];

            previous.inBag = false;
            previous.stepId =
                config.dropPrevious?.stepId ?? this.currentGame.stepId;

            previous.left = config.dropPrevious?.left ?? 40;
            previous.top = config.dropPrevious?.top ?? 65;
            previous.rotation = 0;

            delete previous.receptacleId;

            document.getElementById(previousId)?.remove();
        }

        // Placer le nouvel objet dans le sac
        objects[id].inBag = true;

        delete objects[id].receptacleId;

        if (config.width != null) {
            objects[id].width = config.width;
        }

        this.currentGame.bagContent = { id };

        // Mémoriser la récupération de l'objet
        if (config.setFlag) {
            this.currentGame[config.setFlag] = true;
        }

        await this.attachBag();

        MarlenBrando.saveGameInLS();

        return true;
    },
    restoreKristen: function () {

        const objects = this.currentGame.draggableObjects ?? {};

        for (const [id, data] of Object.entries(objects)) {

            if (data.type !== "kristen") continue;

            // Retirer Kristina du sac si elle s'y trouve
            if (this.currentGame.bagContent?.id === id) {
                this.currentGame.bagContent = {};
            }

            // Restaurer sa position initiale
            Object.assign(data, {
                stepId: "reu2-252",
                left: 63,
                top: 50,
                width: 20,
                rotation: 0,
                inBag: false,
                consumed: false
            });

            delete data.receptacleId;
            delete data.pendingPlacement;

            document.getElementById(id)?.remove();
        }

        MarlenBrando.saveGameInLS();
    },
    animateSpriteMove: async function (config) {

        const stepId = this.currentGame.stepId;

        const sprite = await this.showSprite(
            config.id,
            config.from[0],
            config.from[1],
            config.width
        );

        sprite.style.pointerEvents = "none";

        const duration = config.duration ?? 3000;
        const pause = config.via ? (config.viaPause ?? 0) : 0;
        const totalDuration = duration + pause;

        const keyframes = [{
            left: `${config.from[0]}%`,
            top: `${config.from[1]}%`,
            width: `${config.width}%`,
            offset: 0
        }];

        if (config.via) {

            const viaTime = duration * (config.viaOffset ?? 0.5);

            const viaFrame = {
                left: `${config.via[0]}%`,
                top: `${config.via[1]}%`,
                width: `${config.width}%`
            };

            keyframes.push({
                ...viaFrame,
                offset: viaTime / totalDuration
            });

            if (pause > 0) {
                keyframes.push({
                    ...viaFrame,
                    offset: (viaTime + pause) / totalDuration
                });
            }
        }

        keyframes.push({
            left: `${config.to[0]}%`,
            top: `${config.to[1]}%`,
            width: `${config.endWidth ?? config.width}%`,
            offset: 1
        });

        const animation = sprite.animate(keyframes, {
            duration: totalDuration,
            easing: config.easing ?? "linear",
            fill: "forwards"
        });

        try {
            await animation.finished;
        } catch {
            return;
        }

        // Vérifier que le joueur est toujours sur cette étape
        if (
            this.currentGame.stepId !== stepId ||
            !sprite.isConnected
        ) {
            return;
        }

        const toStep = typeof config.toStepCondition === "function"
            ? config.toStepCondition(this.currentGame)
            : config.toStep;

        if (toStep) {
            await MarlenBrando.applyStep(toStep);
        }
    },
    createDraggableObject: function (
        type,
        stepId,
        top = 60,
        left = 40,
        width = this.DEFAULT_OBJ_SIZE,
        rotation = 0
    ) {
        if (!ObjectMedias[type]) {
            console.error("Type d'objet inconnu :", type);
            return null;
        }

        let index = 0;

        while (this.currentGame.draggableObjects[`${type}-${index}`]) {
            index++;
        }

        const id = `${type}-${index}`;

        this.currentGame.draggableObjects[id] = {
            type: type,
            stepId: stepId,
            top: top,
            left: left,
            width: width,
            rotation: rotation,
            inBag: false,
            consumed: false,
            src: `media/objets/${ObjectMedias[type]}`
        };

        return id;
    },
    createDraggableObjects: function () {
        this.initObjectGroup("paille", "m2-24", 10, {
            left: [20, 40],
            top: [60, 80]
        });
    },
    createLeafGroup: function (type, stepId, count, options) {

        for (let i = 0; i < count; i++) {

            this.createDraggableObject(
                type,
                stepId,
                this.getRandomPosition(options.top),
                this.getRandomPosition(options.left),
                options.width ?? this.DEFAULT_OBJ_SIZE,
                this.randomObjectRotation()
            );
        }
    },

    initStepObjects: function (step) {

        const groups = step.draggableObjects?.groups ?? [];

        for (const group of groups) {

            for (let i = 0; i < group.count; i++) {

                const id = this.createDraggableObject(
                    group.type,
                    step.id,
                    this.getRandomPosition(group.top ?? [60, 80]),
                    this.getRandomPosition(group.left ?? [40, 60]),
                    group.width ?? this.DEFAULT_OBJ_SIZE,
                    group.rotation ?? this.randomObjectRotation()
                );

                // Enregistrer les positions de snap personnalisées
                if (id && group.snapPositions) {
                    this.currentGame.draggableObjects[id].snapPositions =
                        group.snapPositions;
                }
            }
        }
    },

    initObjectGroup: function (type, stepId, count, options = {}) {

        const {
            startIndex = 0,
            left = [40, 60],
            top = [60, 80],
            width = this.DEFAULT_OBJ_SIZE,
            rotation = null
        } = options;

        for (let i = 0; i < count; i++) {

            const id = `${type}-${i + startIndex}`;

            this.currentGame.draggableObjects[id] ??= {
                type,
                stepId,
                left: this.getRandomPosition(left),
                top: this.getRandomPosition(top),
                width,
                rotation: rotation ?? this.randomObjectRotation(),
                inBag: false,
                consumed: false,
                src: `media/objets/${ObjectMedias[type]}`
            };
        }
    },
    spawnObjectOnEnter: function (step) {

        const config = step.draggableObjects?.spawnOnEnter;

        if (!config) return;

        const objects = this.currentGame.draggableObjects;
        const bagId = this.currentGame.bagContent?.id;

        if (
            config.preventSpawnIfInBag &&
            bagId &&
            objects[bagId]?.type === config.type &&
            !objects[bagId].consumed
        ) {
            return;
        }

        // Vérifier l'étape de provenance
        if (config.fromStep && config.fromStep !== this.currentGame.stepId) {
            return;
        }

        // Vérifier la condition d'apparition
        if (
            typeof config.condition === "function" &&
            !config.condition(this.currentGame)
        ) {
            return;
        }

        // Gestion des objets uniques
        const isUnique = typeof config.unique === "function"
            ? config.unique(this.currentGame)
            : config.unique;

        if (isUnique) {

            const entry = Object.entries(objects).find(
                ([id, data]) => data.type === config.type
            );

            if (entry) {

                const [id, data] = entry;

                // Restaurer Kristina si elle a été consommée
                if (config.type === "kristen" && data.consumed) {
                    this.restoreKristen();
                    return;
                }

                // Récupérer un objet unique abandonné dans une autre scène
                if (
                    config.recoverOnEnter &&
                    !data.consumed &&
                    !data.inBag &&
                    id !== bagId &&
                    data.stepId !== step.id
                ) {

                    Object.assign(data, {
                        stepId: step.id,
                        left: this.getRandomPosition(config.left ?? 40),
                        top: this.getRandomPosition(config.top ?? 60),
                        width: config.width ?? this.DEFAULT_OBJ_SIZE,
                        rotation: config.rotation ?? 0
                    });

                    delete data.receptacleId;
                }

                // Ne jamais créer de doublon
                return;
            }
        }

        // Repositionner un objet existant dans la scène
        if (config.repositionOnEnter) {

            const entry = Object.entries(objects).find(([id, data]) =>
                data.stepId === step.id &&
                data.type === config.type &&
                !data.consumed &&
                !data.inBag &&
                id !== bagId
            );

            if (entry) {

                const [, data] = entry;

                data.left = this.getRandomPosition(config.left ?? 40);
                data.top = this.getRandomPosition(config.top ?? 60);
                data.rotation = config.rotation ?? 0;
                data.width = config.width ?? this.DEFAULT_OBJ_SIZE;

                delete data.receptacleId;
            }
        }

        // Déterminer le nombre d'objets à générer
        const count = config.count ?? 1;

        const existingCount = Object.entries(objects).filter(([id, data]) =>
            data.stepId === step.id &&
            data.type === config.type &&
            !data.consumed &&
            !data.inBag &&
            id !== bagId
        ).length;

        // Générer uniquement les objets manquants
        for (let i = existingCount; i < count; i++) {

            const pos = config.positions?.[i];

            this.createDraggableObject(
                config.type,
                step.id,
                this.getRandomPosition(pos?.top ?? config.top ?? 60),
                this.getRandomPosition(pos?.left ?? config.left ?? 40),
                config.width ?? this.DEFAULT_OBJ_SIZE,
                config.rotation ?? 0
            );
        }
    },

    prepareStepObjects: function (nextStep) {

        const typeToConsume = nextStep.draggableObjects?.consumeBagObject;

        const bagId = this.currentGame.bagContent?.id;
        const bagObject = this.currentGame.draggableObjects?.[bagId];

        if (typeToConsume && bagObject?.type === typeToConsume) {

            bagObject.consumed = true;
            bagObject.inBag = false;

            delete bagObject.receptacleId;

            this.currentGame.bagContent = {};

            document.getElementById(bagId)?.remove();

            // Kristina retourne à son emplacement après utilisation
            if (typeToConsume === "kristen") {
                this.restoreKristen();
            }
        }

        const consumeFrom =
            nextStep.draggableObjects?.consumeReceptaclesFrom;

        if (consumeFrom) {
            this.consumeCompletedReceptacles(consumeFrom);
        }

        const previousStepId = this.currentGame.stepId;

        // Départ de la pirogue
        // Mémoriser les occupants avant le départ
        // Gestion spécifique de l'énigme de la rivière
        if (this.prepareRiverStep(nextStep, previousStepId)) {
            return;
        }

        const previousStep = Object.values(MarlenBrando.GamePaths)
            .flat()
            .find(step => step.id === previousStepId);

        const previousConfig = previousStep?.draggableObjects ?? {};
        const nextConfig = nextStep.draggableObjects ?? {};

        // Vérifier si les objets doivent être conservés au retour
        const preserveOnReturn =
            nextConfig.preserveOnRoundTripTo?.includes(
                previousStepId
            ) ?? false;

        // Vérifier si les objets doivent être conservés au départ
        const preserveOnExit =
            previousConfig.preserveOnRoundTripTo?.includes(
                nextStep.id
            ) ?? false;

        const resetOnEnter =
            nextConfig.resetOnEnter && !preserveOnReturn;

        // 1. Nettoyer l'étape de destination si nécessaire
        if (resetOnEnter) {
            this.removeStepObjects(nextStep.id);
        }

        // 2. Gérer les objets de l'étape quittée
        if (previousStepId !== nextStep.id) {

            if (previousConfig.transferTo === nextStep.id) {

                this.removeStepObjects(nextStep.id);

                this.transferStepObjects(
                    previousStepId,
                    nextStep.id
                );

            } else if (
                previousConfig.clearOnExit &&
                !preserveOnExit
            ) {

                this.removeStepObjects(previousStepId);
            }
        }

        // 3. Vérifier si l'étape possède déjà des objets
        const hasObjects = Object.values(
            this.currentGame.draggableObjects
        ).some(data => data.stepId === nextStep.id);

        // 4. Générer les objets si nécessaire
        if (resetOnEnter || !hasObjects) {
            this.initStepObjects(nextStep);
        }

        if (nextStep.id === 'm2-204') {

            const objects = this.currentGame.draggableObjects;
            const bagId = this.currentGame.bagContent?.id;

            const lostEgg = Object.entries(objects).find(([id, data]) =>
                data.type === 'oeuf-rigolo' &&
                !data.consumed &&
                !data.inBag &&
                id !== bagId &&
                ['m2-205', 'm2-206', 'm2-207', 'm2-208']
                    .includes(data.stepId)
            );

            if (lostEgg) {

                // Supprimer l'œuf perdu
                delete objects[lostEgg[0]];

                // Supprimer les œufs de la scène, sauf ceux dans le sac
                for (const [id, data] of Object.entries(objects)) {
                    if (
                        data.stepId === 'm2-204' &&
                        !data.inBag &&
                        id !== bagId
                    ) {
                        document.getElementById(id)?.remove();
                        delete objects[id];
                    }
                }

                // Régénérer les groupes d'œufs
                this.initStepObjects(nextStep);
            }
        }

        this.spawnObjectOnEnter(nextStep);
    },
    savePirogue: function (stepId) {

        const pirogue = {
            gauche: null,
            droite: null
        };

        for (const data of Object.values(
            this.currentGame.draggableObjects
        )) {

            if (data.stepId !== stepId) continue;
            if (data.consumed || data.inBag) continue;

            if (['gauche', 'droite'].includes(data.receptacleId)) {

                pirogue[data.receptacleId] = data.type;
            }
        }

        this.currentGame.pirogue = pirogue;
    },
    restorePirogue: function (step) {

        const pirogue = this.currentGame.pirogue;

        if (!pirogue || !step.piroguePositions) return;

        const objects = this.currentGame.draggableObjects;

        // Récupérer la configuration initiale des personnages
        const initialStep = Object.values(MarlenBrando.GamePaths)
            .flat()
            .find(step => step.id === 'zz2-148');

        const groups = initialStep?.draggableObjects?.groups ?? [];

        // Supprimer les anciennes instances des passagers
        // et actualiser les personnages présents sur la berge
        for (const [id, data] of Object.entries(objects)) {

            if (data.stepId !== step.id) continue;
            if (data.inBag) continue;
            if (this.currentGame.bagContent?.id === id) continue;

            if (data.piroguePassenger) {

                document.getElementById(id)?.remove();
                delete objects[id];

            } else if (step.piroguePositions[data.type]) {

                const group = groups.find(
                    group => group.type === data.type
                );

                data.snapPositions =
                    step.piroguePositions[data.type];

                data.width = group?.width ?? data.width;
            }
        }

        // Recréer les occupants de la pirogue
        for (const [place, passenger] of Object.entries(pirogue)) {

            if (!passenger) continue;

            const type = typeof passenger === "string"
                ? passenger
                : passenger.type;

            const positions = step.piroguePositions[type];
            const position = positions?.[place];

            if (!position) continue;

            // Récupérer la taille initiale du personnage
            const group = groups.find(
                group => group.type === type
            );

            const id = this.createDraggableObject(
                type,
                step.id,
                position.top,
                position.left,
                group?.width ?? this.DEFAULT_OBJ_SIZE,
                group?.rotation ?? 0
            );

            if (!id) continue;

            const data = objects[id];

            data.receptacleId = place;
            data.snapPositions = positions;
            data.piroguePassenger = true;
        }
    },
    prepareRiverStep: function (nextStep, previousStepId) {

        const riverSteps = [
            'zz2-148',
            'zz2-149',
            'zz2-150',
            'zz2-151'
        ];

        const isRiverStep = riverSteps.includes(nextStep.id);

        // Initialisation uniquement depuis l'étape 147
        if (
            previousStepId === 'zz2-147' &&
            nextStep.id === 'zz2-148'
        ) {

            // Nettoyer les données d'une éventuelle partie précédente
            for (const stepId of riverSteps) {
                this.removeStepObjects(stepId);
            }

            this.currentGame.pirogue = {
                gauche: null,
                droite: null
            };

            delete this.currentGame.pirogueReturnStep;

            // Créer les trois personnages sur la première berge
            this.initStepObjects(nextStep);

            return true;
        }

        // Déplacement entre les étapes de la rivière
        if (
            riverSteps.includes(previousStepId) &&
            previousStepId !== nextStep.id
        ) {

            // Tentative de départ sans le passeur
            if (nextStep.id === 'zz2-156') {

                this.savePirogue(previousStepId);

                this.currentGame.pirogueReturnStep =
                    previousStepId;

                return true;
            }

            if (isRiverStep) {

                // Mémoriser les occupants avant le changement d'étape
                this.savePirogue(previousStepId);

                // Supprimer uniquement les personnages embarqués
                for (const [id, data] of Object.entries(
                    this.currentGame.draggableObjects
                )) {

                    if (data.stepId !== previousStepId) continue;
                    if (data.inBag) continue;
                    if (this.currentGame.bagContent?.id === id) continue;

                    if (
                        ['gauche', 'droite'].includes(data.receptacleId)
                    ) {

                        document.getElementById(id)?.remove();

                        delete this.currentGame.draggableObjects[id];
                    }
                }
            }
        }

        // Restaurer la pirogue dans le nouveau décor
        if (isRiverStep) {

            this.restorePirogue(nextStep);

            return true;
        }

        return false;
    },
    saveRiverState: function () {

        const riverSteps = [
            'zz2-148',
            'zz2-149',
            'zz2-150',
            'zz2-151'
        ];

        const objects = Object.fromEntries(
            Object.entries(this.currentGame.draggableObjects)
                .filter(([id, data]) =>
                    riverSteps.includes(data.stepId) &&
                    !data.inBag &&
                    this.currentGame.bagContent?.id !== id
                )
        );

        return JSON.parse(JSON.stringify({
            pirogue: this.currentGame.pirogue ?? {
                gauche: null,
                droite: null
            },
            pirogueReturnStep:
                this.currentGame.pirogueReturnStep ?? null,
            objects: objects
        }));
    },
    isUniqueObject: function (type) {
        return Object.values(MarlenBrando.GamePaths)
            .flat()
            .some(step => {
                const config = step?.draggableObjects?.spawnOnEnter;

                if (!config || config.type !== type) {
                    return false;
                }

                return typeof config.unique === "function"
                    ? config.unique(this.currentGame)
                    : config.unique === true;
            });
    },
    restoreRiverState: function (state) {

        const riverSteps = [
            'zz2-148',
            'zz2-149',
            'zz2-150',
            'zz2-151'
        ];

        const objects = this.currentGame.draggableObjects;

        // Supprimer l'état actuel de l'énigme
        for (const [id, data] of Object.entries(objects)) {

            if (!riverSteps.includes(data.stepId)) continue;
            if (data.inBag) continue;
            if (this.currentGame.bagContent?.id === id) continue;

            document.getElementById(id)?.remove();
            delete objects[id];
        }

        // Restaurer une copie de l'état précédent
        const savedState = JSON.parse(JSON.stringify(state));

        this.currentGame.pirogue = savedState.pirogue;

        this.currentGame.pirogueReturnStep =
            savedState.pirogueReturnStep;

        Object.assign(objects, savedState.objects);
    },
    manageAdminRiverHistory: function (step, isBack, isArrivingToGame) {

        // Fonction réservée au mode admin
        if (!this.adminMode) return false;

        const riverSteps = [
            'zz2-148',
            'zz2-149',
            'zz2-150',
            'zz2-151',
            'zz2-156'
        ];

        const previousStepId = this.currentGame.stepId;

        const history = this.currentGame.history ?? [];
        const historyEntry = history[history.length - 1];

        // Mémoriser l'état avant de quitter l'étape
        if (
            !isBack &&
            !isArrivingToGame &&
            previousStepId !== step.id &&
            riverSteps.includes(previousStepId) &&
            historyEntry?.stepId === previousStepId
        ) {
            historyEntry.riverState = this.saveRiverState();
        }

        // Restaurer l'état précédent lors d'un retour admin
        if (
            isBack &&
            riverSteps.includes(step.id) &&
            historyEntry?.stepId === step.id &&
            historyEntry?.riverState
        ) {
            this.restoreRiverState(historyEntry.riverState);

            return true;
        }

        return false;
    },
    checkRiverSuccess: function () {

        // La réussite est uniquement possible sur la deuxième berge
        if (this.currentGame.stepId !== 'zz2-150') {
            return false;
        }

        const objects = Object.values(
            this.currentGame.draggableObjects
        ).filter(data =>
            data.stepId === 'zz2-150' &&
            !data.consumed &&
            !data.inBag
        );

        const isOnBerge = type => objects.some(data =>
            data.type === type &&
            !['gauche', 'droite'].includes(data.receptacleId)
        );

        return [
            'zblugzor',
            'tigre',
            'flamingo',
            'tarte'
        ].every(isOnBerge);
    },
    getVisualReceptacleCollision: function (element, e) {

        const rect = element.getBoundingClientRect();

        const collisions = [];
        const tolerance = 0.05;

        for (const [receptacle, zone] of this.receptacleZones ?? []) {

            // Ignorer les réceptacles d'échange
            if (receptacle.request) continue;

            const zoneRect = zone.getBoundingClientRect();

            const overlapWidth = Math.max(
                0,
                Math.min(rect.right, zoneRect.right) -
                Math.max(rect.left, zoneRect.left)
            );

            const overlapHeight = Math.max(
                0,
                Math.min(rect.bottom, zoneRect.bottom) -
                Math.max(rect.top, zoneRect.top)
            );

            const overlap = overlapWidth * overlapHeight;

            if (overlap === 0) continue;

            const distance = Math.hypot(
                e.clientX - (zoneRect.left + zoneRect.width / 2),
                e.clientY - (zoneRect.top + zoneRect.height / 2)
            );

            collisions.push({
                zone,
                overlap,
                distance
            });
        }

        if (!collisions.length) return null;

        const maxOverlap = Math.max(
            ...collisions.map(collision => collision.overlap)
        );

        // Parmi les collisions similaires, privilégier le curseur
        const candidates = collisions.filter(collision =>
            collision.overlap >= maxOverlap * (1 - tolerance)
        );

        candidates.sort((a, b) => a.distance - b.distance);

        return candidates[0].zone;
    },
    consumeCompletedReceptacles: function (stepId) {

        const step = MarlenBrando.GamePaths[this.currentGame.path]
            ?.find(step => step.id === stepId);

        if (!step?.onReceptaclesComplete) return;

        // Vérifier que l'énigme est bien complétée
        if (!this.checkReceptaclesComplete(step)) return;

        const receptacles = step.onReceptaclesComplete.receptacles;

        for (const [id, data] of Object.entries(
            this.currentGame.draggableObjects
        )) {

            if (data.stepId !== stepId) continue;
            if (data.consumed || data.inBag) continue;
            if (this.currentGame.bagContent?.id === id) continue;
            if (!receptacles.includes(data.receptacleId)) continue;

            data.consumed = true;

            delete data.receptacleId;

            document.getElementById(id)?.remove();
        }
    },
    removeAllObjectsExceptBag: async function () {
        const bagObjectId = this.currentGame.bagContent?.id;
        const objects = this.currentGame.draggableObjects;

        const bagObject = objects[bagObjectId];

        // Vérifier que le contenu du sac est valide
        const validBagContent = bagObject && !bagObject.consumed;

        if (!validBagContent) {
            this.currentGame.bagContent = {};
        }

        for (const [id, data] of Object.entries(objects)) {

            // Protéger l'objet contenu dans le sac
            if (validBagContent && id === bagObjectId) {
                data.inBag = true;
                continue;
            }

            const type = data.type ?? id.replace(/-\d+$/, "");

            // Supprimer l'objet du DOM
            document.getElementById(id)?.remove();

            delete objects[id];
        }

        // Masquer le réceptacle
        const dropZone = document.getElementById("bag-drop-zone");

        if (dropZone) {
            dropZone.style.display = "none";
        }

        // Restaurer le contenu du sac si nécessaire
        if (
            validBagContent &&
            this.currentGame.hasBag &&
            this.getBagDropZone() &&
            !document.getElementById(bagObjectId)
        ) {
            await this.attachBag();
        }

        // Actualiser les places après un déplacement ou une permutation
        // Actualiser les occupants de la pirogue
        const pirogueStep = MarlenBrando.GamePaths[
            this.currentGame.path
        ]?.find(step => step.id === this.currentGame.stepId);

        if (pirogueStep?.piroguePositions?.[data.type]) {

            // Le personnage est-il toujours dans la pirogue ?
            data.piroguePassenger =
                ['gauche', 'droite'].includes(data.receptacleId);

            this.savePirogue(this.currentGame.stepId);
        }

        MarlenBrando.saveGameInLS();
    },
    snapToReceptacle: function (element, zone) {

        if (!zone) return false;

        const data = this.currentGame.draggableObjects[element.id];

        const receptacle =
            [...this.receptacleZones.entries()]
                .find(([config, el]) => el === zone)?.[0];

        // Position personnalisée de l'objet
        // Récupérer la configuration de l'étape actuelle
        const currentStep = MarlenBrando.GamePaths[
            this.currentGame.path
        ]?.find(step => step.id === this.currentGame.stepId);

        // Position personnalisée de l'objet
        const snapPosition =
            currentStep?.piroguePositions?.[data?.type]?.[receptacle?.id]
            ?? data?.snapPositions?.[receptacle?.id]
            ?? receptacle?.snapPosition;

        if (snapPosition) {

            element.style.left = `${snapPosition.left}%`;
            element.style.top = `${snapPosition.top}%`;

            return true;
        }

        // Centrage automatique par défaut
        const container = element.parentElement;

        const containerRect = container.getBoundingClientRect();
        const zoneRect = zone.getBoundingClientRect();
        const objectRect = element.getBoundingClientRect();

        const targetX = zoneRect.left + zoneRect.width / 2;
        const targetY = zoneRect.top + zoneRect.height / 2;

        const objectX = objectRect.left + objectRect.width / 2;
        const objectY = objectRect.top + objectRect.height / 2;

        const deltaX = (targetX - objectX)
            / containerRect.width * 100;

        const deltaY = (targetY - objectY)
            / containerRect.height * 100;

        element.style.left =
            `${parseFloat(element.style.left) + deltaX}%`;

        element.style.top =
            `${parseFloat(element.style.top) + deltaY}%`;

        return true;
    },
    getReceptacleOccupant: function (zone, element = null) {

        const receptacle = [...(this.receptacleZones ?? [])]
            .find(([config, el]) => el === zone)?.[0];

        if (!receptacle?.id) return null;

        return Object.entries(this.currentGame.draggableObjects)
            .find(([id, data]) =>
                id !== element?.id &&
                !data.consumed &&
                !data.inBag &&
                data.stepId === this.currentGame.stepId &&
                data.receptacleId === receptacle.id
            ) ?? null;
    },

    isReceptacleOccupied: function (zone, element = null) {

        return this.getReceptacleOccupant(zone, element) !== null;
    },
    getReceptacleSwap: function (element, targetZone) {

        const data = this.currentGame.draggableObjects[element.id];

        // Le personnage doit déjà occuper un réceptacle
        if (
            !data?.receptacleId ||
            data.inBag ||
            data.stepId !== this.currentGame.stepId
        ) {
            return null;
        }

        // Récupérer son réceptacle d'origine
        const sourceZone = [...(this.receptacleZones ?? [])]
            .find(([config, zone]) =>
                !config.request &&
                config.id === data.receptacleId
            )?.[1];

        if (!sourceZone || sourceZone === targetZone) {
            return null;
        }

        // Récupérer le personnage occupant la destination
        const occupant = this.getReceptacleOccupant(
            targetZone,
            element
        );

        if (!occupant) return null;

        const [occupantId, occupantData] = occupant;

        const occupantElement =
            document.getElementById(occupantId);

        if (!occupantElement) return null;

        // Vérifier que la place d'origine est disponible
        if (this.isReceptacleOccupied(sourceZone, element)) {
            return null;
        }

        return {
            sourceZone,
            occupantElement,
            occupantData
        };
    },
    checkReceptaclesComplete: function (step) {

        const config = step?.onReceptaclesComplete;

        if (!config) return false;

        const objects = Object.values(
            this.currentGame.draggableObjects
        ).filter(data =>
            data.stepId === step.id &&
            !data.consumed &&
            !data.inBag
        );

        const occupants = config.receptacles.map(id =>
            objects.find(data => data.receptacleId === id)
        );

        // Vérifier que tous les réceptacles sont occupés
        if (occupants.some(data => !data)) {
            return false;
        }

        // Vérifier les types d'objets si nécessaire
        if (config.types) {

            const actualTypes = occupants
                .map(data => data.type)
                .sort();

            const expectedTypes = [...config.types].sort();

            return actualTypes.length === expectedTypes.length &&
                actualTypes.every((type, i) =>
                    type === expectedTypes[i]
                );
        }

        return true;
    },
    fillReceptacles: function (config) {

        const step = MarlenBrando.GamePaths[this.currentGame.path]
            ?.find(step => step.id === config.stepId);

        const recipe = step?.onReceptaclesComplete;

        if (!recipe?.types || !recipe?.receptacles) return false;

        const objects = this.currentGame.draggableObjects;

        const requiredTypes = [...recipe.types];
        const freeReceptacles = [...recipe.receptacles];

        const sceneObjects = Object.entries(objects)
            .filter(([id, data]) =>
                data.stepId === step.id &&
                !data.consumed &&
                !data.inBag &&
                this.currentGame.bagContent?.id !== id
            );

        let rejectedCount = 0;

        // 1. Conserver les bons ingrédients déjà placés
        for (const [id, data] of sceneObjects) {

            if (!recipe.receptacles.includes(data.receptacleId)) {
                continue;
            }

            const typeIndex = requiredTypes.indexOf(data.type);

            const receptacleIndex =
                freeReceptacles.indexOf(data.receptacleId);

            if (typeIndex !== -1 && receptacleIndex !== -1) {

                requiredTypes.splice(typeIndex, 1);
                freeReceptacles.splice(receptacleIndex, 1);

            } else {

                // Éjecter les intrus et les doublons
                delete data.receptacleId;

                data.rotation = 0;

                data.pendingPlacement = {
                    type: "right",
                    index: rejectedCount++
                };
            }
        }

        // 2. Ajouter les ingrédients manquants
        for (const type of requiredTypes) {

            const receptacleId = freeReceptacles.shift();

            if (!receptacleId) break;

            // Réutiliser un ingrédient libre dans la scène
            const existing = Object.entries(objects)
                .find(([id, data]) =>
                    data.stepId === step.id &&
                    data.type === type &&
                    !data.consumed &&
                    !data.inBag &&
                    !data.receptacleId &&
                    this.currentGame.bagContent?.id !== id
                );

            const id = existing
                ? existing[0]
                : this.createDraggableObject(type, step.id);

            if (!id) continue;

            const data = objects[id];

            data.receptacleId = receptacleId;
            data.rotation = 0;

            data.pendingPlacement = {
                type: "receptacle"
            };
        }

        MarlenBrando.saveGameInLS();

        return this.checkReceptaclesComplete(step);
    },
    applyPendingPlacement: function (element, data) {

        const placement = data.pendingPlacement;

        if (!placement) return false;

        if (placement.type === "receptacle") {

            const zone = [...(this.receptacleZones ?? [])]
                .find(([config]) =>
                    config.id === data.receptacleId
                )?.[1];

            if (!zone) return false;

            this.snapToReceptacle(element, zone);

        } else if (placement.type === "right") {

            const containerRect =
                element.parentElement.getBoundingClientRect();

            const objectRect =
                element.getBoundingClientRect();

            if (!containerRect.width || !containerRect.height) {
                return false;
            }

            const width =
                objectRect.width / containerRect.width * 100;

            const height =
                objectRect.height / containerRect.height * 100;

            // Dernier huitième droit, sans sortir de la scène
            const left = Math.max(
                0,
                Math.min(87.5, 100 - width)
            );

            // Répartir les objets au-dessus et en dessous du saladier
            const positions = [75, 5, 25, 80, 0];

            const top = Math.max(
                0,
                Math.min(
                    100 - height,
                    positions[placement.index % positions.length]
                )
            );

            element.style.left = `${left}%`;
            element.style.top = `${top}%`;
        }

        // Enregistrer la position définitive
        data.left = parseFloat(element.style.left);
        data.top = parseFloat(element.style.top);

        delete data.pendingPlacement;

        return true;
    },
    randomObjectRotation: function () {
        const orientations = [-60, 0, 60];
        return orientations[
            Math.floor(Math.random() * orientations.length)
        ];
    },
    getRandomPosition: function (value) {
        if (Array.isArray(value)) {
            const [min, max] = value;
            return min + Math.random() * (max - min);
        }

        return value;
    },
    getLocationId: function (stepId) {

        const step = Object.values(MarlenBrando.GamePaths)
            .flat()
            .find(step => step.id === stepId);

        return step?.locationId ?? stepId;
    },

    isObjectInLocation: function (
        data,
        stepId = this.currentGame.stepId
    ) {

        return this.getLocationId(data.stepId) ===
            this.getLocationId(stepId);
    },
};

const ObjectMedias = {
    'paille': 'paille.png',

    'argent': 'argent.png',
    'triangle-equi': "triangle équilatéral.png",
    'sandBowl': 'bol de sable.png',
    'beerBottle': 'bouteille bière.png',
    'fourchette': 'fourchette.png',
    'glaces': 'glaces x 3.png',
    'glace-seule': 'glace.png',
    'gwindules': 'gwindules x 2.png',
    'microscope': 'microscope.png',
    'pinte': 'pinte.png',
    'poesie': 'poésie.png',
    'sapin-cle': 'porte clé sapin.png',
    'tarte': 'tarte mâche.png',
    'toilette': 'toilette sèche.png',
    'trampoline': 'trampoline.png',
    'triangle-iso': 'triangle isocèle.png',

    'zblugzor': 'Zblugzor.png',
    'marlene-tyrolienne': 'Marlène tyrolienne.png',
    'electricien': 'électricien grosse tête.png',
    'tigre': 'tigre2.png',
    'flamingo': 'flamingo.png',
    'kristen': 'kristen.png',

    'menthe': 'feuille 1.png',
    'erable': 'feuille 2.png',

    'millenium-gauche': 'faucon millénium gauche.png',
    'millenium-droit': 'faucon millénium droite.png',
    'faucon-feu-gauche': 'faucon feu gauche.png',
    'faucon-feu-droit': 'faucon feu droite.png',

    'essuie-glace': 'essuie-glace.png',
    'sable': 'sable.png',
    'farine': 'Farine.png',
    'beurre': 'beurre1.png',
    'lait': 'lait.png',
    'oeuf': 'oeuf.png',
    'oeuf-rigolo': 'oeuf rigolo.png',
    'gaufre': 'gaufre.png',
    'tresor': 'trésor.png',
    'bulletin-vote': 'bulletin de vote.png',

    'bouton-elec-admin': 'bouton_rouge-admin-elec.png',
    'bouton-pondre-gaufre': 'bouton_rouge-serrure.png',
    'bouton-hacker-riviere': 'bouton_rouge-riviere.png',
    'bouton-invoquer-ingredients': 'bouton_rouge-invoquer-infredients.png',
    'bouton-prevenir-admins': 'bouton_rouge-bouzin.png',
    'bouton-cool': 'bouton_vert-Cool.png',

    'sudoku': 'sudoku.png',
    'pressoir': 'pressoir.png',
    'grille-pain': 'grille-pain.png',
    'autocuiseur': 'autocuiseur-riz.png',
    'four': 'four.png',
    'raclette': 'raclette.png',
    'cafetiere': 'cafetiere.png',
    'lave-linge': 'lave-linge.png',
    'frigo': 'frigo.png',
    'yaourtiere': 'yaourtiere.png',
    'sudoku-continuer': 'fleche.png',

    'HEPETT1-porte-oeuvres': 'HEPETT1-porte-oeuvres.png',
    'HEPETT1-porte-salle-des-machines': 'HEPETT1-porte-salle-des-machines.png',
    'HEPETT1-serveur-ascenseur': 'HEPETT1-serveur-ascenseur.png',
    'HEPETT2-porte-credits': 'HEPETT2-porte-credits.png',
    'HEPETT2-porte-HEPETT-premium': 'HEPETT2-porte-HEPETT-premium.png',
    'HEPETT2-ascenseur': 'HEPETT2-ascenseur.png',
    'HEPETT-écriteau': 'HEPETT écriteau.png',
    'HEPETT-nuage': 'nuage.png',
    'HEPETT-nuage-etage2': 'nuage.png',
    'fissure': 'fissure.png',
    'assombri': 'assombri.png',

    'bouton-fin-lavage': 'HEPETT-bouton-fin-lavage.png',
    'badge-premium': 'badge HEPETT premium.png'
};