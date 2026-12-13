
MarlenBrando.Snake = {

  // ==================================
  // CONFIGURATION
  // ==================================

  canvas: null,
  context: null,

  grid: 90,
  columns: 12,
  rows: 19,

  headerHeight: 130,
  scoreHeight: 80,

  // IMAGES
  wafflesnake: null,
  gaufrier: null,
  gaufre: null,

  gameOver: false,
  score: 4,
  lastMoveTime: 0,

  // SERPENT
  snake: {
    x: 180,
    y: 180,
    dx: 90,
    dy: 0,
    cells: [],
    maxCells: 4
  },

  // DIRECTIONS
  directionQueue: [],

  // GAUFRE
  apple: {
    x: 450,
    y: 450
  },

  // CONTRÔLES TACTILES
  touchStartX: 0,
  touchStartY: 0,
  swipeThreshold: 20,

  initialized: false,


  // ==================================
  // INITIALISATION
  // ==================================

  init(data) {
    this.data = data;
    document.querySelector('#snake').style.display = 'block';

    this.gameOver = false;
    this.score = 4;
    this.directionQueue = [];
    this.lastMoveTime = 0;

    this.initialized = true;

    this.canvas = document.getElementById('snake');
    this.context = this.canvas.getContext('2d');

    // INITIALISER LES IMAGES
    this.wafflesnake = new Image();
    this.gaufrier = new Image();
    this.gaufre = new Image();

    // PRÉPARER LA BOUCLE PRINCIPALE
    this.loop = this.loop.bind(this);

    // INITIALISER LES CONTRÔLES
    this.initKeyboard();
    this.initTouch();

    // CHARGER LES IMAGES
    Promise.all([

      new Promise((resolve, reject) => {
        this.wafflesnake.onload = resolve;
        this.wafflesnake.onerror = () => reject(
          'Impossible de charger wafflesnake.png'
        );
        this.wafflesnake.src = 'media/objets/wafflesnake.png';
      }),

      new Promise((resolve, reject) => {
        this.gaufrier.onload = resolve;
        this.gaufrier.onerror = () => reject(
          'Impossible de charger gaufrier.png'
        );
        this.gaufrier.src = 'media/objets/' + data.snakeIMG;
      }),

      new Promise((resolve, reject) => {
        this.gaufre.onload = resolve;
        this.gaufre.onerror = () => reject(
          'Impossible de charger gaufre.png'
        );
        this.gaufre.src = 'media/objets/' + data.gaufreIMG;
      })

    ])

    .then(() => {

      // INITIALISATION DES 4 CASES DU SERPENT
      this.snake.cells = [
        { x: 180, y: 180 },
        { x: 90, y: 180 },
        { x: 0, y: 180 },
        { x: 0, y: 270 }
      ];

      // PLACER LA PREMIÈRE GAUFRE
      this.placeApple();

      // AFFICHER LE SCORE
      this.drawScore();

      // DÉMARRER LE JEU
      requestAnimationFrame(this.loop);

    })

    .catch(error => {

      this.context.fillStyle = 'white';
      this.context.font = '28px Arial';

      this.context.fillText(error, 30, 960);

      console.error(error);

      this.initialized = false;

    });

  },


  restart: function () {
    this.score = 4;

    this.loop = this.loop.bind(this);

    this.initKeyboard();
    this.initTouch();

    Promise.all([

      new Promise((resolve, reject) => {
        this.wafflesnake.onload = resolve;
        this.wafflesnake.onerror = () => reject(
          'Impossible de charger wafflesnake.png'
        );
        this.wafflesnake.src = 'media/objets/wafflesnake.png';
      }),

      new Promise((resolve, reject) => {
        this.gaufrier.onload = resolve;
        this.gaufrier.onerror = () => reject(
          'Impossible de charger gaufre-sacree-snake.png'
        );
        this.gaufrier.src = 'media/objets/' + this.data.snakeIMG;
      }),

      new Promise((resolve, reject) => {
        this.gaufre.onload = resolve;
        this.gaufre.onerror = () => reject(
          'Impossible de charger gaufre-sacree-snake.png'
        );
        this.gaufre.src = 'media/objets/' + this.data.gaufreIMG;
      })

    ]);

    // INITIALISATION DES 4 CASES DU SERPENT
    this.snake.cells = [
      { x: 180, y: 180 },
      { x: 90, y: 180 },
      { x: 0, y: 180 },
      { x: 0, y: 270 }
    ];

    this.gameOver = false;
    this.directionQueue = [];
    this.lastMoveTime = 0;

    this.placeApple();
    this.drawScore();

    requestAnimationFrame(this.loop);
  },


  reset: function () {
    document.querySelector('#snake').style.display = 'none';
    this.lastMoveTime = 0;

    // SERPENT
    this.snake = {
      x: 180,
      y: 180,
      dx: 90,
      dy: 0,
      cells: [],
      maxCells: 4
    };

    // DIRECTIONS
    this.directionQueue = [];

    // GAUFRE
    this.apple = {
      x: 450,
      y: 450
    };

    // CONTRÔLES TACTILES
    this.touchStartX = 0;
    this.touchStartY = 0;
    this.swipeThreshold = 20;
  },


  // ==================================
  // DIMENSIONS DU JEU
  // ==================================

  get gameHeight() {
    return this.rows * this.grid;
  },


  // ==================================
  // VITESSE PROGRESSIVE
  // ==================================

  getSnakeSpeed() {

    if (this.score < 10) return 1000 / 6;
    if (this.score < 20) return 1000 / 8;
    if (this.score < 30) return 1000 / 10;
    if (this.score < 40) return 1000 / 12;
    if (this.score < 50) return 1000 / 14;
    if (this.score < 60) return 1000 / 16;

    return 1000 / 18;
  },


  // ==================================
  // NOMBRE ALÉATOIRE
  // ==================================

  getRandomInt(min, max) {
    return Math.floor(
      Math.random() * (max - min)
    );
  },


  // ==================================
  // DESSINER UNE IMAGE
  // ==================================

  drawImage(image, x, y, w=this.grid, h=this.grid) {

    if (image.complete && image.naturalWidth > 0) {

      this.context.drawImage(
        image,
        x,
        y + this.headerHeight,
        w,
        h
      );

    }
  },


  // ==================================
  // PLACER UNE NOUVELLE GAUFRE
  // ==================================

  placeApple() {

    const freeCells = [];

    for (let y = 0; y < this.rows; y++) {

      for (let x = 0; x < this.columns; x++) {

        const occupied = this.snake.cells.some(cell =>
          cell.x === x * this.grid &&
          cell.y === y * this.grid
        );

        if (!occupied) {
          freeCells.push({
            x: x * this.grid,
            y: y * this.grid
          });
        }
      }
    }

    if (freeCells.length === 0) {
      this.drawGameOver();
      return;
    }

    const position = freeCells[
      this.getRandomInt(0, freeCells.length)
    ];

    this.apple.x = position.x;
    this.apple.y = position.y;
  },


  // ==================================
  // AFFICHER LE SCORE
  // ==================================

  drawScore() {

    const context = this.context;

    context.fillStyle = '#181818';

    context.fillRect(
      0,
      this.headerHeight + this.gameHeight,
      this.canvas.width,
      this.scoreHeight
    );

    context.strokeStyle = 'white';
    context.lineWidth = 2;

    context.beginPath();

    context.moveTo(
      0,
      this.headerHeight + this.gameHeight
    );

    context.lineTo(
      this.canvas.width,
      this.headerHeight + this.gameHeight
    );

    context.stroke();

    context.fillStyle = 'white';
    context.font = 'bold 70px Latin Modern Mono Caps';
    context.textAlign = 'left';
    context.textBaseline = 'middle';

    context.fillText(
      'SCORE : ' + this.score + '     MEILLEUR : ' + MarlenBrando.currentGame.snakeMaxScore,
      20,
      this.headerHeight + this.gameHeight + this.scoreHeight / 2
    );

    context.textBaseline = 'alphabetic';
  },


  // ==================================
  // GAME OVER
  // ==================================

  async drawGameOver() {

    if (this.gameOver) return;

    if (this.score > MarlenBrando.currentGame.snakeMaxScore) {
      MarlenBrando.currentGame.snakeMaxScore = this.score;
      MarlenBrando.saveGameInLS();
    }

    await MarlenBrando.applyStep(
      this.data.toStep
    );

    this.gameOver = true;
  },


  // ==================================
  // ENREGISTRER UNE DIRECTION
  // ==================================

  queueDirection(newDx, newDy) {

    if (this.gameOver) return;

    const lastDirection = this.directionQueue.length > 0
      ? this.directionQueue[this.directionQueue.length - 1]
      : {
          dx: this.snake.dx,
          dy: this.snake.dy
        };

    if (
      newDx === lastDirection.dx &&
      newDy === lastDirection.dy
    ) {
      return;
    }

    if (
      newDx === -lastDirection.dx &&
      newDy === -lastDirection.dy
    ) {
      return;
    }

    if (this.directionQueue.length < 2) {
      this.directionQueue.push({
        dx: newDx,
        dy: newDy
      });
    }
  },


  // ==================================
  // BOUCLE PRINCIPALE
  // ==================================

  loop(timestamp) {

    if (this.gameOver) return;

    requestAnimationFrame(this.loop);

    if (
      timestamp - this.lastMoveTime <
      this.getSnakeSpeed()
    ) {
      return;
    }

    this.lastMoveTime = timestamp;

    const context = this.context;

    context.clearRect(
      0,
      0,
      this.canvas.width,
      this.canvas.height
    );


    // DESSINER LA BANNIÈRE
    if (
      this.wafflesnake.complete &&
      this.wafflesnake.naturalWidth > 0
    ) {

      context.drawImage(
        this.wafflesnake,
        0,
        0,
        this.canvas.width,
        this.headerHeight
      );

    }


    // APPLIQUER LA PROCHAINE DIRECTION

    if (this.directionQueue.length > 0) {

      const direction = this.directionQueue.shift();

      this.snake.dx = direction.dx;
      this.snake.dy = direction.dy;
    }


    // DÉPLACEMENT

    this.snake.x += this.snake.dx;
    this.snake.y += this.snake.dy;


    // PASSAGE HORIZONTAL

    if (this.snake.x < 0) {
      this.snake.x = this.canvas.width - this.grid;
    }

    else if (this.snake.x >= this.canvas.width) {
      this.snake.x = 0;
    }


    // PASSAGE VERTICAL

    if (this.snake.y < 0) {
      this.snake.y = this.gameHeight - this.grid;
    }

    else if (this.snake.y >= this.gameHeight) {
      this.snake.y = 0;
    }


    // AJOUTER LA TÊTE

    this.snake.cells.unshift({
      x: this.snake.x,
      y: this.snake.y
    });


    // SUPPRIMER LA DERNIÈRE CASE

    if (this.snake.cells.length > this.snake.maxCells) {
      this.snake.cells.pop();
    }


    // MANGER LA GAUFRE

    if (
      this.snake.x === this.apple.x &&
      this.snake.y === this.apple.y
    ) {

      this.snake.maxCells++;

      this.score++;

      this.placeApple();

      if (this.gameOver) return;
    }


    // DESSINER LA GAUFRE

    this.drawImage(
      this.gaufre,
      this.apple.x-45,
      this.apple.y-45,
      180,
      180
    );


    // DESSINER LE SERPENT

    for (
      let index = 0;
      index < this.snake.cells.length;
      index++
    ) {

      const cell = this.snake.cells[index];

      this.drawImage(
        this.gaufrier,
        cell.x,
        cell.y
      );


      // COLLISION AVEC LE CORPS

      for (
        let i = index + 1;
        i < this.snake.cells.length;
        i++
      ) {

        if (
          cell.x === this.snake.cells[i].x &&
          cell.y === this.snake.cells[i].y
        ) {

          this.drawGameOver();
          return;
        }
      }
    }


    // ACTUALISER LE SCORE

    this.drawScore();
  },


  // ==================================
  // INITIALISER LE CLAVIER
  // ==================================

  initKeyboard() {

    document.addEventListener(
      'keydown',
      (e) => this.handleKeyboard(e)
    );
  },


  // ==================================
  // GESTION DU CLAVIER
  // ==================================

  handleKeyboard(e) {

    if (e.key.startsWith('Arrow')) {
      e.preventDefault();
    }

    if (this.gameOver) return;

    if (e.key === 'ArrowLeft') {
      this.queueDirection(-this.grid, 0);
    }

    else if (e.key === 'ArrowRight') {
      this.queueDirection(this.grid, 0);
    }

    else if (e.key === 'ArrowUp') {
      this.queueDirection(0, -this.grid);
    }

    else if (e.key === 'ArrowDown') {
      this.queueDirection(0, this.grid);
    }
  },


  // ==================================
  // INITIALISER LES CONTRÔLES TACTILES
  // ==================================

  initTouch() {

    this.canvas.addEventListener(
      'pointerdown',
      (e) => this.handleTouchStart(e)
    );

    this.canvas.addEventListener(
      'pointerup',
      (e) => this.handleTouchEnd(e)
    );

    this.canvas.addEventListener(
      'pointercancel',
      () => this.handleTouchCancel()
    );
  },


  // ==================================
  // DÉBUT DU GLISSEMENT
  // ==================================

  handleTouchStart(e) {

    if (e.pointerType === 'mouse') return;

    e.preventDefault();

    this.touchStartX = e.clientX;
    this.touchStartY = e.clientY;

    this.canvas.setPointerCapture(e.pointerId);
  },


  // ==================================
  // FIN DU GLISSEMENT
  // ==================================

  handleTouchEnd(e) {

    if (e.pointerType === 'mouse') return;

    e.preventDefault();

    const deltaX = e.clientX - this.touchStartX;
    const deltaY = e.clientY - this.touchStartY;

    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);

    if (
      Math.max(absX, absY) < this.swipeThreshold
    ) {
      return;
    }

    if (absX > absY) {

      if (deltaX > 0) {
        this.queueDirection(this.grid, 0);
      }

      else {
        this.queueDirection(-this.grid, 0);
      }
    }

    else {

      if (deltaY > 0) {
        this.queueDirection(0, this.grid);
      }

      else {
        this.queueDirection(0, -this.grid);
      }
    }
  },


  // ==================================
  // ANNULATION DU GESTE
  // ==================================

  handleTouchCancel() {

    this.touchStartX = 0;
    this.touchStartY = 0;
  }

};
