const states = {
  idle: {
    label: "待机眨眼",
    copy: "小坤球保持桌面陪伴状态，轻微呼吸和眨眼。",
    frames: 6,
    speed: 180,
    moving: false
  },
  waving: {
    label: "挥手打招呼",
    copy: "右手挥一下，适合作为欢迎或回应动作。",
    frames: 4,
    speed: 150,
    moving: false
  },
  jumping: {
    label: "跳起抢球",
    copy: "身体向上弹起，像在篮下起跳。",
    frames: 5,
    speed: 145,
    moving: false
  },
  "running-right": {
    label: "向右运球",
    copy: "网页预览会让它横向跑动；桌宠安装后播放的是这组跑动帧。",
    frames: 8,
    speed: 100,
    moving: true,
    direction: 1
  },
  "running-left": {
    label: "向左运球",
    copy: "反向运球帧，用来表现左右移动时的身体方向。",
    frames: 8,
    speed: 100,
    moving: true,
    direction: -1
  },
  waiting: {
    label: "等待中",
    copy: "停在原地等 Codex 下一步响应。",
    frames: 6,
    speed: 170,
    moving: false
  },
  failed: {
    label: "失败沮丧",
    copy: "动作变慢、表情变委屈，用在任务失败或被打断时。",
    frames: 8,
    speed: 135,
    moving: false
  },
  review: {
    label: "认真 review",
    copy: "眼神更专注，适合代码检查、阅读和确认状态。",
    frames: 6,
    speed: 150,
    moving: false
  },
  running: {
    label: "忙碌运球",
    copy: "任务进行中时的小循环，像边处理边拍球。",
    frames: 6,
    speed: 110,
    moving: false
  }
};

const petFrame = document.querySelector("#pet-frame");
const stage = document.querySelector("#stage");
const title = document.querySelector("#state-title");
const copy = document.querySelector("#state-copy");
const buttons = [...document.querySelectorAll(".state-button")];

let activeState = "running-right";
let frameIndex = 0;
let lastFrameTime = 0;
let x = 0;
let direction = 1;

function framePath(state, index) {
  return `/frames/${state}/${String(index).padStart(2, "0")}.png`;
}

function setActiveState(nextState) {
  activeState = nextState;
  frameIndex = 0;
  lastFrameTime = 0;

  const config = states[activeState];
  direction = config.direction || direction || 1;
  title.textContent = config.label;
  copy.textContent = config.copy;
  petFrame.src = framePath(activeState, frameIndex);

  buttons.forEach((button) => {
    const pressed = button.dataset.state === nextState;
    button.setAttribute("aria-pressed", String(pressed));
  });
}

function updateMotion(delta) {
  const config = states[activeState];
  if (!config.moving) {
    x += (0 - x) * 0.07;
    const bob = Math.sin(performance.now() / 180) * 2;
    petFrame.style.transform = `translate3d(calc(-50% + ${x}px), ${bob}px, 0)`;
    return;
  }

  const maxTravel = Math.min(96, Math.max(32, stage.clientWidth * 0.1));
  x += direction * delta * 0.2;

  if (x > maxTravel) {
    direction = -1;
    activeState = "running-left";
    title.textContent = states[activeState].label;
    copy.textContent = states[activeState].copy;
  } else if (x < -maxTravel) {
    direction = 1;
    activeState = "running-right";
    title.textContent = states[activeState].label;
    copy.textContent = states[activeState].copy;
  }

  const lift = Math.sin(performance.now() / 70) * 4;
  petFrame.style.transform = `translate3d(calc(-50% + ${x}px), ${lift}px, 0)`;
}

function loop(now) {
  const config = states[activeState];
  const delta = Math.min(34, now - (loop.lastTime || now));
  loop.lastTime = now;

  if (now - lastFrameTime > config.speed) {
    frameIndex = (frameIndex + 1) % config.frames;
    petFrame.src = framePath(activeState, frameIndex);
    lastFrameTime = now;
  }

  updateMotion(delta);
  requestAnimationFrame(loop);
}

buttons.forEach((button) => {
  button.addEventListener("click", () => setActiveState(button.dataset.state));
});

setActiveState(activeState);
requestAnimationFrame(loop);
