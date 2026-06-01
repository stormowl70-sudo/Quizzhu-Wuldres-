import React, { useState, useEffect, useRef } from 'react';
import { Play, PenTool, Swords, Clock, BrainCircuit, PackageOpen, ChevronLeft, Zap, Target } from 'lucide-react';

// --- BALANCED HIGH-QUALITY VECTOR ASSETS ---
// Optimized gradients and sharp vector paths for beautiful 2.5D sprites with instant rendering.
const SVGS = {
  daikaijuu: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="kaiju3DSkin" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#475569" />
        <stop offset="100%" stop-color="#0f172a" />
      </radialGradient>
      <linearGradient id="bioEnergy" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f43f5e" />
        <stop offset="100%" stop-color="#8b5cf6" />
      </linearGradient>
    </defs>
    
    <!-- Tail -->
    <path d="M 50 80 Q 15 98 5 65 Q 25 85 50 75" fill="url(#kaiju3DSkin)" stroke="url(#bioEnergy)" stroke-width="2" />
    <path d="M 45 78 Q 22 88 12 70" fill="none" stroke="#f43f5e" stroke-width="1" />

    <!-- Cybernetic Legs -->
    <path d="M 38 68 L 22 95 L 44 95 Z" fill="url(#kaiju3DSkin)" stroke="#334155" />
    <path d="M 62 68 L 56 95 L 78 95 Z" fill="url(#kaiju3DSkin)" stroke="#334155" />

    <!-- Claws -->
    <polygon points="19,95 22,90 25,95" fill="#f8fafc" />
    <polygon points="28,95 31,90 34,95" fill="#f8fafc" />
    <polygon points="66,95 69,90 72,95" fill="#f8fafc" />
    <polygon points="75,95 78,90 81,95" fill="#f8fafc" />

    <!-- Main Torso -->
    <path d="M 50 20 C 12 20 25 80 50 80 C 75 80 88 20 50 20" fill="url(#kaiju3DSkin)"/>
    
    <!-- Radiant core veins -->
    <path d="M 46 32 Q 50 55 40 72" fill="none" stroke="url(#bioEnergy)" stroke-width="2" />
    <path d="M 54 32 Q 50 55 60 72" fill="none" stroke="url(#bioEnergy)" stroke-width="2" />

    <!-- Spine Spikes -->
    <path d="M 46 22 L 32 8 L 48 26 Z" fill="url(#bioEnergy)" />
    <path d="M 54 22 L 68 8 L 52 26 Z" fill="url(#bioEnergy)" />
    <path d="M 40 40 L 18 30 L 44 46 Z" fill="url(#bioEnergy)" />
    <path d="M 60 40 L 82 30 L 56 46 Z" fill="url(#bioEnergy)" />

    <!-- Head -->
    <path d="M 45 35 Q 22 15 40 6 Q 50 0 60 6 Q 78 15 55 35 Z" fill="url(#kaiju3DSkin)" stroke="#334155" />
    <!-- Visor Eyes -->
    <ellipse cx="42" cy="15" rx="4" ry="2" fill="#ff007f" />
    <ellipse cx="58" cy="15" rx="4" ry="2" fill="#ff007f" />
    <!-- Teeth -->
    <path d="M 40 25 L 43 21 L 46 25 L 49 21 L 52 25 L 55 21 L 58 25" fill="none" stroke="#fff" stroke-width="1.5"/>
  </svg>`,
  
  supersoldier: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="titanArmor" cx="40%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#cbd5e1" />
        <stop offset="100%" stop-color="#1e293b" />
      </radialGradient>
      <linearGradient id="neonTeal" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#2dd4bf" />
        <stop offset="100%" stop-color="#06b6d4" />
      </linearGradient>
    </defs>

    <!-- Nazca Emblem Cloak -->
    <path d="M 30 40 L 12 90 L 88 90 L 70 40 Z" fill="#1e3a8a" stroke="#3b82f6" stroke-width="1" />
    <path d="M 22 52 L 35 78 L 48 52" fill="none" stroke="url(#neonTeal)" stroke-width="1.5" />
    <path d="M 78 52 L 65 78 L 52 52" fill="none" stroke="url(#neonTeal)" stroke-width="1.5" />

    <!-- Legs -->
    <rect x="36" y="70" width="12" height="25" fill="url(#titanArmor)" rx="4" stroke="#020617" />
    <rect x="52" y="70" width="12" height="25" fill="url(#titanArmor)" rx="4" stroke="#020617" />
    <circle cx="42" cy="75" r="5" fill="#64748b" />
    <circle cx="58" cy="75" r="5" fill="#64748b" />

    <!-- Chestplate -->
    <path d="M 32 35 L 68 35 L 62 72 L 38 72 Z" fill="url(#titanArmor)" stroke="#020617" stroke-width="1" />
    <path d="M 40 40 L 60 40 L 55 60 L 45 60 Z" fill="#0f172a" stroke="#1e293b" />
    <path d="M 43 43 Q 50 56 57 43" fill="none" stroke="url(#neonTeal)" stroke-width="2" />

    <!-- Missile Pod -->
    <rect x="68" y="28" width="14" height="14" fill="#334155" rx="3" stroke="#020617" />
    <circle cx="73" cy="35" r="2" fill="#ef4444" />
    <circle cx="79" cy="35" r="2" fill="#ef4444" />

    <!-- Arms -->
    <rect x="20" y="42" width="13" height="30" fill="url(#titanArmor)" rx="5" transform="rotate(25 20 42)"/>
    <rect x="67" y="42" width="13" height="30" fill="url(#titanArmor)" rx="5" transform="rotate(-25 67 42)"/>

    <!-- Plasma Rifle -->
    <path d="M 70 52 L 100 52 L 100 45 L 70 47 Z" fill="#020617"/>
    <rect x="82" y="43" width="12" height="4" fill="#2dd4bf" />

    <!-- Helmet -->
    <ellipse cx="50" cy="24" rx="17" ry="20" fill="url(#titanArmor)" stroke="#020617" />
    <path d="M 36 19 Q 50 29 64 19 Q 50 13 36 19 Z" fill="url(#neonTeal)" />
  </svg>`,

  masutashefu: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="cloth3D" cx="50%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="#cbd5e1" />
      </radialGradient>
      <linearGradient id="crimsonApron" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f87171" />
        <stop offset="100%" stop-color="#7f1d1d" />
      </linearGradient>
      <linearGradient id="liquidSteel" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f8fafc" />
        <stop offset="100%" stop-color="#475569" />
      </linearGradient>
    </defs>

    <!-- Legs -->
    <rect x="40" y="72" width="8" height="23" fill="#1e293b" rx="2" />
    <rect x="52" y="72" width="8" height="23" fill="#1e293b" rx="2" />

    <!-- Body / Apron -->
    <ellipse cx="50" cy="56" rx="23" ry="25" fill="url(#cloth3D)" />
    <path d="M 32 50 L 68 50 L 62 82 L 38 82 Z" fill="url(#crimsonApron)" stroke="#7f1d1d" />
    <rect x="36" y="76" width="28" height="4" fill="#451a03" rx="1" />

    <!-- Arms -->
    <rect x="22" y="45" width="14" height="25" fill="url(#cloth3D)" rx="6" transform="rotate(35 22 45)" />
    <rect x="64" y="45" width="14" height="25" fill="url(#cloth3D)" rx="6" transform="rotate(-35 64 45)" />

    <!-- Cleaver -->
    <path d="M 76 36 L 98 36 L 98 72 L 76 66 Z" fill="url(#liquidSteel)" stroke="#334155" />
    <line x1="78" y1="42" x2="96" y2="42" stroke="#38b2ac" stroke-width="1.5" />
    <rect x="71" y="47" width="5" height="16" fill="#270c01" rx="1.5" />

    <!-- Face -->
    <circle cx="50" cy="30" r="15" fill="#ffedd5" />
    
    <!-- Hat -->
    <path d="M 32 23 C 26 6 36 -4 50 1 C 64 -4 74 6 68 23 Z" fill="url(#cloth3D)" />
    <path d="M 28 17 C 20 12 30 0 41 10 Z" fill="url(#cloth3D)" />
    <path d="M 72 17 C 80 12 70 0 59 10 Z" fill="url(#cloth3D)" />
    <rect x="35" y="20" width="30" height="4.5" fill="#ca8a04" rx="1" />

    <!-- Mustache -->
    <path d="M 42 27 Q 45 24 48 27" fill="none" stroke="#1e293b" stroke-width="2" />
    <path d="M 52 27 Q 55 24 58 27" fill="none" stroke="#1e293b" stroke-width="2" />
    <path d="M 34 30 C 40 30 45 26 50 30 C 55 26 60 30 66 30 C 61 36 39 36 34 30" fill="#0f172a" />
  </svg>`,

  sonicsmash: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="speedsuit" cx="50%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#3b82f6" />
        <stop offset="100%" stop-color="#172554" />
      </radialGradient>
      <linearGradient id="sonicGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fef08a" />
        <stop offset="100%" stop-color="#f97316" />
      </linearGradient>
    </defs>
    <!-- Energy Halo -->
    <circle cx="50" cy="46" r="42" fill="none" stroke="url(#sonicGold)" stroke-width="2" opacity="0.6" />

    <!-- Legs -->
    <path d="M 38 60 L 30 92 L 44 92 Z" fill="url(#speedsuit)"/>
    <path d="M 62 60 L 54 92 L 68 92 Z" fill="url(#speedsuit)"/>
    <path d="M 29 88 L 45 88 L 45 96 L 26 96 Z" fill="#ef4444" stroke="#fff" stroke-width="1" />
    <path d="M 53 88 L 69 88 L 69 96 L 50 96 Z" fill="#ef4444" stroke="#fff" stroke-width="1" />

    <!-- Torso -->
    <ellipse cx="50" cy="47" rx="17" ry="22" fill="url(#speedsuit)"/>
    <polygon points="50,33 55,45 47,45 53,57 45,57 50,33" fill="#facc15" />

    <!-- Gauntlets -->
    <path d="M 33 37 L 16 58 L 22 64 L 39 43 Z" fill="url(#speedsuit)"/>
    <path d="M 67 37 L 84 58 L 78 64 L 61 43 Z" fill="url(#speedsuit)"/>
    <circle cx="12" cy="62" r="11" fill="#ffffff" stroke="#facc15" stroke-width="2" />
    <circle cx="88" cy="62" r="11" fill="#ffffff" stroke="#facc15" stroke-width="2" />

    <!-- Head & Hair -->
    <circle cx="50" cy="23" r="13" fill="#ffedd5"/>
    <path d="M 37 23 L 26 6 L 41 12 L 44 -4 L 52 10 L 62 1 L 59 15 L 73 11 L 63 23 Z" fill="url(#sonicGold)" />
  </svg>`,

  piraking: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="piraDarkBlue" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#2563eb" />
        <stop offset="100%" stop-color="#091e3a" />
      </linearGradient>
      <linearGradient id="piraGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffe066" />
        <stop offset="100%" stop-color="#b45309" />
      </linearGradient>
      <linearGradient id="piraCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f87171" />
        <stop offset="100%" stop-color="#7f1d1d" />
      </linearGradient>
      <linearGradient id="piraMetal" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#e2e8f0" />
        <stop offset="100%" stop-color="#334155" />
      </linearGradient>
    </defs>
    
    <!-- Royal Draped Pirate Coat -->
    <path d="M 15 50 Q 5 110 30 110 Q 60 110 60 70 M 105 50 Q 115 110 90 110 Q 60 110 60 70" fill="url(#piraCrimson)" stroke="url(#piraGold)" stroke-width="2"/>
    
    <!-- Legs -->
    <rect x="39" y="80" width="13" height="35" rx="4" fill="url(#piraMetal)" stroke="#000" stroke-width="1"/>
    <rect x="67" y="80" width="13" height="35" rx="4" fill="url(#piraMetal)" stroke="#000" stroke-width="1"/>
    <rect x="35" y="95" width="21" height="21" rx="5" fill="url(#piraGold)" stroke="#9a3412" />
    <rect x="63" y="95" width="21" height="21" rx="5" fill="url(#piraGold)" stroke="#9a3412" />

    <!-- Torso -->
    <path d="M 33 45 L 87 45 L 77 85 L 43 85 Z" fill="url(#piraDarkBlue)" stroke="url(#piraGold)" stroke-width="2" />
    <circle cx="60" cy="65" r="14" fill="#020617" stroke="url(#piraGold)" stroke-width="1.5" />
    <polygon points="60,54 70,69 50,69" fill="#06b6d4" />

    <!-- Shoulders -->
    <circle cx="26" cy="50" r="11" fill="url(#piraGold)" stroke="#020617" />
    <circle cx="94" cy="50" r="11" fill="url(#piraGold)" stroke="#020617" />
    <rect x="20" y="58" width="12" height="30" rx="4" fill="url(#piraMetal)" transform="rotate(15 20 58)" />
    <rect x="87" y="58" width="12" height="30" rx="4" fill="url(#piraMetal)" transform="rotate(-15 87 58)" />

    <!-- Visor Helmet -->
    <rect x="44" y="21" width="32" height="25" rx="6" fill="url(#piraMetal)" stroke="#020617" stroke-width="1" />
    <rect x="48" y="28" width="24" height="8" rx="2" fill="#020617" />
    <rect x="51" y="29" width="8" height="6" fill="#00ffff" />
    <rect x="61" y="29" width="8" height="6" fill="#00ffff" />
    <line x1="59" y1="23" x2="71" y2="39" stroke="#ef4444" stroke-width="2.5" />

    <!-- General Hat -->
    <path d="M 26 25 L 94 25 L 78 9 L 42 9 Z" fill="url(#piraCrimson)" stroke="url(#piraGold)" stroke-width="2" />
    <path d="M 42 9 L 78 9 L 60 -5 Z" fill="url(#piraDarkBlue)" stroke="url(#piraGold)" stroke-width="1.5" />
    <circle cx="60" cy="13" r="5" fill="url(#piraGold)" />
  </svg>`,

  bahamut: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bahDarkBlue" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#312e81" />
        <stop offset="100%" stop-color="#020617" />
      </linearGradient>
      <linearGradient id="bahGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fef08a" />
        <stop offset="100%" stop-color="#ca8a04" />
      </linearGradient>
      <linearGradient id="bahElectric" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#93c5fd" />
        <stop offset="100%" stop-color="#1d4ed8" />
      </linearGradient>
    </defs>

    <!-- Wings -->
    <g>
      <path d="M 35 45 C 5 10 -25 30 5 85 C 15 95 35 75 35 45 Z" fill="url(#bahElectric)" opacity="0.85"/>
      <path d="M 30 50 C 10 25 -5 40 12 78 Z" fill="#e0f2fe" opacity="0.9"/>
      <line x1="33" y1="46" x2="6" y2="75" stroke="#ffffff" stroke-width="2" />
      <path d="M 85 45 C 115 10 145 30 115 85 C 105 95 85 75 85 45 Z" fill="url(#bahElectric)" opacity="0.85"/>
      <path d="M 90 50 C 110 25 125 40 108 78 Z" fill="#e0f2fe" opacity="0.9"/>
      <line x1="87" y1="46" x2="114" y2="75" stroke="#ffffff" stroke-width="2" />
    </g>

    <!-- Tail -->
    <path d="M 60 85 Q 90 122 118 112 Q 92 100 60 90" fill="url(#bahDarkBlue)" stroke="#3b82f6" stroke-width="1.5" />
    <circle cx="106" cy="112" r="4" fill="url(#bahGold)" />

    <!-- Legs -->
    <rect x="38" y="80" width="18" height="32" rx="5" fill="url(#bahDarkBlue)" stroke="#1e293b" />
    <rect x="64" y="80" width="18" height="32" rx="5" fill="url(#bahDarkBlue)" stroke="#1e293b" />
    <!-- Claws -->
    <polygon points="34,112 42,112 38,120" fill="url(#bahGold)" />
    <polygon points="44,112 52,112 48,120" fill="url(#bahGold)" />
    <polygon points="62,112 70,112 66,120" fill="url(#bahGold)" />
    <polygon points="72,112 80,112 76,120" fill="url(#bahGold)" />

    <!-- Torso -->
    <path d="M 30 40 L 90 40 L 78 85 L 42 85 Z" fill="url(#bahDarkBlue)" stroke="#3b82f6" stroke-width="2"/>

    <!-- Oni Mask -->
    <g transform="translate(42, 44)">
      <rect x="0" y="5" width="36" height="26" rx="6" fill="#dc2626" stroke="#020617" stroke-width="1.5" />
      <path d="M 6 22 L 30 22" stroke="#fff" stroke-width="1.5" />
      <polygon points="10,22 12,28 14,22" fill="#fff" />
      <polygon points="22,22 24,28 26,22" fill="#fff" />
      <path d="M 2 -4 Q 8 2 8 8 L 0 8 Z" fill="url(#bahGold)" stroke="#000" />
      <path d="M 34 -4 Q 28 2 28 8 L 36 8 Z" fill="url(#bahGold)" stroke="#000" />
      <circle cx="10" cy="13" r="4.5" fill="#fef08a" />
      <circle cx="26" cy="13" r="4.5" fill="#fef08a" />
    </g>

    <!-- Shoulders -->
    <circle cx="26" cy="45" r="11" fill="url(#bahDarkBlue)" />
    <circle cx="94" cy="45" r="11" fill="url(#bahDarkBlue)" />
    <rect x="18" y="52" width="14" height="32" rx="4" fill="url(#bahDarkBlue)" transform="rotate(12 18 52)" />
    <rect x="88" y="52" width="14" height="32" rx="4" fill="url(#bahDarkBlue)" transform="rotate(-12 88 52)" />
    <circle cx="19" cy="76" r="5" fill="#60a5fa" />
    <circle cx="101" cy="76" r="5" fill="#60a5fa" />

    <!-- Head -->
    <rect x="46" y="14" width="28" height="26" rx="5" fill="url(#bahDarkBlue)" stroke="#1d4ed8" stroke-width="1.5" />
    <path d="M 60 -1 L 68 15 L 52 15 Z" fill="url(#bahGold)" stroke="#ca8a04" />
    <polygon points="51,23 69,23 60,29" fill="#60a5fa" />
  </svg>`,

  alien_dog: `<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dogMetal" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#475569" />
        <stop offset="100%" stop-color="#0f172a" />
      </linearGradient>
      <linearGradient id="dogGlow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#2dd4bf" />
        <stop offset="100%" stop-color="#0d9488" />
      </linearGradient>
    </defs>
    
    <path d="M 20 30 Q 5 15 0 25" fill="none" stroke="url(#dogGlow)" stroke-width="3" stroke-linecap="round"/>
    
    <!-- Legs -->
    <rect x="23" y="32" width="7" height="22" rx="3" fill="url(#dogMetal)" transform="rotate(15 23 32)" />
    <rect x="41" y="32" width="7" height="22" rx="3" fill="url(#dogMetal)" transform="rotate(-15 41 32)" />
    <rect x="54" y="32" width="7" height="22" rx="3" fill="url(#dogMetal)" transform="rotate(10 54 32)" />
    <rect x="69" y="32" width="7" height="22" rx="3" fill="url(#dogMetal)" transform="rotate(-10 69 32)" />

    <!-- Torso -->
    <path d="M 18 28 C 28 16, 68 16, 78 28 C 68 40, 28 40, 18 28 Z" fill="url(#dogMetal)" stroke="#0f172a" stroke-width="1.5" />
    <path d="M 28 25 Q 48 35 68 25" fill="none" stroke="url(#dogGlow)" stroke-width="2" />

    <polygon points="34,20 38,11 42,20" fill="url(#dogGlow)" />
    <polygon points="46,19 49,10 52,19" fill="url(#dogGlow)" />
    <polygon points="58,20 61,11 64,20" fill="url(#dogGlow)" />

    <!-- Head -->
    <path d="M 72 25 C 81 14, 94 17, 91 28 C 85 35, 72 32, 72 25 Z" fill="url(#dogMetal)" stroke="#0f172a" />
    <ellipse cx="81" cy="22" rx="5" ry="2" fill="#2dd4bf" />
    <ellipse cx="87" cy="25" rx="3" ry="1.5" fill="#2dd4bf" />
  </svg>`
};

