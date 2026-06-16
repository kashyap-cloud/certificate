# MantraCare – Pathway Completion Certificate Generator

> Built by the **OCD Product Team**. Fork this for your service and customise the 4 variables below.

---

## 🚀 How to Use (For Other PMs)

Open `main.js` and update the `CONFIG` block at the top — that's it.

```js
/* ── CONFIG (easy to change for other PMs / services) ──── */
const CONFIG = {
  SERVICE_NAME:    'OCD',                               // ← e.g. 'Therapy', 'LGBTQ+'
  PATHWAY_NAME:    'OCD Pathway',                       // ← displayed on certificate
  PATHWAY_FULL:    'MantraCare Therapeutic Activities Program',
  AUTHORIZED_BY:   'MantraCare OCD Program',            // ← your team name
  QUOTE: '...'                                          // ← optional motivational quote
};
```

Save the file and open `index.html` in any browser. No build step needed.

---

## 📁 File Structure

```
mantracare-certificate/
├── index.html          ← Main app (HTML)
├── style.css           ← All styling
├── main.js             ← Logic + CONFIG block
├── confetti.js         ← Canvas confetti engine
├── mantracare-logo.png ← Company logo
└── README.md           ← This file
```

---

## ✨ Features

| Feature | Detail |
|---|---|
| Name input | User types their full name before certificate shows |
| Confetti | Auto-fires for ~3 seconds on certificate reveal |
| Download | Exports a high-res PNG (2× scale) of the certificate |
| Responsive | Works on desktop and tablet |
| Offline | No server needed — pure HTML/CSS/JS |

---

## 🎨 Brand Colors Used

| Colour | Hex | Usage |
|---|---|---|
| Deep Navy | `#1E2C6E` | Certificate title, name |
| Medium Blue | `#2A5298` | Pathway name, accents |
| Sky Blue | `#41B8E4` | Borders, confetti |
| Gold Deep | `#B8860B` | Borders, seal |
| Gold Mid | `#D4A017` | Ornaments, frame |

---

## 🖨 Print / Share

Use your browser's **Print → Save as PDF** (Ctrl+P) for PDF export, or use the **Download Certificate** button for a PNG.
