MarlenBrando.Objects = {
    DEFAULT_OBJ_SIZE: 32,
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
        width = null
    ) {
        const canvas = await this.createSpriteCanvas(
            `media/objets/${ObjectMedias[id] ?? id + ".png"}`
        );

        canvas.classList.add(id);

        const container = document.getElementById(
            id + "-container"
        );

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

        } else {

            canvas.style.left = "70%";
        }

        (container ?? document.querySelector(".img-wrapper"))
            .appendChild(canvas);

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
            if (data.stepId !== this.currentGame.stepId) continue;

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
            canvas.style.transform = `rotate(${data.rotation ?? 0}deg)`;
            if (data.width !== undefined && data.width !== null) {
                canvas.style.width = `${data.width}%`;
            }

            this.enableDrag(canvas);

            container.appendChild(canvas);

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

        const id = this.createDraggableObject(
            config.id,
            this.currentGame.stepId,
            this.getRandomPosition(config.top),
            this.getRandomPosition(config.left),
            config.width,
            this.randomObjectRotation()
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
            bag = await this.showSprite("attached-bag", 5, 70, 25);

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

        if (this.snapToBag(canvas)) {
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
    snapToBag: function (element) {
        const zone = this.getBagDropZone();

        if (!zone) return false;

        zone.container.appendChild(element);

        Object.assign(element.style, zone.style);

        element.style.objectFit = "contain";
        element.style.transform = "none";

        element.classList.add("in-bag");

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
        const allowedBagPaths = ["marlene2"];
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

        // Détection de collision entre l'objet et le réceptacle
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

            startedInBag =
                this.currentGame.bagContent?.id === element.id;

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

            dropZone.style.display = "none";

            if (!this.currentGame.hasBag) return;

            const zone = this.getBagDropZone();

            if (!zone) return;

            Object.assign(dropZone.style, zone.style);

            // Surligner le réceptacle dès la collision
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

            dropZone.style.display = "none";

            const data = this.currentGame.draggableObjects?.[element.id];

            if (!data || data.consumed) return;

            // Annulation ou simple clic
            if (e.type !== "pointerup" || !hasMoved) {

                if (isExtraction) {

                    // Supprimer l'objet si son extraction est annulée
                    delete this.currentGame.draggableObjects[element.id];
                    element.remove();

                    MarlenBrando.saveGameInLS();

                } else {

                    // Comportement habituel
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

                if (this.snapToBag(element)) {

                    this.currentGame.bagContent = {
                        id: element.id
                    };

                    data.inBag = true;

                    MarlenBrando.saveGameInLS();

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
                        receptacle.toStep
                    );
                }

                MarlenBrando.saveGameInLS();

                await MarlenBrando.applyStep(receptacle.toStep);

                return;
            }

            // 3. Dépôt dans la scène
            const container = document.getElementById(
                "draggable-container"
            );

            if (element.parentElement !== container) {
                this.moveToContainer(element, container);
            }

            // Restaurer la taille originale de l'objet
            element.style.width =
                `${data.width ?? this.DEFAULT_OBJ_SIZE}%`;

            element.style.removeProperty("height");
            element.style.removeProperty("object-fit");

            element.classList.remove("in-bag");

            if (startedInBag) {
                data.rotation = this.randomObjectRotation();
            }

            element.style.transform = `rotate(${data.rotation ?? 0}deg)`;

            if (this.currentGame.bagContent?.id === element.id) {
                this.currentGame.bagContent = {};
            }

            data.inBag = false;
            data.stepId = this.currentGame.stepId;
            data.top = parseFloat(element.style.top);
            data.left = parseFloat(element.style.left);

            MarlenBrando.saveGameInLS();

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
        this.receptacles = receptacles;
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

        // Refuser les objets inexistants ou déjà consommés
        if (!data || data.consumed) return null;

        const objectType = data.type ?? objectId.replace(/-\d+$/, "");

        return (this.receptacles ?? []).find(receptacle =>
            receptacle.request === objectId ||
            receptacle.request === objectType
        ) ?? null;
    },
    removeReceptacles: function () {
        this.receptacles = [];
    },
    removeStepObjects: function (stepId) {

        const objects = this.currentGame.draggableObjects;

        for (const [id, data] of Object.entries(objects)) {

            if (data.stepId !== stepId) continue;

            document.getElementById(id)?.remove();

            delete objects[id];

            if (this.currentGame.bagContent?.id === id) {
                this.currentGame.bagContent = {};
            }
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

                this.createDraggableObject(
                    group.type,
                    step.id,
                    this.getRandomPosition(group.top ?? [60, 80]),
                    this.getRandomPosition(group.left ?? [40, 60]),
                    group.width ?? this.DEFAULT_OBJ_SIZE,
                    this.randomObjectRotation()
                );
            }
        }
    },
    initObjectGroup: function (type, stepId, count, options = {}) {

        const {
            startIndex = 0,
            left = [40, 60],
            top = [60, 80],
            width = this.DEFAULT_OBJ_SIZE
        } = options;

        for (let i = 0; i < count; i++) {

            const id = `${type}-${i + startIndex}`;

            this.currentGame.draggableObjects[id] ??= {
                type,
                stepId,
                left: this.getRandomPosition(left),
                top: this.getRandomPosition(top),
                width,
                rotation: this.randomObjectRotation(),
                inBag: false,
                consumed: false,
                src: `media/objets/${ObjectMedias[type]}`
            };
        }
    },
    prepareStepObjects: function (nextStep) {

        const previousStepId = this.currentGame.stepId;

        // Récupérer la configuration de l'étape précédente
        const previousStep = Object.values(MarlenBrando.GamePaths)
            .flat()
            .find(step => step.id === previousStepId);

        const previousConfig = previousStep?.draggableObjects ?? {};
        const nextConfig = nextStep.draggableObjects ?? {};

        // 1. Nettoyer l'étape de destination si nécessaire
        if (nextConfig.resetOnEnter) {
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

            } else if (previousConfig.clearOnExit) {

                this.removeStepObjects(previousStepId);
            }
        }

        // 3. Vérifier si l'étape possède déjà des objets
        const hasObjects = Object.values(
            this.currentGame.draggableObjects
        ).some(data => data.stepId === nextStep.id);

        // 4. Générer les objets de la nouvelle étape
        if (nextConfig.resetOnEnter || !hasObjects) {
            this.initStepObjects(nextStep);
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

            if (type === "paille") {
                data.consumed = true;
                data.inBag = false;
                delete objects[id];
            } else {
                delete objects[id];
            }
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

        MarlenBrando.saveGameInLS();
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
};

const ObjectMedias = {
    'paille': 'paille.png',

    'argent': 'argent.png',
    'triangle-equi': "triangle équilatéral.png",
    'sandBowl': 'bol de sable.png',
    'beerBottle': 'bouteille bière.png',
    'fourchette': 'fourchette.png',
    'glaces': 'glaces x 3.png',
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
    'menthe': 'feuille 1.png',
    'erable': 'feuille 2.png',

    'sudoku': 'sudoku.png',
    'pressoir': 'pressoir.png',
    'grille-pain': 'grille-pain.png',
    'autocuiseur': 'autocuiseur-riz.png',
    'four': 'four.png',
    'raclette': 'raclette.png',
    'cafetiere': 'cafetiere.png',
    'lave-linge': 'lave-linge.png',
    'frigo': 'frigo.png',
    'yaourtiere': 'yaourtiere.png'
};