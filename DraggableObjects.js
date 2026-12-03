MarlenBrando.Objects = {
    init: function (currentGame, adminMode) {
        this.currentGame = currentGame;
        this.adminMode = adminMode;

        if (this.adminMode) {
            this.enableObjectDebug();
        }

        // Initialiser les 10 bottes de paille
        this.createDraggableObjects();
    },
    showSprite: async function (sprite) {
        const canvas = await this.createSpriteCanvas(
            `media/objets/${sprite}.png`
        );

        canvas.classList.add(sprite);
        canvas.style.left = "70%";

        const container = document.getElementById(
            sprite + "-container"
        );

        container.appendChild(canvas);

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
        const container = document.getElementById(sprite + "-container").replaceChildren();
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
    attachBag: async function (zoneId) {
        this.currentGame.bagContent ??= {};

        let bag = document.querySelector(
            "#attached-bag-container .attached-bag"
        );

        if (!bag) {
            bag = await this.showSprite("attached-bag");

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

        const x = bagRect.left + 155 / 470 * bagRect.width;
        const y = bagRect.top + 155 / 510 * bagRect.height;

        const width = 155 / 470 * bagRect.width * 1.5;
        const height = 155 / 510 * bagRect.height * 1.5;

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
    enableDrag: function (element) {
        let offsetX = 0;
        let offsetY = 0;
        let activePointer = null;
        let initialStyle = "";
        let startedInBag = false;
        let hasMoved = false;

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
        element.addEventListener("pointerdown", (e) => {
            if (activePointer !== null) return;
            if (this.activeDraggedObject) return;

            e.preventDefault();

            this.activeDraggedObject = element;
            activePointer = e.pointerId;
            hasMoved = false;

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
        });

        // Déplacement
        element.addEventListener("pointermove", (e) => {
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
        });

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
                element.style.cssText = initialStyle;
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
            element.style.width = `${data.width ?? 25}%`;

            element.style.removeProperty("height");
            element.style.removeProperty("object-fit");

            element.classList.remove("in-bag");

            // Nouvelle orientation à la sortie du sac
            if (startedInBag) {
                const orientations = [-60, 0, 60];

                data.rotation = orientations[
                    Math.floor(Math.random() * orientations.length)
                ];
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
        };

        element.addEventListener("pointerup", stopDrag);
        element.addEventListener("pointercancel", stopDrag);
        element.addEventListener("lostpointercapture", stopDrag);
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
    createDraggableObject: function (
        type,
        stepId,
        top = 60,
        left = 40,
        width = 25,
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
        const orientations = [-60, 0, 60];

        for (let i = 0; i < 10; i++) {
            const id = `paille-${i}`;

            if (!this.currentGame.draggableObjects[id]) {
                this.currentGame.draggableObjects[id] = {
                    type: "paille",
                    stepId: "m2-24",
                    top: 60 + Math.random() * 20,
                    left: 20 + Math.random() * 20,
                    rotation: orientations[i % orientations.length],
                    inBag: false,
                    consumed: false,
                    src: `media/objets/${ObjectMedias.paille}`
                };
            }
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
    }
};

const ObjectMedias = {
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
    'paille': 'paille.png',
    'triangle-iso': 'triangle isocèle.png'
};