const CHARACTERS = [
  {
    id: 'daikaijuu',
    name: 'Daikaijuu',
    desc: 'A mix between Giffard Revi, Shin Godzilla, and Gigantamax. King of monsters.',
    color: 'from-purple-900 to-red-900',
    svg: SVGS.daikaijuu,
    stats: { hp: 1500, speed: 3.5, atk: 40 },
    moves: {
      lclick: 'Claw Slash', rclick: 'Tail Beam',
      z: 'Radiation Remix (Shin Form)', x: 'Dai-Max Wrecking Fall', c: 'Dai-Max Radiothunder', v: 'Volcanic Roar',
      overbreak: 'Dai-Genkai-Max: King of The Monsters'
    }
  },
  {
    id: 'supersoldier',
    name: 'Supersoldier',
    desc: 'An aesthetic mix between Alien, Nazca, and Monster-Hunter.',
    color: 'from-blue-900 to-teal-900',
    svg: SVGS.supersoldier,
    stats: { hp: 1000, speed: 5.5, atk: 25 },
    moves: {
      lclick: 'Silver Bullet Shot', rclick: 'Plasma Blast Grenade',
      z: 'Hydra Blood Crossbow Arrow', x: 'Nazca Rush', c: 'Cryofrozen Clone', v: 'Alien Hunting Dog',
      overbreak: 'Nazca-Class Jet'
    }
  },
  {
    id: 'masutashefu',
    name: 'Masutashefu',
    desc: 'Inspired by iconic Chefs. Uses crazy dishes and a very sharp Chinese Cleaver.',
    color: 'from-red-800 to-orange-700',
    svg: SVGS.masutashefu,
    stats: { hp: 1200, speed: 4.5, atk: 35 },
    moves: {
      lclick: 'Chinese Cleaver', rclick: 'Whetrod Sharpen',
      z: 'Import/Cook', x: 'Serve Dish', c: 'Perfecting', v: 'Vigor Vinegar Blast',
      overbreak: 'Best Ingredient Dish'
    }
  },
  {
    id: 'sonicsmash',
    name: 'Sonic Smash',
    desc: 'Combining sound, speed, and force. High torque brawler.',
    color: 'from-blue-600 to-yellow-500',
    svg: SVGS.sonicsmash,
    stats: { hp: 900, speed: 8.5, atk: 20 },
    moves: {
      lclick: 'Jab', rclick: 'Sonic Kick',
      z: 'Smash Thrust', x: 'Ground Scream', c: 'Maximum Engine', v: 'Velocity Shift (Warp)',
      overbreak: 'Shout of Warriors'
    }
  },
  {
    id: 'piraking',
    name: 'Mightiest Piraking',
    desc: 'Robotic king of the future. Wears a Royal Pirate Jacket and a Taiwanese General hat. Scarred visor-eye.',
    color: 'from-blue-900 via-yellow-900 to-red-950',
    svg: SVGS.piraking,
    stats: { hp: 1300, speed: 6.5, atk: 35 },
    locked: true,
    moves: {
      lclick: 'Cyber Cutlass', rclick: 'Laser Flintlock',
      z: 'Scimitar Finale (Freezing Lightning)', x: 'Flintlock Finale (Dark Inferno)', c: 'Pira-Pira Wave (Seven Elements)', v: 'Vanguard Anchor Hook',
      overbreak: 'HELL ON THE HIGHEES (Black Hole)'
    }
  },
  {
    id: 'bahamut',
    name: 'Millennium Bahamut',
    desc: 'Mythic Fusion Dragon. Heavy dark blue titan armor, glowing electric wings, and a fierce chest Oni plate.',
    color: 'from-indigo-950 via-slate-900 to-blue-900',
    svg: SVGS.bahamut,
    stats: { hp: 1600, speed: 5.8, atk: 45 },
    locked: true,
    moves: {
      lclick: 'Storming Slash', rclick: 'Crescent Lightning Sweep',
      z: 'Stalwart Storm (6 Phantom Beasts)', x: 'Apace Storming (Cheetah/Falcon)', c: 'Scientific Storming (Deluge/Drain)', v: 'Void Flame Burst',
      overbreak: 'Full Potential Storming (Dragon Legends)'
    }
  }
];

