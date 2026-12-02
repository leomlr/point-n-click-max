MarlenBrando.Objects = {
    init: function (currentGame, adminMode) {
        this.currentGame = currentGame;
        this.adminMode = adminMode;

        if (this.adminMode) {
            this.enableObjectDebug();
        }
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
            const element = e.target.closest(".draggable");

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
            if (data.stepId !== this.currentGame.stepId) continue;
            if (this.currentGame.bagContent?.id === id) continue;

            if (document.getElementById(id)) continue;

            const sprite = id.split("-")[0];

            const canvas = await this.createSpriteCanvas(
                data.src || `media/objets/${sprite}.png`
            );

            canvas.id = id;
            canvas.draggable = false;

            canvas.classList.add(sprite, "draggable");

            canvas.style.top = `${data.top}%`;
            canvas.style.left = `${data.left}%`;
            canvas.style.transform = `rotate(${data.rotation ?? 0}deg)`;

            this.enableDrag(canvas);

            container.appendChild(canvas);

            sprites.push(canvas);
        }

        return sprites;
    },
    createDraggableObjects: function () {
        // create 10 bottes de paille
        for (let i = 0; i < 10; i++) {
            const orientations = [-60, 0, 60];
            const id = 'paille-' + i;

            // Création des données si l'objet n'existe pas encore
            if (!this.currentGame.draggableObjects[id]) {
                this.currentGame.draggableObjects[id] = {
                    stepId: "m2-24",
                    top: 60 + Math.random() * 20,
                    left: 20 + Math.random() * 20,
                    rotation: orientations[i % orientations.length],
                    inBag: false,
                    src: "media/objets/paille.png"
                };
            }
        }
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

        if (!data) return;

        const sprite = content.id.split("-")[0];

        let canvas = document.getElementById(content.id);

        if (!canvas) {
            canvas = await this.createSpriteCanvas(
                data.src || `media/objets/${sprite}.png`
            );

            canvas.id = content.id;
            canvas.draggable = false;

            canvas.classList.add(sprite, "draggable");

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

            // Ne pas déplacer le sac si on clique sur le réceptacle
            if (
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
    removeBackground: function (img) {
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

        ctx.putImageData(imageData, 0, 0);

        return canvas;
    },
    createSpriteCanvas: async function (src) {
        this.spriteCache ??= {};

        if (!this.spriteCache[src]) {
            const img = new Image();

            img.src = src;
            await img.decode();

            this.spriteCache[src] = this.removeBackground(img);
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

        const dropZone = document.getElementById("bag-drop-zone");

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

        const canDropInBag = () => {
            const id = this.currentGame.bagContent?.id;

            return !id || id === element.id;
        };

        // Début du déplacement
        element.addEventListener("pointerdown", (e) => {
            if (activePointer !== null) return;
            if (this.activeDraggedObject) return;

            e.preventDefault();

            this.activeDraggedObject = element;

            activePointer = e.pointerId;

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

            const collision = getCollision(zone);

            dropZone.style.display =
                collision && canDropInBag() ? "block" : "none";
        });

        // Fin du déplacement
        const stopDrag = (e) => {
            if (e.pointerId !== activePointer) return;

            activePointer = null;
            this.activeDraggedObject = null;

            element.classList.remove("dragging");

            dropZone.style.display = "none";

            const data = this.currentGame.draggableObjects?.[element.id];

            if (!data) return;

            // Annulation du déplacement
            if (e.type !== "pointerup") {
                element.style.cssText = initialStyle;
                return;
            }

            const zone = this.currentGame.hasBag
                ? this.getBagDropZone()
                : null;

            const collision = getCollision(zone);

            // Dépôt dans le sac
            if (collision && canDropInBag()) {

                if (this.snapToBag(element)) {
                    this.currentGame.bagContent = {
                        id: element.id
                    };

                    data.inBag = true;
                    MarlenBrando.saveGameInLS();
                    return;
                }
            }

            // Dépôt dans la scène
            const container = document.getElementById(
                "draggable-container"
            );

            if (element.parentElement !== container) {
                this.moveToContainer(element, container);
            }

            element.style.removeProperty("width");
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

            // Vider le sac uniquement si cet objet en provient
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
    this.removeReceptacles();

    this.receptacles = [];

    for (const [index, receptacle] of receptacles.entries()) {
        const zone = document.createElement("div");

        zone.id = `receptacle-${index}`;

        zone.classList.add(
            "receptacle",
            `clickable-${receptacle.type || "square"}`
        );

        if (this.adminMode) {
            zone.classList.add("adminMode");
            zone.textContent = receptacle.request;
        }

        const pos = receptacle.pos;

        zone.style.left = `${pos.left}%`;
        zone.style.top = `${pos.top}%`;
        zone.style.width = `${pos.width}%`;

        if (pos.height !== undefined) {
            zone.style.height = `${pos.height}%`;
        }

        if (pos["aspect-ratio"]) {
            zone.style.aspectRatio = pos["aspect-ratio"];
        }

        if (pos.rotate) {
            zone.style.transform = `rotate(${pos.rotate}deg)`;
        }

        MarlenBrando.gameContainer.appendChild(zone);

        this.receptacles.push({
            element: zone,
            type: receptacle.type || "square",
            request: receptacle.request,
            toStep: receptacle.toStep
        });
    }
},
}