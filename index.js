// globle
let canvas = document.querySelector("canvas");
let ctx = canvas.getContext("2d");

// Constant & Variables
const GRAVITY = 0.7;
const Keys = {
  ArrowUp: {
    pressed: false,
  },
  ArrowLeft: {
    pressed: false,
  },
  ArrowRight: {
    pressed: false,
  },
};
let lastKey; // intialling as null
let enemyHealth = document.querySelector(".enemy-health");
let playerHealth = document.querySelector(".player-health");

// reseizing logic
let resize = () => {
  let WindowsHeight = window.innerHeight;
  let WindowsWidth = window.innerWidth;

  canvas.width = WindowsWidth;
  canvas.height = WindowsHeight;

  ctx.fillRect(0, 0, canvas.width, canvas.height);
};

resize();
window.addEventListener("resize", resize);

class sprite {
  constructor({ position, velocity, height, width, offset }) {
    this.position = position;
    this.velocity = velocity;
    this.height = height;
    this.width = width;
    this.offset = offset;
    this.attackBox = {
      position: this.position,
      width: 100,
      height: 50,
    };
    this.isAttacking = false;
  }

  draw() {
    ctx.fillStyle = "red";
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height);

    // attack box here
    if (this.isAttacking) {
      ctx.fillStyle = "white";
      ctx.fillRect(
        this.attackBox.position.x + this.offset.x,
        this.attackBox.position.y + this.offset.y,
        this.attackBox.width,
        this.attackBox.height
      );
    }
  }

  update() {
    this.draw();
    this.position.x += this.velocity.x;
    this.position.y += this.velocity.y;

    if (this.position.y + this.height + this.velocity.y >= canvas.height) {
      this.velocity.y = 0;
      this.position.y = canvas.height - this.height;
    } else {
      this.velocity.y += GRAVITY;
    }
  }

  attack() {
    this.isAttacking = true;
    setTimeout(() => {
      this.isAttacking = false;
    }, 100);
  }
}

const player = new sprite({
  position: { x: 0, y: 0 },
  velocity: { x: 0, y: 0 },
  height: 150,
  width: 50,
  offset: { x: 0, y: 0 },
});

const enemy = new sprite({
  position: {
    x: 300,
    y: 0,
  },
  velocity: { x: 0, y: 0 },
  height: 150,
  width: 50,
  offset: { x: -50, y: 0 },
});

let animate = () => {
  let animationID = requestAnimationFrame(animate);
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  player.update();
  enemy.update();

  player.velocity.x = 0;
  if (Keys.ArrowUp.pressed) {
    player.velocity.y = -15;
  } else if (Keys.ArrowRight.pressed && lastKey === "ArrowRight") {
    player.velocity.x = 5;
  } else if (Keys.ArrowLeft.pressed && lastKey === "ArrowLeft") {
    player.velocity.x = -5;
  }

  // collision detection
  if (
    player.attackBox.position.x + player.attackBox.width >= enemy.position.x &&
    player.position.x <= enemy.position.x &&
    player.attackBox.position.y + player.attackBox.height >= enemy.position.y &&
    player.isAttacking
  ) {
    player.isAttacking = false;
    console.log(
      player.attackBox.position.x,
      player.width,
      enemy.position.x,
      "collied"
    );
  }
};
animate();

window.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowUp":
      Keys.ArrowUp.pressed = true;
      break;
    case "ArrowRight":
      Keys.ArrowRight.pressed = true;
      lastKey = "ArrowRight";
      break;
    case "ArrowLeft":
      Keys.ArrowLeft.pressed = true;
      lastKey = "ArrowLeft";
      break;
    case " ":
      player.attack();
      break;
  }
});
window.addEventListener("keyup", (e) => {
  switch (e.key) {
    case "ArrowUp":
      Keys.ArrowUp.pressed = false;
      break;
    case "ArrowRight":
      Keys.ArrowRight.pressed = false;
      break;
    case "ArrowLeft":
      Keys.ArrowLeft.pressed = false;
      break;
  }
});