// --- MAIN APPLICATION COMPONENT ---
export default function App() {
  const [gameState, setGameState] = useState('menu'); // menu, roster, maker, quiz, action
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [unlockedPira, setUnlockedPira] = useState(false); // Mythical Pack unlock tracker (Piraking & Bahamut)
  const [preloadedAssets, setPreloadedAssets] = useState({});
  const [globalAssetsReady, setGlobalAssetsReady] = useState(false);

  const [quizzes, setQuizzes] = useState([
    { q: "15 * 4", a: "60" },
    { q: "144 / 12", a: "12" },
    { q: "7^2 + 1", a: "50" },
    { q: "8 * 8", a: "64" },
    { q: "100 / 4", a: "25" },
    { q: "9 * 6", a: "54" },
    { q: "5^3", a: "125" },
    { q: "20 * 5", a: "100" },
    { q: "81 / 9", a: "9" },
    { q: "13 * 3", a: "39" },
    { q: "4^3", a: "64" },
    { q: "60 / 5", a: "12" },
  ]);
  const [showInventory, setShowInventory] = useState(false);

  // Background Preloader for ultra-fast instant game load times!
  useEffect(() => {
    let loaded = 0;
    const toLoad = Object.keys(SVGS).length;
    const loadedAssets = {};

    Object.entries(SVGS).forEach(([key, svgStr]) => {
      const img = new Image();
      const formattedSvg = svgStr.replace('<svg', '<svg width="240" height="240"');
      const blob = new Blob([formattedSvg], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);

      img.onload = () => {
        loadedAssets[key] = img;
        loaded++;
        if (loaded === toLoad) {
          setPreloadedAssets(loadedAssets);
          setGlobalAssetsReady(true);
        }
      };
      img.src = url;
    });
  }, []);

  // Global 'I' key listener for inventory
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key.toLowerCase() === 'i' && gameState !== 'action') {
        setShowInventory(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-purple-500/30 overflow-hidden relative">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black z-0" />
      
      {/* Content Container */}
      <div className="relative z-10 w-full h-full min-h-screen flex flex-col">
        {/* Navigation / Header */}
        <header className="p-4 flex justify-between items-center border-b border-white/10 bg-black/50 backdrop-blur-md">
          <h1 className="text-2xl font-black bg-gradient-to-r from-blue-400 via-purple-500 to-rose-500 bg-clip-text text-transparent tracking-tighter">
            ULTIMATE OVERBREAK
          </h1>
          <div className="flex gap-4 items-center">
            <span className="text-sm text-slate-400 font-mono hidden sm:inline-block">
              Press 'I' for Inventory / Packs
            </span>
            {gameState !== 'menu' && gameState !== 'action' && (
              <button onClick={() => setGameState('menu')} className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all flex items-center gap-2">
                <ChevronLeft size={16}/> Back to Menu
              </button>
            )}
          </div>
        </header>

        {/* Game State Rendering */}
        <main className="flex-1 flex flex-col items-center justify-center p-6 relative">
          {gameState === 'menu' && (
            <MainMenu setGameState={setGameState} />
          )}
          {gameState === 'maker' && (
            <QuizMaker quizzes={quizzes} setQuizzes={setQuizzes} setGameState={setGameState} />
          )}
          {gameState === 'roster' && (
            <Roster 
              unlockedPira={unlockedPira}
              onSelect={(char) => { setSelectedCharacter(char); setGameState('quiz'); }} 
            />
          )}
          {gameState === 'quiz' && (
            <QuizPhase 
              quizzes={quizzes} 
              onComplete={() => setGameState('action')} 
            />
          )}
          {gameState === 'action' && selectedCharacter && (
            <ActionEngine 
              character={selectedCharacter} 
              preloadedAssets={preloadedAssets}
              assetsReady={globalAssetsReady}
              onExit={() => setGameState('menu')} 
            />
          )}
        </main>
      </div>

      {/* Inventory Overlay */}
      {showInventory && (
        <InventoryOverlay 
          unlockedPira={unlockedPira} 
          setUnlockedPira={setUnlockedPira} 
          onClose={() => setShowInventory(false)} 
        />
      )}
    </div>
  );
}

// --- SUB-COMPONENTS ---

function MainMenu({ setGameState }) {
  return (
    <div className="flex flex-col items-center gap-8 animate-in fade-in zoom-in duration-500">
      <div className="text-center space-y-4 max-w-2xl">
        <h2 className="text-6xl font-black tracking-tight drop-shadow-2xl text-white">
          ENTER THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-rose-500">FRAY</span>
        </h2>
        <p className="text-lg text-slate-400">
          Solve to evolve. Prove your intellect in the 12-Question Quiz Phase, then dominate the arena in a fully simulated 5-minute OverBreak combat instance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-3xl mt-8">
        <MenuCard 
          title="Jump In" 
          desc="Select your character, conquer the quiz, and enter the arena."
          icon={<Play size={32} />}
          onClick={() => setGameState('roster')}
          color="from-blue-600 to-indigo-600"
        />
        <MenuCard 
          title="Maker Page" 
          desc="Create custom math equations and quizzes for the entry phase."
          icon={<PenTool size={32} />}
          onClick={() => setGameState('maker')}
          color="from-purple-600 to-pink-600"
        />
      </div>
    </div>
  );
}

