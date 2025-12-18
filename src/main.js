import './style.css';

// ===== CONFIGURATION =====
const CONFIG = {
  cardImageCount: 6,
  snowflakeCount: 150,
  snowflakeBaseCount: 50,
  audioPath: '/mp3/Little_Drummer_Boy.mp3',
  messagesPath: '/data/messages.json'
};

// ===== STATE =====
const state = {
  isFlipped: false,
  isAudioEnabled: true,
  isSnowing: false,
  messages: [],
  currentMessage: '',
  currentImage: 1,
  snowIntensity: 0
};

// ===== AUDIO CONTROLLER =====
class AudioController {
  constructor(audioPath) {
    this.audio = new Audio(audioPath);
    this.audio.loop = true;
    this.audio.volume = 0.5;
    this.isPlaying = false;
    this.isMuted = false;
    this.previousVolume = 0.5;
  }

  async play() {
    try {
      await this.audio.play();
      this.isPlaying = true;
      this.updateUI();
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }

  pause() {
    this.audio.pause();
    this.isPlaying = false;
    this.updateUI();
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  setVolume(value) {
    this.audio.volume = value;
    if (value > 0) {
      this.previousVolume = value;
      this.isMuted = false;
    }
    this.updateUI();
  }

  toggleMute() {
    if (this.isMuted) {
      this.audio.volume = this.previousVolume;
      this.isMuted = false;
    } else {
      this.previousVolume = this.audio.volume || 0.5;
      this.audio.volume = 0;
      this.isMuted = true;
    }
    this.updateUI();
  }

  updateUI() {
    const playIcon = document.getElementById('playIcon');
    const pauseIcon = document.getElementById('pauseIcon');
    const volumeIcon = document.getElementById('volumeIcon');
    const mutedIcon = document.getElementById('mutedIcon');
    const volumeSlider = document.getElementById('volumeSlider');

    // Update play/pause icons
    if (playIcon && pauseIcon) {
      playIcon.classList.toggle('hidden', this.isPlaying);
      pauseIcon.classList.toggle('hidden', !this.isPlaying);
    }

    // Update volume/mute icons
    if (volumeIcon && mutedIcon) {
      volumeIcon.classList.toggle('hidden', this.isMuted);
      mutedIcon.classList.toggle('hidden', !this.isMuted);
    }

    // Update volume slider
    if (volumeSlider) {
      volumeSlider.value = this.isMuted ? 0 : this.audio.volume * 100;
    }
  }
}

// ===== SNOWFLAKE CLASS =====
class Snowflake {
  constructor(canvas) {
    this.canvas = canvas;
    this.reset();
  }

  reset() {
    this.x = Math.random() * this.canvas.width;
    this.y = Math.random() * -this.canvas.height;
    this.size = Math.random() * 4 + 1;
    this.speed = Math.random() * 2 + 0.5;
    this.wind = Math.random() * 0.5 - 0.25;
    this.opacity = Math.random() * 0.6 + 0.4;
    this.drift = Math.random() * 2 - 1;
    this.driftSpeed = Math.random() * 0.02 + 0.01;
    this.angle = Math.random() * Math.PI * 2;
  }

  update(intensity = 1) {
    this.y += this.speed * intensity;
    this.angle += this.driftSpeed;
    this.x += this.wind + Math.sin(this.angle) * this.drift;

    if (this.y > this.canvas.height || this.x < -50 || this.x > this.canvas.width + 50) {
      this.reset();
      this.y = -10;
    }
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
    ctx.fill();

    if (this.size > 2) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 0.2})`;
      ctx.fill();
    }
  }
}

// ===== SNOWFALL SYSTEM =====
class SnowfallSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.snowflakes = [];
    this.isActive = false;
    this.intensity = 0.3;
    this.targetIntensity = 0.3;
    this.animationFrame = null;

    this.resize();
    this.init();

    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  init() {
    for (let i = 0; i < CONFIG.snowflakeBaseCount; i++) {
      this.snowflakes.push(new Snowflake(this.canvas));
    }
    this.start();
  }

  setIntensity(value) {
    this.targetIntensity = Math.max(0.3, Math.min(2, value));

    const targetCount = Math.floor(CONFIG.snowflakeBaseCount + (CONFIG.snowflakeCount - CONFIG.snowflakeBaseCount) * (value - 0.3) / 1.7);

    while (this.snowflakes.length < targetCount) {
      const flake = new Snowflake(this.canvas);
      flake.y = Math.random() * this.canvas.height;
      this.snowflakes.push(flake);
    }
  }

  start() {
    if (this.isActive) return;
    this.isActive = true;
    this.animate();
  }

  stop() {
    this.isActive = false;
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
  }

  animate() {
    if (!this.isActive) return;

    this.intensity += (this.targetIntensity - this.intensity) * 0.05;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    const activeCount = Math.floor(this.snowflakes.length * Math.min(1, this.intensity / 0.5));
    for (let i = 0; i < activeCount; i++) {
      this.snowflakes[i].update(this.intensity);
      this.snowflakes[i].draw(this.ctx);
    }

    this.animationFrame = requestAnimationFrame(() => this.animate());
  }
}

// ===== UTILITY FUNCTIONS =====
async function loadMessages() {
  try {
    const response = await fetch(CONFIG.messagesPath);
    const data = await response.json();
    state.messages = data.messages;
    return true;
  } catch (error) {
    console.error('Failed to load messages:', error);
    state.messages = ['Fijne Kerstdagen en een Gelukkig Nieuwjaar!'];
    return false;
  }
}

function getRandomMessage() {
  const index = Math.floor(Math.random() * state.messages.length);
  return state.messages[index];
}

function getRandomCardImage() {
  const num = Math.floor(Math.random() * CONFIG.cardImageCount) + 1;
  return `/images/kaart_${num}.webp`;
}

function updateCardContent() {
  const cardImage = document.getElementById('cardImage');
  const cardMessage = document.getElementById('cardMessage');

  state.currentMessage = getRandomMessage();
  state.currentImage = getRandomCardImage();

  cardImage.src = state.currentImage;
  cardMessage.textContent = state.currentMessage;
}

// ===== MAIN INITIALIZATION =====
async function init() {
  // Load messages
  await loadMessages();

  // Initialize components
  const audioController = new AudioController(CONFIG.audioPath);
  const snowfall = new SnowfallSystem('snowCanvas');

  // Get DOM elements
  const card = document.getElementById('card');
  const cardContainer = card.parentElement;
  const playPauseBtn = document.getElementById('playPauseBtn');
  const muteBtn = document.getElementById('muteBtn');
  const volumeSlider = document.getElementById('volumeSlider');

  // Set initial card content
  updateCardContent();

  // Start playing music immediately (will require user interaction due to browser policies)
  // We'll attempt to play and handle the autoplay restriction gracefully
  document.addEventListener('click', function startAudio() {
    audioController.play();
    snowfall.setIntensity(1);
    document.removeEventListener('click', startAudio);
  }, { once: true });

  // Audio control event listeners
  playPauseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    audioController.toggle();
  });

  muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    audioController.toggleMute();
  });

  volumeSlider.addEventListener('input', (e) => {
    e.stopPropagation();
    const value = e.target.value / 100;
    audioController.setVolume(value);
  });

  // Prevent slider from triggering card click
  volumeSlider.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  // Card hover handlers
  cardContainer.addEventListener('mouseenter', () => {
    state.isFlipped = true;
    snowfall.setIntensity(2);
  });

  cardContainer.addEventListener('mouseleave', () => {
    state.isFlipped = false;
    snowfall.setIntensity(1);
  });

  // Touch support for mobile
  cardContainer.addEventListener('touchstart', (e) => {
    e.preventDefault();
    card.classList.toggle('flipped');

    if (card.classList.contains('flipped')) {
      snowfall.setIntensity(2);
    } else {
      snowfall.setIntensity(1);
    }
  });

  // Click on card to change message and image
  cardContainer.addEventListener('click', () => {
    updateCardContent();
  });

  // Preload images
  for (let i = 1; i <= CONFIG.cardImageCount; i++) {
    const img = new Image();
    img.src = `/images/kaart_${i}.webp`;
  }

  console.log('Kerstkaart initialized! Fijne Feestdagen!');
}

// Start the application
init();
