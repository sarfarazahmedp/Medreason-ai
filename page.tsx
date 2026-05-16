@import url("https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&display=swap");
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --color-cream: #f7f4ef;
  --color-card: #fffefb;
  --color-sage-500: #147860;
  --color-sage-600: #0d5c47;
}

* {
  box-sizing: border-box;
}

html,
body {
  background-color: var(--color-cream);
  font-family: "Geist", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 3px;
}
::-webkit-scrollbar-thumb {
  background: #d4cfc7;
  border-radius: 99px;
}
::-webkit-scrollbar-track {
  background: transparent;
}

/* Typing dots */
.dot-1 {
  animation: blink 1.2s 0s infinite;
}
.dot-2 {
  animation: blink 1.2s 0.2s infinite;
}
.dot-3 {
  animation: blink 1.2s 0.4s infinite;
}

@keyframes blink {
  0%,
  100% {
    opacity: 0.3;
    transform: scale(0.8);
  }
  50% {
    opacity: 1;
    transform: scale(1.1);
  }
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulseRing {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(20, 120, 96, 0.3);
  }
  50% {
    box-shadow: 0 0 0 7px rgba(20, 120, 96, 0);
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-up {
  animation: fadeUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.message-enter {
  animation: slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.pulse-ring {
  animation: pulseRing 2s infinite;
}

.teal-gradient {
  background: linear-gradient(135deg, #147860 0%, #0d5c47 100%);
}

.card-bg {
  background: var(--color-card);
}

textarea:focus {
  outline: none;
}

textarea::placeholder {
  color: #a09890;
}
