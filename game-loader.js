(async function () {

    const loadScript = (src) => {
        return new Promise((resolve, reject) => {

            const script = document.createElement("script");

            script.src = src;
            script.async = false;

            script.onload = () => {
                //console.log("Script chargé :", src);
                resolve();
            };

            script.onerror = () => {
                reject(new Error("Script introuvable : " + src));
            };

            document.body.appendChild(script);
        });
    };

    try {

        // 1. Charger la structure HTML
        const response = await fetch("game-body.html", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Impossible de charger game-body.html");
        }

        document.body.insertAdjacentHTML(
            "afterbegin",
            await response.text()
        );

        // 2. Charger les scripts dans le bon ordre
        const scripts = [
            "steps/1-marlene.js",
            "steps/1-brandon.js",
            "main.js",
            "DraggableObjects.js",
            "Coverage.js",
            "steps/SLPPE.js",
            "steps/HEPETT.js",
            "steps/2-marlene.js",
            "steps/2-zblugzor.js",
            "steps/1-reunification.js",
            "steps/2-reunification.js",
            "Sudoku.js",
            "Snake.js"
        ];

        for (const src of scripts) {
            await loadScript(src);
        }

        // 3. Gestion du redimensionnement
        window.addEventListener("resize", () => {
            MarlenBrando.resizeTextLabel();
        });

        // 4. Gestion de l'audio
        window.addEventListener("visibilitychange", () => {

            if (document.visibilityState === "visible") {

                MarlenBrando.fadeInAndPlay(
                    MarlenBrando.nextAmbianceEl
                );

            } else {

                for (const fade in MarlenBrando._fadeInRaf) {
                    cancelAnimationFrame(
                        MarlenBrando._fadeInRaf[fade]
                    );
                }

                for (const fade in MarlenBrando._fadeOutRaf) {
                    cancelAnimationFrame(
                        MarlenBrando._fadeOutRaf[fade]
                    );
                }

                MarlenBrando.audioEl(
                    MarlenBrando.nextAmbianceEl
                )?.pause();

                MarlenBrando.audioEl(
                    MarlenBrando.nextShortEl
                )?.pause();
            }
        });

        // 5. Initialiser le jeu
        //console.log("Initialisation de MarlenBrando");

        await MarlenBrando.init();

        //console.log("Jeu initialisé");

    } catch (error) {

        console.error("Erreur de chargement :", error);

        const message = document.createElement("p");

        message.textContent = error.message;
        message.style.color = "red";
        message.style.position = "fixed";
        message.style.top = "10px";
        message.style.left = "10px";
        message.style.zIndex = "99999";

        document.body.appendChild(message);
    }

})();