function MenuCard({ title, desc, icon, onClick, color }) {
  return (
    <button 
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl p-8 text-left transition-all hover:-translate-y-1 hover:shadow-2xl bg-gradient-to-br ${color} border border-white/20`}
    >
      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
      <div className="relative z-10">
        <div className="bg-white/20 w-16 h-16 rounded-xl flex items-center justify-center mb-6 backdrop-blur-sm">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
        <p className="text-white/80">{desc}</p>
      </div>
    </button>
  );
}

function QuizMaker({ quizzes, setQuizzes, setGameState }) {
  const [q, setQ] = useState('');
  const [a, setA] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if(q.trim() && a.trim()) {
      setQuizzes([...quizzes, { q, a }]);
      setQ(''); setA('');
    }
  };

  return (
    <div className="w-full max-w-4xl bg-slate-900/80 backdrop-blur border border-white/10 rounded-2xl p-8 shadow-2xl">
      <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
        <BrainCircuit size={40} className="text-purple-400" />
        <div>
          <h2 className="text-3xl font-bold">Quiz Maker</h2>
          <p className="text-slate-400">Design the trial to enter the arena.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <form onSubmit={handleAdd} className="space-y-4 bg-black/40 p-6 rounded-xl border border-white/5">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Equation / Question</label>
              <input 
                type="text" 
                value={q} 
                onChange={e => setQ(e.target.value)}
                placeholder="e.g. 25 * 4"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Answer</label>
              <input 
                type="text" 
                value={a} 
                onChange={e => setA(e.target.value)}
                placeholder="e.g. 100"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>
            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-lg transition-colors">
              Add to Pool
            </button>
          </form>
        </div>

        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
          <h3 className="font-semibold text-lg text-slate-200 mb-4 sticky top-0 bg-slate-900/90 pb-2 backdrop-blur">Current Pool ({quizzes.length})</h3>
          {quizzes.map((quiz, idx) => (
            <div key={idx} className="flex justify-between items-center bg-slate-800/50 p-4 rounded-lg border border-white/5">
              <span className="font-mono text-emerald-400">{quiz.q}</span>
              <span className="font-bold text-white bg-slate-950 px-3 py-1 rounded-md">{quiz.a}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Roster({ onSelect, unlockedPira }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="w-full max-w-7xl animate-in slide-in-from-bottom-8 duration-500">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-black mb-2 uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500">Select Character</h2>
        <p className="text-slate-400 font-mono text-sm">Roster Selection • Press 'I' to open packs if locked</p>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {CHARACTERS.map((char) => {
          const isLocked = char.locked && !unlockedPira;

          return (
            <div 
              key={char.id}
              onMouseEnter={() => setHovered(char)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => {
                if (isLocked) return;
                onSelect(char);
              }}
              className={`relative group cursor-pointer w-64 h-80 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                isLocked ? 'border-red-900/40 opacity-75' : hovered?.id === char.id ? 'border-white scale-105 shadow-[0_0_30px_rgba(255,255,255,0.2)]' : 'border-white/10 scale-100'
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-b ${char.color} opacity-40 group-hover:opacity-80 transition-opacity`} />
              
              {/* The SVG Render - Displaying the "Masterfully Done Sprite" */}
              <div className={`absolute inset-0 flex items-center justify-center p-4 drop-shadow-2xl transform group-hover:-translate-y-4 transition-transform duration-500 ${isLocked ? 'blur-sm grayscale' : ''}`}>
                 <div dangerouslySetInnerHTML={{__html: char.svg}} className="w-full h-full object-contain filter drop-shadow-[0_10px_10px_rgba(0,0,0,0.8)]" />
              </div>

              {isLocked && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center z-20">
                  <span className="text-xs font-mono uppercase text-yellow-500 border border-yellow-500/40 px-2 py-1 rounded bg-slate-950/90 mb-2">Mythic Pull</span>
                  <p className="text-xs text-slate-300">Unlock via "Mythical Pack" in inventory (Press I)</p>
                </div>
              )}

              <div className="absolute bottom-0 w-full p-4 bg-gradient-to-t from-black via-black/80 to-transparent z-10">
                <h3 className="text-2xl font-black text-white italic transform -skew-x-6">{char.name}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail Panel */}
      <div className="mt-12 min-h-[160px] bg-slate-900/60 rounded-2xl border border-white/10 p-6 backdrop-blur">
        {hovered ? (
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <h4 className="text-2xl font-bold mb-2 text-white flex items-center gap-2">
                {hovered.name}
                {hovered.locked && !unlockedPira && <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded border border-red-500/30">MYTHIC LOCKED</span>}
              </h4>
              <p className="text-slate-300 italic mb-4">{hovered.desc}</p>
              <div className="flex gap-4">
                <span className="bg-red-500/20 text-red-300 px-3 py-1 rounded text-sm border border-red-500/30">HP: {hovered.stats.hp}</span>
                <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded text-sm border border-blue-500/30">SPD: {hovered.stats.speed}</span>
                <span className="bg-orange-500/20 text-orange-300 px-3 py-1 rounded text-sm border border-orange-500/30">ATK: {hovered.stats.atk}</span>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <div className="text-slate-400">L/R Click: <span className="text-white block font-semibold">{hovered.moves.lclick} / {hovered.moves.rclick}</span></div>
              <div className="text-slate-400">Z Key: <span className="text-white block font-semibold">{hovered.moves.z}</span></div>
              <div className="text-slate-400">X Key: <span className="text-white block font-semibold">{hovered.moves.x}</span></div>
              <div className="text-slate-400">C Key: <span className="text-white block font-semibold">{hovered.moves.c}</span></div>
              <div className="text-slate-400">V Key: <span className="text-white block font-semibold">{hovered.moves.v}</span></div>
              <div className="text-purple-400 col-span-2 mt-2">OverBreak (Q): <span className="text-purple-200 block font-black uppercase">{hovered.moves.overbreak}</span></div>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-500 text-lg">
            Hover over a character to view their loadout.
          </div>
        )}
      </div>
    </div>
  );
}

function QuizPhase({ quizzes, onComplete }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const [localQuizzes, setLocalQuizzes] = useState([]);

  useEffect(() => {
    const shuffled = [...quizzes].sort(() => 0.5 - Math.random());
    setLocalQuizzes(shuffled.slice(0, Math.min(12, shuffled.length)));
  }, [quizzes]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === localQuizzes[currentIdx].a.trim()) {
      setError(false);
      setInput('');
      if (currentIdx + 1 >= localQuizzes.length) {
        onComplete();
      } else {
        setCurrentIdx(prev => prev + 1);
      }
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  if (localQuizzes.length === 0) return <div className="text-slate-400">Configuring trial sequence...</div>;

  const currentQ = localQuizzes[currentIdx];

  return (
    <div className="w-full max-w-md text-center animate-in zoom-in duration-300">
      <div className="bg-slate-900 border border-white/10 p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 h-2 bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500" style={{width: `${((currentIdx) / localQuizzes.length) * 100}%`}} />
        
        <BrainCircuit size={48} className="mx-auto text-purple-400 mb-6" />
        <h2 className="text-2xl font-bold mb-2">12-Step Calibration Trial</h2>
        <p className="text-slate-400 mb-8 font-mono text-xs">A perfect sequence is required to trigger OverBreak.</p>
        
        <div className={`text-4xl font-mono font-black mb-8 transition-transform ${error ? 'text-red-500 translate-x-2 -translate-x-2 animate-shake' : 'text-white'}`}>
          {currentQ.q} = ?
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" 
            autoFocus
            value={input}
            onChange={e => setInput(e.target.value)}
            className="w-full text-center text-3xl bg-black border-2 border-slate-700 rounded-xl p-4 text-white focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20"
            placeholder="Answer"
          />
          <button type="submit" className="w-full bg-white text-black font-black uppercase tracking-widest py-4 rounded-xl hover:bg-slate-200 transition-colors">
            Submit Calibration
          </button>
        </form>
        <div className="mt-6 text-sm text-slate-500 font-mono">
          Calibration Step {currentIdx + 1} of {localQuizzes.length}
        </div>
      </div>
    </div>
  );
}

function InventoryOverlay({ unlockedPira, setUnlockedPira, onClose }) {
  const [opening, setOpening] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleOpenMythical = () => {
    if (unlockedPira) {
      setSuccessMsg("All Mythical characters are already added to your roster!");
      return;
    }
    setOpening(true);
    setTimeout(() => {
      setUnlockedPira(true);
      setOpening(false);
      setSuccessMsg("🎉 ARCHIVES ACCESSED: Mightiest Piraking & Millennium Bahamut unlocked!");
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-white/20 w-full max-w-5xl h-[85vh] rounded-2xl flex flex-col overflow-hidden shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-white hover:text-red-400 bg-white/10 p-2 rounded-full z-10">
          Close (I)
        </button>
        
        <div className="p-8 border-b border-white/10 bg-black/40 flex items-center gap-4">
          <PackageOpen size={32} className="text-indigo-400"/>
          <div>
            <h2 className="text-3xl font-black">Packs & Roster Management</h2>
            <p className="text-xs text-slate-400">Unlock future legends with synthesized code packets.</p>
          </div>
        </div>

        <div className="flex-1 p-8 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Active Mythical Pack */}
          <div className="bg-gradient-to-br from-yellow-600/30 via-purple-900/30 to-slate-900 p-1 rounded-xl border border-yellow-500/30 relative overflow-hidden flex flex-col justify-between animate-pulse">
            <div className="p-6 text-center flex flex-col items-center">
              <div className="w-24 h-24 mb-4 bg-gradient-to-b from-yellow-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg relative">
                <Zap size={48} className="text-slate-950" />
              </div>
              <h3 className="font-black text-xl text-yellow-300">Mythical Dragon Pack</h3>
              <p className="text-xs text-slate-400 mt-2">Open to unlock: Mightiest Piraking and Millennium Maelstroming Bahamut.</p>
              
              {successMsg && (
                <div className="mt-4 p-2 bg-slate-950/80 rounded border border-yellow-500/20 text-xs text-emerald-400 font-mono">
                  {successMsg}
                </div>
              )}
            </div>

            <button 
              onClick={handleOpenMythical}
              disabled={opening}
              className={`w-full py-3 rounded-lg font-black tracking-widest text-sm transition-all ${
                unlockedPira 
                  ? 'bg-emerald-600 text-white cursor-default' 
                  : opening 
                    ? 'bg-slate-800 text-slate-500' 
                    : 'bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-slate-950'
              }`}
            >
              {unlockedPira ? 'ALREADY UNLOCKED' : opening ? 'OPENING ARCHIVES...' : 'OPEN MYTHICAL PACK'}
            </button>
          </div>

          {/* Standard Pack */}
          <div className="bg-slate-800 rounded-xl p-1 border border-slate-700 flex flex-col justify-between opacity-80">
            <div className="p-6 text-center flex flex-col items-center">
              <div className="w-20 h-20 mb-4 bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-500/40">
                <PackageOpen size={32} className="text-blue-400" />
              </div>
              <h3 className="font-bold text-lg text-white">Common Recruit Pack</h3>
              <p className="text-xs text-slate-400 mt-2">Daikaijuu, Supersoldier, Masutashefu, and Sonic Smash unlocked by default.</p>
            </div>
            <div className="bg-slate-950 p-4 rounded-b-lg text-center font-mono text-xs text-emerald-400">
              OWNED & READY
            </div>
          </div>

          {/* Locked future pack */}
          <div className="bg-slate-800 rounded-xl p-1 border border-slate-700 flex flex-col justify-between opacity-40 grayscale">
            <div className="p-6 text-center flex flex-col items-center">
              <div className="w-20 h-20 mb-4 bg-slate-900 rounded-full flex items-center justify-center border border-dashed border-slate-600">
                <Clock size={32} className="text-slate-500" />
              </div>
              <h3 className="font-bold text-lg text-slate-400">Classified Pack</h3>
              <p className="text-xs text-slate-500 mt-2">More futuristic legends scheduled for next calibration phase.</p>
            </div>
            <div className="bg-slate-950 p-4 rounded-b-lg text-center font-mono text-xs text-slate-500">
              LOCKED
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- CORE ACTION ENGINE (HTML5 Canvas + React) ---

function ActionEngine({ character, preloadedAssets, assetsReady, onExit }) {
  const canvasRef = useRef(null);
  const assetsRef = useRef(preloadedAssets);

  // Keyboard state with active V key bind support
  const keys = useRef({ w:false, a:false, s:false, d:false, z:false, x:false, c:false, v:false, q:false });
  const mouse = useRef({ x:0, y:0, ldown:false, rdown:false });

  // Game Engine State
  const engine = useRef({
    player: {
      x: 0, y: 0, 
      vx: 0, vy: 0, 
      width: 80, height: 80,
      facing: 1, // 1 right, -1 left
      hp: character.stats.hp, maxHp: character.stats.hp,
      state: 'idle', 
      cooldowns: { z:0, x:0, c:0, v:0, q:0, lclick:0, rclick:0 },
      overbreakActive: false,
      overbreakTimer: 0,
      walkCycle: 0, // Trigonometric walking wave offset
      history: [] // Used to draw gorgeous high-fidelity speed after-images
    },
    camera: { x: 0, y: 0, targetX: 0, targetY: 0 },
    enemies: [],
    projectiles: [],
    particles: [],
    blackHoles: [], // track custom vortex physics
    starfield: [], // Dynamic space debris floating in background
    worldSize: 3000,
    lastTime: performance.now(),
    spawnTimer: 0,
    timeLeft: 300, // exactly 5 minutes
    isExiting: false
  });

  // Load Starfield on creation
  useEffect(() => {
    engine.current.starfield = Array.from({ length: 80 }, () => ({
      x: Math.random() * engine.current.worldSize,
      y: Math.random() * engine.current.worldSize,
      size: 1 + Math.random() * 3,
      alpha: 0.3 + Math.random() * 0.7,
      color: ['#38b2ac', '#60a5fa', '#a78bfa', '#f43f5e'][Math.floor(Math.random() * 4)]
    }));
  }, []);

  // Sync latest assets directly
  useEffect(() => {
    assetsRef.current = preloadedAssets;
  }, [preloadedAssets]);

  // Input Listeners
  useEffect(() => {
    const handleKeyDown = (e) => {
      const k = e.key.toLowerCase();
      if(keys.current[k] !== undefined) keys.current[k] = true;
    };
    const handleKeyUp = (e) => {
      const k = e.key.toLowerCase();
      if(keys.current[k] !== undefined) keys.current[k] = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    }
  }, []);

  const handleMouseMove = (e) => {
    if(!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    mouse.current.x = e.clientX - rect.left;
    mouse.current.y = e.clientY - rect.top;
  };
  const handleMouseDown = (e) => {
    if(e.button === 0) mouse.current.ldown = true;
    if(e.button === 2) mouse.current.rdown = true;
  };
  const handleMouseUp = (e) => {
    if(e.button === 0) mouse.current.ldown = false;
    if(e.button === 2) mouse.current.rdown = false;
  };

  // The Main Game Loop
  useEffect(() => {
    if (!assetsReady || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    engine.current.player.x = engine.current.worldSize / 2;
    engine.current.player.y = engine.current.worldSize / 2;

    const gameLoop = (timestamp) => {
      const dt = (timestamp - engine.current.lastTime) / 1000;
      engine.current.lastTime = timestamp;
      
      update(dt);
      draw(ctx, canvas.width, canvas.height);
      
      animationFrameId = requestAnimationFrame(gameLoop);
    };

    animationFrameId = requestAnimationFrame(gameLoop);
    
    return () => cancelAnimationFrame(animationFrameId);
  }, [assetsReady, character]);


  // --- GAME LOGIC ---

  const spawnEnemy = () => {
    const { player, worldSize } = engine.current;
    const angle = Math.random() * Math.PI * 2;
    const dist = 800; 
    let ex = player.x + Math.cos(angle) * dist;
    let ey = player.y + Math.sin(angle) * dist;
    
    ex = Math.max(0, Math.min(worldSize, ex));
    ey = Math.max(0, Math.min(worldSize, ey));

    engine.current.enemies.push({
      x: ex, y: ey,
      hp: 120, maxHp: 120,
      vx: 0, vy: 0,
      speed: 130 + Math.random() * 80,
      radius: 20
    });
  };

  const spawnParticle = (x, y, color, speed, life, size=5) => {
    const angle = Math.random() * Math.PI * 2;
    engine.current.particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      color, life, maxLife: life, size
    });
  };

  const spawnProjectile = (x, y, vx, vy, type, life, damage, size, color) => {
    engine.current.projectiles.push({
      x, y, vx, vy, type, life, maxLife:life, damage, size, color
    });
  };

  const executeAttack = (type) => {
    const { player, camera } = engine.current;
    const cx = player.x;
    const cy = player.y;
    
    const worldMouseX = camera.x + mouse.current.x;
    const worldMouseY = camera.y + mouse.current.y;
    const angle = Math.atan2(worldMouseY - cy, worldMouseX - cx);

    player.facing = worldMouseX > cx ? 1 : -1;
    const baseAtk = character.stats.atk;

    // --- BAHAMUT ATTACKS ---
    if (character.id === 'bahamut') {
      if (type === 'lclick' && player.cooldowns.lclick <= 0) {
        player.cooldowns.lclick = 0.25;
        spawnProjectile(cx, cy, Math.cos(angle)*1100, Math.sin(angle)*1100, 'crescent_slash', 0.6, baseAtk, 45, '#60a5fa');
        for(let i=0; i<6; i++) spawnParticle(cx, cy, '#60a5fa', 120, 0.3);
      }
      if (type === 'rclick' && player.cooldowns.rclick <= 0) {
        player.cooldowns.rclick = 0.6;
        spawnProjectile(cx + Math.cos(angle)*40, cy + Math.sin(angle)*40, Math.cos(angle)*300, Math.sin(angle)*300, 'melee', 0.2, baseAtk*1.2, 90, '#3b82f6');
      }
      if (type === 'z' && player.cooldowns.z <= 0) {
        player.cooldowns.z = 4.5;
        spawnProjectile(cx, cy, Math.cos(angle)*1400, Math.sin(angle)*1400, 'dragon_blast', 0.5, baseAtk*1.5, 50, '#ef4444');
        setTimeout(() => {
          spawnProjectile(cx, cy, Math.cos(angle + 0.3)*900, Math.sin(angle + 0.3)*900, 'water_burst', 0.6, baseAtk, 30, '#3b82f6');
        }, 100);
        setTimeout(() => {
          spawnProjectile(cx, cy, Math.cos(angle - 0.3)*700, Math.sin(angle - 0.3)*700, 'rock_shard', 0.4, baseAtk*1.2, 25, '#78350f');
        }, 200);
        setTimeout(() => {
          spawnProjectile(cx, cy, 0, 0, 'aoe', 0.4, baseAtk*1.8, 160, 'rgba(148, 163, 184, 0.6)');
        }, 300);
      }
      if (type === 'x' && player.cooldowns.x <= 0) {
        player.cooldowns.x = 2.5;
        player.vx = Math.cos(angle) * 2500;
        player.vy = Math.sin(angle) * 2500;
        spawnProjectile(cx, cy, 0, 0, 'melee', 0.3, baseAtk*2.0, 110, '#fef08a');
        for (let i=0; i<15; i++) {
          spawnParticle(cx + (Math.random()-0.5)*80, cy + (Math.random()-0.5)*80, '#3b82f6', 200, 0.4);
        }
      }
      if (type === 'c' && player.cooldowns.c <= 0) {
        player.cooldowns.c = 6.0;
        for(let i=0; i<3; i++) {
          const spread = angle + (i - 1) * 0.25;
          spawnProjectile(cx, cy, Math.cos(spread)*600, Math.sin(spread)*600, 'frog', 1.2, baseAtk*0.8, 20, '#10b981');
        }
        spawnProjectile(cx + Math.cos(angle)*200, cy + Math.sin(angle)*200, 0, 0, 'aoe', 4.0, baseAtk*0.5, 150, 'rgba(16, 185, 129, 0.3)');
        player.hp = Math.min(player.maxHp, player.hp + 120);
        for(let i=0; i<15; i++) spawnParticle(cx, cy, '#a855f7', 150, 0.8, 4);
      }
      if (type === 'v' && player.cooldowns.v <= 0) {
        player.cooldowns.v = 5.0;
        spawnProjectile(cx, cy, 0, 0, 'aoe', 0.6, baseAtk * 2.0, 180, 'rgba(147, 51, 234, 0.5)');
        for(let i=0; i<20; i++) spawnParticle(cx, cy, '#a855f7', 200, 0.6);
      }
      if (type === 'q' && player.cooldowns.q <= 0) {
        player.cooldowns.q = 30;
        player.overbreakActive = true;
        player.overbreakTimer = 6.0;
        for (let i = 0; i < 8; i++) {
          const a = (Math.PI * 2 / 8) * i;
          spawnProjectile(cx, cy, Math.cos(a)*800, Math.sin(a)*800, 'dragon_spirit', 1.5, baseAtk*3, 60, '#f59e0b');
        }
      }
    }

    // --- PIRAKING ATTACKS ---
    if (character.id === 'piraking') {
      if (type === 'lclick' && player.cooldowns.lclick <= 0) {
        player.cooldowns.lclick = 0.3;
        spawnProjectile(cx, cy, Math.cos(angle)*600, Math.sin(angle)*600, 'melee', 0.2, baseAtk, 70, '#00e5ff');
        for(let i=0; i<8; i++) spawnParticle(cx + Math.cos(angle)*35, cy + Math.sin(angle)*35, '#00e5ff', 120, 0.3);
      }
      if (type === 'rclick' && player.cooldowns.rclick <= 0) {
        player.cooldowns.rclick = 0.8;
        spawnProjectile(cx, cy, Math.cos(angle)*1600, Math.sin(angle)*1600, 'bullet', 0.8, baseAtk*1.2, 8, '#fef08a');
        for(let i=0; i<5; i++) spawnParticle(cx, cy, '#ef4444', 150, 0.2);
      }
      if (type === 'z' && player.cooldowns.z <= 0) {
        player.cooldowns.z = 4.0;
        spawnProjectile(cx, cy, Math.cos(angle)*700, Math.sin(angle)*700, 'scimitar', 0.4, baseAtk*2.5, 90, '#e0f2fe');
        setTimeout(() => {
          spawnProjectile(cx + Math.cos(angle)*150, cy + Math.sin(angle)*150, 0, 0, 'aoe', 0.6, baseAtk*1.5, 130, 'rgba(186, 230, 253, 0.7)');
          for(let i=0; i<30; i++) spawnParticle(cx + Math.cos(angle)*150, cy + Math.sin(angle)*150, '#0284c7', 200, 0.8, 6);
        }, 300);
      }
      if (type === 'x' && player.cooldowns.x <= 0) {
        player.cooldowns.x = 5.0;
        spawnProjectile(cx, cy, Math.cos(angle)*1200, Math.sin(angle)*1200, 'inferno_bullet', 0.6, baseAtk*2.0, 15, '#f97316');
      }
      if (type === 'c' && player.cooldowns.c <= 0) {
        player.cooldowns.c = 7.0;
        const colors = ['#3b82f6', '#ef4444', '#78350f', '#eab308', '#93c5fd', '#ffffff', '#581c87'];
        colors.forEach((color, i) => {
          const offsetAngle = angle + (i - 3) * 0.15;
          spawnProjectile(cx, cy, Math.cos(offsetAngle)*800, Math.sin(offsetAngle)*800, 'elemental_wave', 1.0, baseAtk*0.8, 30, color);
        });
      }
      if (type === 'v' && player.cooldowns.v <= 0) {
        player.cooldowns.v = 5.0;
        spawnProjectile(cx, cy, Math.cos(angle)*1400, Math.sin(angle)*1400, 'melee', 0.2, baseAtk*0.5, 60, '#fbfafc');
        engine.current.enemies.forEach(e => {
          const dx = e.x - cx;
          const dy = e.y - cy;
          const dist = Math.hypot(dx, dy);
          if (dist < 500) {
            e.x -= (dx / dist) * 250;
            e.y -= (dy / dist) * 250;
          }
        });
      }
      if (type === 'q' && player.cooldowns.q <= 0) {
        player.cooldowns.q = 25;
        player.overbreakActive = true;
        player.overbreakTimer = 6.0;
        const bhX = cx + Math.cos(angle)*250;
        const bhY = cy + Math.sin(angle)*250;
        engine.current.blackHoles.push({
          x: bhX, y: bhY,
          radius: 350,
          pullStrength: 600,
          life: 4.5
        });
        for(let i=0; i<50; i++) {
          spawnParticle(bhX, bhY, '#581c87', 300, 1.2, 8);
        }
      }
    }

    // --- DAIKAIJUU ---
    if (character.id === 'daikaijuu') {
      if (type === 'lclick' && player.cooldowns.lclick <= 0) {
        player.cooldowns.lclick = 0.5;
        spawnProjectile(cx, cy, Math.cos(angle)*500, Math.sin(angle)*500, 'melee', 0.2, baseAtk, 60, '#f56565');
        for(let i=0; i<10; i++) spawnParticle(cx + Math.cos(angle)*40, cy + Math.sin(angle)*40, '#f56565', 100, 0.3);
      }
      if (type === 'rclick' && player.cooldowns.rclick <= 0) {
        player.cooldowns.rclick = 1.5;
        spawnProjectile(cx, cy, Math.cos(angle)*1200, Math.sin(angle)*1200, 'beam', 1.0, baseAtk*1.5, 30, '#9f7aea');
      }
      if (type === 'z' && player.cooldowns.z <= 0) {
        player.cooldowns.z = 10;
        player.hp = Math.min(player.maxHp, player.hp + 200);
        for(let i=0; i<30; i++) spawnParticle(cx, cy, '#9f7aea', 300, 1.0, 8);
      }
      if (type === 'x' && player.cooldowns.x <= 0) {
        player.cooldowns.x = 5;
        spawnProjectile(cx, cy, 0, 0, 'aoe', 0.5, baseAtk*3, 200, 'rgba(229, 62, 62, 0.5)');
      }
      if (type === 'c' && player.cooldowns.c <= 0) {
        player.cooldowns.c = 8;
        for(let i=0; i<5; i++) {
          const rx = cx + (Math.random()-0.5)*400;
          const ry = cy + (Math.random()-0.5)*400;
          spawnProjectile(rx, ry, 0, 0, 'aoe', 0.3, baseAtk*2, 80, '#ecc94b');
        }
      }
      if (type === 'v' && player.cooldowns.v <= 0) {
        player.cooldowns.v = 4.0;
        spawnProjectile(cx, cy, 0, 0, 'aoe', 0.4, baseAtk * 1.5, 180, 'rgba(249, 115, 22, 0.4)');
        engine.current.enemies.forEach(e => {
          const dx = e.x - cx;
          const dy = e.y - cy;
          const dist = Math.hypot(dx, dy);
          if (dist < 180) {
            e.x += (dx / dist) * 150;
            e.y += (dy / dist) * 150;
          }
        });
      }
      if (type === 'q' && player.cooldowns.q <= 0) {
        player.cooldowns.q = 30;
        player.overbreakActive = true;
        player.overbreakTimer = 5;
      }
    }

    // --- SUPERSOLDIER ---
    if (character.id === 'supersoldier') {
       if (type === 'lclick' && player.cooldowns.lclick <= 0) {
        player.cooldowns.lclick = 0.2;
        spawnProjectile(cx, cy, Math.cos(angle)*1500, Math.sin(angle)*1500, 'bullet', 1.0, baseAtk*0.8, 5, '#e2e8f0');
      }
      if (type === 'rclick' && player.cooldowns.rclick <= 0) {
        player.cooldowns.rclick = 1.0;
        spawnProjectile(cx + Math.cos(angle)*120, cy + Math.sin(angle)*120, 0, 0, 'aoe', 1.5, baseAtk*0.6, 90, 'rgba(45, 212, 191, 0.3)');
      }
      if (type === 'z' && player.cooldowns.z <= 0) {
        player.cooldowns.z = 2.0;
        for(let i=-1; i<=1; i++) {
          const a = angle + (i * 0.2);
          spawnProjectile(cx, cy, Math.cos(a)*1000, Math.sin(a)*1000, 'bullet', 1.0, baseAtk, 8, '#c53030');
        }
      }
      if (type === 'x' && player.cooldowns.x <= 0) {
        player.cooldowns.x = 4.0;
        player.vx += Math.cos(angle)*2000;
        player.vy += Math.sin(angle)*2000;
        spawnProjectile(cx, cy, 0, 0, 'aoe', 0.2, baseAtk, 100, 'rgba(56, 178, 172, 0.4)');
      }
      if (type === 'c' && player.cooldowns.c <= 0) {
        player.cooldowns.c = 10.0;
        spawnProjectile(cx, cy, 0, 0, 'turret', 8.0, baseAtk, 30, '#90cdf4');
      }
      if (type === 'v' && player.cooldowns.v <= 0) {
        player.cooldowns.v = 4.0;
        spawnProjectile(cx, cy, Math.cos(angle)*500, Math.sin(angle)*500, 'homing', 6.0, baseAtk*1.5, 25, '#2dd4bf');
      }
      if (type === 'q' && player.cooldowns.q <= 0) {
        player.cooldowns.q = 30;
        player.overbreakActive = true;
        player.overbreakTimer = 6;
      }
    }

    // --- MASUTASHEFU ---
    if (character.id === 'masutashefu') {
      if (type === 'lclick' && player.cooldowns.lclick <= 0) {
        player.cooldowns.lclick = 0.4;
        spawnProjectile(cx, cy, Math.cos(angle)*400, Math.sin(angle)*400, 'melee', 0.3, baseAtk*1.5, 80, '#cbd5e0');
      }
      if (type === 'rclick' && player.cooldowns.rclick <= 0) {
        player.cooldowns.rclick = 1.0;
        player.cooldowns.lclick = 0;
        for(let i=0; i<5; i++) spawnParticle(cx, cy, '#ecc94b', 100, 0.5);
      }
      if (type === 'z' && player.cooldowns.z <= 0) {
        player.cooldowns.z = 5.0;
        spawnProjectile(cx + Math.cos(angle)*100, cy + Math.sin(angle)*100, 0, 0, 'pickup', 10.0, 0, 20, '#48bb78');
      }
      if (type === 'x' && player.cooldowns.x <= 0) {
         player.cooldowns.x = 2.0;
         spawnProjectile(cx, cy, Math.cos(angle)*800, Math.sin(angle)*800, 'food', 2.0, baseAtk*2, 25, '#ed8936');
      }
      if (type === 'c' && player.cooldowns.c <= 0) {
        player.cooldowns.c = 8.0;
        player.hp = Math.min(player.maxHp, player.hp + 100);
        for(let i=0; i<20; i++) spawnParticle(cx, cy, '#ffffff', 200, 1.0);
      }
      if (type === 'v' && player.cooldowns.v <= 0) {
        player.cooldowns.v = 4.0;
        spawnProjectile(cx, cy, Math.cos(angle)*900, Math.sin(angle)*900, 'bullet', 0.8, baseAtk, 15, '#a7f3d0');
        for(let i=0; i<10; i++) spawnParticle(cx, cy, '#34d399', 150, 0.4);
      }
      if (type === 'q' && player.cooldowns.q <= 0) {
        player.cooldowns.q = 30;
        player.overbreakActive = true;
        player.overbreakTimer = 4;
        spawnProjectile(cx, cy, 0, 0, 'aoe', 4.0, baseAtk*5, 300, 'rgba(251, 211, 141, 0.5)');
        player.hp = player.maxHp;
      }
    }

    // --- SONIC SMASH ---
    if (character.id === 'sonicsmash') {
      if (type === 'lclick' && player.cooldowns.lclick <= 0) {
        player.cooldowns.lclick = 0.15;
        spawnProjectile(cx + Math.cos(angle)*30, cy + Math.sin(angle)*30, Math.cos(angle)*100, Math.sin(angle)*100, 'melee', 0.1, baseAtk*0.5, 40, '#e2e8f0');
      }
      if (type === 'rclick' && player.cooldowns.rclick <= 0) {
        player.cooldowns.rclick = 0.8;
        spawnProjectile(cx, cy, Math.cos(angle)*800, Math.sin(angle)*800, 'bullet', 0.5, baseAtk, 20, '#ecc94b');
      }
      if (type === 'z' && player.cooldowns.z <= 0) {
        player.cooldowns.z = 3.0;
        player.vx = Math.cos(angle)*1500;
        player.vy = Math.sin(angle)*1500;
        spawnProjectile(cx, cy, 0, 0, 'melee', 0.5, baseAtk*2, 80, 'rgba(43, 108, 176, 0.8)');
      }
      if (type === 'x' && player.cooldowns.x <= 0) {
         player.cooldowns.x = 4.0;
         spawnProjectile(cx, cy, 0, 0, 'aoe', 0.5, baseAtk*1.5, 150, 'rgba(221, 107, 32, 0.6)');
      }
      if (type === 'c' && player.cooldowns.c <= 0) {
        player.cooldowns.c = 10.0;
        spawnProjectile(cx, cy, 0, 0, 'aura', 5.0, baseAtk*0.5, 100, 'rgba(236, 201, 75, 0.4)');
      }
      if (type === 'v' && player.cooldowns.v <= 0) {
        player.cooldowns.v = 2.5;
        player.x += Math.cos(angle) * 200;
        player.y += Math.sin(angle) * 200;
        for(let i=0; i<15; i++) spawnParticle(cx, cy, '#facc15', 180, 0.5);
      }
      if (type === 'q' && player.cooldowns.q <= 0) {
        player.cooldowns.q = 30;
        player.overbreakActive = true;
        player.overbreakTimer = 5;
      }
    }
  };

  const update = (dt) => {
    const { player, enemies, projectiles, particles, blackHoles, worldSize, camera } = engine.current;

    // Timer logic
    if (!engine.current.isExiting) {
      engine.current.timeLeft -= dt;
      if (engine.current.timeLeft <= 0) {
        engine.current.isExiting = true;
        onExit();
      }
    }

    // Movement Input
    const speed = character.stats.speed * 100;
    let dx = 0; let dy = 0;
    if(keys.current.w) dy -= 1;
    if(keys.current.s) dy += 1;
    if(keys.current.a) { dx -= 1; player.facing = -1; }
    if(keys.current.d) { dx += 1; player.facing = 1; }

    const isMoving = dx !== 0 || dy !== 0;

    // Smoothly update walking bobbing cycle
    if (isMoving) {
      player.walkCycle = (player.walkCycle + dt * 16) % (Math.PI * 2);
    } else {
      player.walkCycle = (player.walkCycle + dt * 3) % (Math.PI * 2);
    }

    if(dx !== 0 && dy !== 0) {
      const len = Math.sqrt(dx*dx + dy*dy);
      dx /= len; dy /= len;
    }

    player.vx = player.vx * 0.8 + (dx * speed * 0.2);
    player.vy = player.vy * 0.8 + (dy * speed * 0.2);

    player.x += player.vx * dt;
    player.y += player.vy * dt;

    player.x = Math.max(player.width/2, Math.min(worldSize - player.width/2, player.x));
    player.y = Math.max(player.height/2, Math.min(worldSize - player.height/2, player.y));

    // Save historical positions for high-fidelity after-image motion blur
    if (isMoving || player.overbreakActive) {
      player.history.push({ x: player.x, y: player.y, rotation: Math.cos(player.walkCycle) * 0.08 });
      if (player.history.length > 5) player.history.shift();
    } else {
      if (player.history.length > 0) player.history.shift();
    }

    // Cooldowns
    for(let k in player.cooldowns) {
      if(player.cooldowns[k] > 0) player.cooldowns[k] -= dt;
    }

    // Update custom Black Hole physics
    for (let i = blackHoles.length - 1; i >= 0; i--) {
      const bh = blackHoles[i];
      bh.life -= dt;
      if (bh.life <= 0) {
        blackHoles.splice(i, 1);
      }
    }

    // Overbreak handling
    if (player.overbreakActive) {
      player.overbreakTimer -= dt;
      if (player.overbreakTimer <= 0) player.overbreakActive = false;
      
      if (character.id === 'daikaijuu' && Math.random() < 0.2) {
        const angle = Math.random() * Math.PI * 2;
        spawnProjectile(player.x, player.y, Math.cos(angle)*2000, Math.sin(angle)*2000, 'beam', 0.5, 100, 50, '#e53e3e');
      }
      if (character.id === 'supersoldier' && Math.random() < 0.3) {
         const worldMouseX = camera.x + mouse.current.x;
         const worldMouseY = camera.y + mouse.current.y;
         const angle = Math.atan2(worldMouseY - player.y, worldMouseX - player.x) + (Math.random()-0.5)*0.2;
         spawnProjectile(player.x, player.y, Math.cos(angle)*2000, Math.sin(angle)*2000, 'bullet', 1.0, 20, 8, '#fbd38d');
      }
      if (character.id === 'sonicsmash' && Math.random() < 0.1) {
         spawnProjectile(player.x, player.y, 0, 0, 'aoe', 0.2, 50, 300, 'rgba(255,255,255,0.5)');
      }
      if (character.id === 'piraking' && Math.random() < 0.3) {
         const angle = Math.random() * Math.PI * 2;
         const colors = ['#3b82f6', '#ef4444', '#78350f', '#eab308', '#93c5fd', '#ffffff', '#581c87'];
         const colorIdx = Math.floor(Math.random() * colors.length);
         spawnProjectile(player.x, player.y, Math.cos(angle)*1400, Math.sin(angle)*1400, 'bullet', 1.0, 35, 10, colors[colorIdx]);
         spawnParticle(player.x, player.y, colors[colorIdx], 250, 0.4);
      }
      if (character.id === 'bahamut' && Math.random() < 0.25) {
        const angle = Math.random() * Math.PI * 2;
        spawnProjectile(player.x, player.y, Math.cos(angle)*1600, Math.sin(angle)*1600, 'crescent_slash', 0.5, 80, 100, '#ca8a04');
        spawnParticle(player.x, player.y, '#f59e0b', 300, 0.4, 6);
      }
    }

    // Basic Attack trigger check
    if(mouse.current.ldown) executeAttack('lclick');
    if(mouse.current.rdown) executeAttack('rclick');
    if(keys.current.z) executeAttack('z');
    if(keys.current.x) executeAttack('x');
    if(keys.current.c) executeAttack('c');
    if(keys.current.v) executeAttack('v');
    if(keys.current.q) executeAttack('q');

    // Spawning Enemies
    engine.current.spawnTimer -= dt;
    if(engine.current.spawnTimer <= 0) {
      engine.current.spawnTimer = 1.0;
      if (enemies.length < 50) spawnEnemy();
    }

    // Update Enemies
    for(let i = enemies.length - 1; i >= 0; i--) {
      let e = enemies[i];
      let moveX = player.x - e.x;
      let moveY = player.y - e.y;
      let distToPlayer = Math.sqrt(moveX*moveX + moveY*moveY);

      let pulled = false;
      blackHoles.forEach(bh => {
        const dx = bh.x - e.x;
        const dy = bh.y - e.y;
        const distToBH = Math.sqrt(dx*dx + dy*dy);
        if (distToBH < bh.radius) {
          const force = (1 - distToBH / bh.radius) * bh.pullStrength;
          e.vx = (dx / distToBH) * force;
          e.vy = (dy / distToBH) * force;
          pulled = true;
        }
      });

      if (!pulled && distToPlayer > 0) {
        e.vx = (moveX/distToPlayer) * e.speed;
        e.vy = (moveY/distToPlayer) * e.speed;
      }

      e.x += e.vx * dt;
      e.y += e.vy * dt;

      if (distToPlayer < (player.width/2 + e.radius)) {
        player.hp -= 8 * dt; 
      }

      if(e.hp <= 0) {
        for(let j=0; j<5; j++) spawnParticle(e.x, e.y, '#718096', 150, 0.5);
        enemies.splice(i, 1);
      }
    }

    // Update Projectiles & Collisions
    for(let i = projectiles.length - 1; i >= 0; i--) {
      let p = projectiles[i];
      
      // Homing Dog Pathing & Target Acquisition Physics
      if (p.type === 'homing') {
        let closestEnemy = null;
        let minDist = 999999;
        enemies.forEach(e => {
          const d = Math.hypot(e.x - p.x, e.y - p.y);
          if (d < minDist) {
            minDist = d;
            closestEnemy = e;
          }
        });
        if (closestEnemy) {
          const targetAngle = Math.atan2(closestEnemy.y - p.y, closestEnemy.x - p.x);
          const targetVx = Math.cos(targetAngle) * 550;
          const targetVy = Math.sin(targetAngle) * 550;
          p.vx = p.vx * 0.85 + targetVx * 0.15;
          p.vy = p.vy * 0.85 + targetVy * 0.15;
        }
      }

      if (p.type === 'aura') {
        p.x = player.x; p.y = player.y;
      } else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }

      p.life -= dt;

      if (p.type === 'inferno_bullet' && p.life <= 0) {
         spawnProjectile(p.x, p.y, 0, 0, 'aoe', 0.6, character.stats.atk*2.0, 160, 'rgba(88, 28, 135, 0.7)');
         for(let j=0; j<25; j++) spawnParticle(p.x, p.y, '#581c87', 150, 0.6, 6);
      }

      for(let j=0; j < enemies.length; j++) {
        let e = enemies[j];
        const dist = Math.hypot(p.x - e.x, p.y - e.y);
        
        if (p.type === 'pickup') {
           if (Math.hypot(player.x - p.x, player.y - p.y) < p.size + player.width/2) {
             player.hp = Math.min(player.maxHp, player.hp + 50);
             p.life = 0; 
           }
        } else if (dist < p.size + e.radius) {
          e.hp -= p.damage;
          if (p.type !== 'aura' && p.type !== 'aoe' && Math.random() > 0.5) {
             spawnParticle(e.x, e.y, p.color, 100, 0.2);
          }
          if (p.type === 'bullet' || p.type === 'melee' || p.type === 'food' || p.type === 'scimitar' || p.type === 'elemental_wave' || p.type === 'crescent_slash' || p.type === 'frog') {
             p.life = 0; 
             break;
          }
        }
      }

      if(p.life <= 0) projectiles.splice(i, 1);
    }

    // Update Particles
    for(let i = particles.length - 1; i >= 0; i--) {
      let p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if(p.life <= 0) particles.splice(i, 1);
    }

    const cw = canvasRef.current.width;
    const ch = canvasRef.current.height;
    camera.targetX = player.x - cw / 2;
    camera.targetY = player.y - ch / 2;
    
    camera.targetX = Math.max(0, Math.min(worldSize - cw, camera.targetX));
    camera.targetY = Math.max(0, Math.min(worldSize - ch, camera.targetY));

    camera.x += (camera.targetX - camera.x) * 5 * dt;
    camera.y += (camera.targetY - camera.y) * 5 * dt;
  };

  const draw = (ctx, cw, ch) => {
    const { player, enemies, projectiles, particles, blackHoles, starfield, worldSize, camera } = engine.current;

    ctx.fillStyle = '#05070f'; 
    ctx.fillRect(0, 0, cw, ch);

    ctx.save();
    ctx.translate(-camera.x, -camera.y);

    // Draw background stars
    starfield.forEach(star => {
      ctx.globalAlpha = star.alpha;
      ctx.fillStyle = star.color;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1.0;

    // Draw Grid (Floor)
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.05)';
    ctx.lineWidth = 1.5;
    const gridSize = 100;
    const startX = Math.floor(camera.x / gridSize) * gridSize;
    const startY = Math.floor(camera.y / gridSize) * gridSize;
    
    ctx.beginPath();
    for(let x = startX; x < camera.x + cw; x += gridSize) {
      ctx.moveTo(x, camera.y);
      ctx.lineTo(x, camera.y + ch);
    }
    for(let y = startY; y < camera.y + ch; y += gridSize) {
      ctx.moveTo(camera.x, y);
      ctx.lineTo(camera.x + cw, y);
    }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(244, 63, 94, 0.15)';
    ctx.lineWidth = 5;
    ctx.strokeRect(0, 0, worldSize, worldSize);

    blackHoles.forEach(bh => {
      ctx.save();
      ctx.translate(bh.x, bh.y);
      ctx.rotate(Date.now() / -200); 
      const gradient = ctx.createRadialGradient(0, 0, 10, 0, 0, bh.radius);
      gradient.addColorStop(0, '#000000');
      gradient.addColorStop(0.3, '#581c87');
      gradient.addColorStop(0.8, 'rgba(30, 58, 138, 0.4)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(0, 0, bh.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    particles.forEach(p => {
      ctx.globalAlpha = p.life / p.maxLife;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * ctx.globalAlpha, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1.0;

    projectiles.forEach(p => {
      if (p.type === 'aoe' || p.type === 'aura') {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - p.life/p.maxLife), 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === 'beam') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx*0.1, p.y - p.vy*0.1); 
        ctx.stroke();
      } else if (p.type === 'crescent_slash') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        const angle = Math.atan2(p.vy, p.vx);
        ctx.arc(p.x, p.y, p.size, angle - 0.8, angle + 0.8);
        ctx.stroke();
      } else if (p.type === 'homing') {
        const dogImg = assetsRef.current['alien_dog'];
        if (dogImg) {
          ctx.save();
          ctx.translate(p.x, p.y);
          const angle = Math.atan2(p.vy, p.vx);
          ctx.rotate(angle);
          const runningWobble = Math.sin(Date.now() / 60) * 0.12;
          ctx.rotate(runningWobble);
          ctx.drawImage(dogImg, -30, -18, 60, 36);
          ctx.restore();
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    });

    enemies.forEach(e => {
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#f87171';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for(let i=0; i<6; i++) {
        const angle = i * Math.PI / 3;
        const x = e.x + Math.cos(angle) * e.radius;
        const y = e.y + Math.sin(angle) * e.radius;
        if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(e.x - 15, e.y - 30, 30, 4);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(e.x - 15, e.y - 30, 30 * (e.hp/e.maxHp), 4);
    });

    // Draw Player
    const img = assetsRef.current[character.id];
    if (img) {
      const isMoving = Math.hypot(player.vx, player.vy) > 20;

      // Draw high-fidelity motion blur after-images (translucent trails)
      if (player.history.length > 1) {
        player.history.forEach((pos, idx) => {
          ctx.save();
          ctx.translate(pos.x, pos.y);
          ctx.globalAlpha = (idx / player.history.length) * 0.35;
          ctx.scale(player.facing, 1);
          ctx.drawImage(img, -player.width/2, -player.height/2 - 20, player.width, player.height + 40);
          ctx.restore();
        });
        ctx.globalAlpha = 1.0;
      }

      ctx.save();
      ctx.translate(player.x, player.y);

      // --- ADVANCED 2.5D PROCEDURAL walking deformation matrix ---
      const bobY = isMoving ? Math.sin(player.walkCycle) * 6 : Math.sin(player.walkCycle) * 2;
      
      // Dynamic lateral swaying lean to simulate shifting weight
      const leanX = isMoving ? Math.sin(player.walkCycle) * 0.07 : 0; 
      const tilt = isMoving ? Math.cos(player.walkCycle) * 0.08 : 0;
      
      // Volumetric squash/stretch compression wave
      const stretchX = isMoving ? 1 + Math.sin(player.walkCycle) * 0.04 : 1; 
      const stretchY = isMoving ? 1 - Math.sin(player.walkCycle) * 0.04 : 1;

      // Shadow scaling according to real-time distance from floor
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.beginPath();
      const shadowW = 40 * (1 - (bobY * 0.012));
      ctx.ellipse(0, 35, shadowW, 14, 0, 0, Math.PI*2);
      ctx.fill();

      // Emit walking friction sparks/particles alternating side-to-side
      if (isMoving && Math.cos(player.walkCycle) > 0.85 && Math.random() < 0.25) {
         const offsetSide = Math.sin(player.walkCycle) > 0 ? 15 : -15;
         spawnParticle(player.x + offsetSide, player.y + 35, character.id === 'bahamut' ? '#60a5fa' : '#94a3b8', 65, 0.45, 4.5);
      }

      if (player.overbreakActive) {
        ctx.shadowBlur = 35;
        ctx.shadowColor = character.id === 'piraking' || character.id === 'bahamut' ? '#fef08a' : '#9f7aea';
        ctx.fillStyle = character.id === 'piraking' || character.id === 'bahamut' ? 'rgba(234, 179, 8, 0.15)' : 'rgba(159, 122, 234, 0.2)';
        ctx.beginPath();
        ctx.arc(0, 0, 85 + Math.sin(Date.now()/100)*10, 0, Math.PI*2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Execute matrix deformation stack
      ctx.translate(0, bobY);
      ctx.rotate(tilt);
      ctx.transform(1, 0, leanX, 1, 0, 0); // Apply shear matrix for realistic walking lean
      ctx.scale(player.facing * stretchX, stretchY);

      // Render the preloaded volumetric vector asset
      ctx.drawImage(img, -player.width/2, -player.height/2 - 20, player.width, player.height + 40);
      ctx.restore();

      // UI HP bar float
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(player.x - 40, player.y - 70, 80, 8);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(player.x - 40, player.y - 70, 80 * Math.max(0, player.hp/player.maxHp), 8);
    }

    ctx.restore();

    // --- SCREEN CHROMATIC VIGNETTE (VFX) ---
    const vigGrad = ctx.createRadialGradient(cw/2, ch/2, ch * 0.4, cw/2, ch/2, cw * 0.7);
    vigGrad.addColorStop(0, 'rgba(0,0,0,0)');
    vigGrad.addColorStop(1, 'rgba(5, 7, 15, 0.65)');
    ctx.fillStyle = vigGrad;
    ctx.fillRect(0, 0, cw, ch);

    // --- UI OVERLAY ---
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillRect(0, 0, cw, 60);

    ctx.fillStyle = 'white';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'center';
    const m = Math.floor(Math.max(0, engine.current.timeLeft) / 60);
    const s = Math.floor(Math.max(0, engine.current.timeLeft) % 60);
    ctx.fillText(`${m}:${s.toString().padStart(2, '0')}`, cw / 2, 38);

    ctx.textAlign = 'left';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillStyle = '#ef4444';
    ctx.fillText(`HP: ${Math.floor(player.hp)}/${player.maxHp}`, 20, 35);
    
    const drawCD = (x, key, label, cd) => {
      ctx.fillStyle = cd > 0 ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.85)';
      ctx.fillRect(x, 15, 60, 30);
      ctx.fillStyle = 'black';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, x + 30, 35);
      if(cd > 0) {
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.fillRect(x, 15, 60, 30 * (cd / 8)); 
      }
    };

    // Draw dynamic key layout cooldown array (V - Z - X - C)
    drawCD(cw - 370, player.cooldowns.v, 'V', player.cooldowns.v);
    drawCD(cw - 300, player.cooldowns.z, 'Z', player.cooldowns.z);
    drawCD(cw - 230, player.cooldowns.x, 'X', player.cooldowns.x);
    drawCD(cw - 160, player.cooldowns.c, 'C', player.cooldowns.c);
    
    ctx.fillStyle = player.cooldowns.q <= 0 ? '#ea580c' : '#4b5563';
    ctx.fillRect(cw - 90, 15, 70, 30);
    ctx.fillStyle = 'white';
    ctx.fillText('Q (OB)', cw - 55, 35);
  };

  return (
    <div className="w-full h-full flex flex-col relative animate-in fade-in duration-1000">
      <div className="absolute top-4 left-4 z-10">
        <button onClick={onExit} className="bg-red-600/80 hover:bg-red-500 text-white px-4 py-2 rounded-lg font-bold backdrop-blur">
          Exit Fray
        </button>
      </div>

      <div className="absolute top-4 right-4 z-10 flex flex-col items-end pointer-events-none">
         <div className="bg-black/70 backdrop-blur p-4 rounded-xl border border-white/10 text-right">
           <h3 className="font-black text-xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-rose-400 uppercase italic">
             {character.name}
           </h3>
           <p className="text-xs text-slate-300">Phase Energy Operational</p>
         </div>
      </div>

      <canvas 
        ref={canvasRef}
        width={1200} 
        height={700} 
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onContextMenu={(e) => e.preventDefault()}
        className="w-full h-full object-contain bg-slate-900 border-4 border-slate-800 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] cursor-crosshair focus:outline-none"
        tabIndex={0}
      />
      
      <div className="mt-4 text-center text-slate-400 font-mono text-xs">
        Move: WASD • Attack: Mouse Left/Right Click • Special Skills: Z, X, C, V • OverBreak: Q (Requires full charge)
      </div>
    </div>
  );
}