# 🎄 Kerstkaart - Interactive 3D Christmas Card

Een interactieve 3D kerstkaart website gemaakt met Vite, Tailwind CSS v4, en Canvas animaties. De kaart draait om wanneer je erover hovert, toont een willekeurige feestelijke boodschap, speelt kerstmuziek af, en laat sneeuw vallen!

![Thomas More IT Factory](public/images/tm_logo.svg)

## ✨ Features

- **3D Flip Card**: Soepele CSS 3D-transformatie die de kaart omdraait bij hover
- **Willekeurige Kerstkaarten**: 6 verschillende kerstkaartafbeeldingen die willekeurig worden getoond
- **Feestelijke Boodschappen**: 20 unieke Nederlandse kerstwensen
- **Sneeuwval Animatie**: Realistische canvas-gebaseerde sneeuwvlokken met wind en zwaartekracht
- **Kerstmuziek**: "Little Drummer Boy" speelt af bij interactie
- **Responsive Design**: Werkt op desktop, tablet en mobiel
- **Thomas More Branding**: Huisstijlkleuren van Thomas More IT Factory

## 🚀 Aan de slag

### Vereisten

- Node.js 18+ 
- npm of yarn

### Installatie

```bash
# Clone de repository
git clone https://github.com/pverhaert/itf-kerstkaart.git

# Ga naar de project directory
cd itf-kerstkaart

# Installeer dependencies
npm install

# Start de development server
npm run dev
```

De applicatie draait nu op `http://localhost:5177`

### Production Build

```bash
npm run build
```

De gebouwde bestanden komen in de `dist/` map.

## 🛠️ Technologieën

- **[Vite](https://vitejs.dev/)** - Snelle build tool en development server
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first CSS framework
- **Vanilla JavaScript** - Geen frameworks, pure JS
- **HTML5 Canvas** - Voor de sneeuwval animatie
- **Web Audio API** - Voor muziek afspelen

## 📁 Project Structuur

```
itf-kerstkaart/
├── public/
│   ├── data/
│   │   └── messages.json      # 20 feestelijke boodschappen
│   ├── images/
│   │   ├── kaart_1-6.webp     # Kerstkaart afbeeldingen
│   │   ├── tm_logo.svg        # Thomas More logo
│   │   └── stamp.jpg          # Postzegel afbeelding
│   └── mp3/
│       └── Little_Drummer_Boy.mp3
├── src/
│   ├── main.js                # Hoofdlogica (kaart, sneeuw, audio)
│   └── style.css              # Tailwind + custom CSS
├── index.html                 # Hoofdpagina
├── vite.config.js             # Vite configuratie
├── netlify.toml               # Netlify deployment config
└── package.json
```

## 🎨 Kleurenpalet

Het project gebruikt de officiële Thomas More huisstijlkleuren:

| Kleur | Hex | Gebruik |
|-------|-----|---------|
| Primary | `#00293d` | Achtergrond, donkere elementen |
| Primary Light | `#003d5c` | Gradient accenten |
| Secondary | `#fa6533` | Oranje accenten, links |
| Accent | `#64c9c9` | Turquoise highlights |

## 🌐 Deployment

### Netlify

Het project bevat een `netlify.toml` configuratie voor eenvoudige deployment:

1. Push naar GitHub
2. Verbind de repository met Netlify
3. Netlify detecteert automatisch de build settings

Of deploy handmatig:

```bash
npm run build
# Upload de dist/ folder naar Netlify
```

## 📱 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 👥 Credits

- **Ontwikkeld door**: Patrick Verhaert - IT Factory: Thomas More Hogeschool
- **Muziek**: "Little Drummer Boy" (Public Domain Christmas Carol)
- **Fonts**: Google Fonts (Great Vibes, Caveat, Special Elite, Cormorant Garamond)

## 📄 Licentie

Dit project is gemaakt voor educatieve doeleinden door Thomas More IT Factory.

---

🎅 *Prettige feestdagen en een gelukkig nieuwjaar!* 🎄

