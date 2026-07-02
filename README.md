# Hermann Scharitzer – Senior Software Engineer & AI-Native CV

Ein moderner, interaktiver und druckoptimierter Lebenslauf (CV) von Hermann Scharitzer, gestaltet mit reinem HTML5, CSS3 (Grid & CSS-Variablen) und nativem JavaScript.

---

## 🚀 Features

- **Responsive Design**: Asymmetrisches Grid-Layout, das sich perfekt an große 2K-Bildschirme (Breitbild), Laptops und Smartphones anpasst.
- **AI-Native Branding**: Minimalistisches und klares Wording, das auf über 20 Jahre Praxiserfahrung und die Neuausrichtung auf künstliche Intelligenz und autonome Agentensysteme fokussiert ist.
- **Meadow & Forest Farbschemata**: Nahtlose Umschaltung zwischen hellem und dunklem Design (über LocalStorage gespeichert).
- **Animierter Hintergrund**: Ein fließendes, animiertes SVG-Hintergrundmuster, das sich im Dark Mode automatisch dezent abdunkelt, um optimalen Kontrast zu bieten.
- **Pixel-Perfect Print-Engine**: Perfekt für den A4-Ausdruck auf genau zwei Seiten optimiert (Browser-Kopf- und Fußzeilen werden automatisch unterdrückt).

---

## 📁 Projektstruktur

- **`index.html`**: Semantisches Markup, Kontaktinfos und beruflicher Werdegang.
- **`style.css`**: Design-System (HSL-Farben, Glassmorphismus, responsive Grid-Konfigurationen und `@media print`-Regeln).
- **`script.js`**: Design-Umschaltung (Light/Dark-Toggle) und Print-Hooks.
- **`background.svg`**: Animierte Vektorgrafik für den fließenden Hintergrund.
- **`favicon.png`**: Benutzerdefiniertes Browser-Tab-Icon (erhöhter Kontrast und vergrößertes "HS" Monogramm).
- **`.gitignore`**: Ignoriert temporäre Dateien und IDE-Konfigurationen.

---

## 💻 Lokale Nutzung

1. Öffne die **`index.html`** direkt in einem beliebigen modernen Webbrowser (z. B. Chrome, Firefox oder Edge).
2. Nutze den schwebenden **Design-Button** unten auf dem Bildschirm, um zwischen hellem (Meadow) und dunklem (Forest) Farbschema zu wechseln.
3. Klicke auf **PDF Speichern**, um den Druckdialog des Browsers aufzurufen.

---

## 🖨️ PDF-Export-Einstellungen (A4, 2 Seiten)

Für ein optimales Druckergebnis im Browser-Druckdialog:
1. **Ziel**: *Als PDF speichern* (Save as PDF).
2. **Layout**: *Hochformat* (Portrait).
3. **Ränder**: *Standard* oder *Keine* (das Stylesheet regelt die Seitenabstände und den Seitenumbruch nach Seite 1 vollautomatisch).
4. **Optionen**: **Hintergrundgrafiken aktivieren** (wichtig für die Darstellung von Icons, Gradients und Tag-Umrandungen).
5. **Kopf- und Fußzeilen**: *Deaktivieren* (wird durch unsere CSS-Druckdirektiven automatisch unterdrückt, um Pfadangaben im PDF zu vermeiden).

---

## 🛠️ Entwicklung & Anpassungen

Die globalen Layout-Konstanten wie Farbpaletten, Übergänge und Eckenabrundungen sind als CSS-Variablen in der `:root`-Sektion von `style.css` definiert und lassen sich dort zentral anpassen.

---

## 🚀 Deployment (Offen)

- **`deploy!`**: Dieser Befehl ist als Platzhalter für zukünftige Deployments auf den Host definiert. Die konkrete Umsetzung und Konfiguration dieses Tasks bleibt vorerst offen und wird implementiert, sobald das Zielsystem feststeht.
- **GitHub Pages**: Alternativ kann die Seite direkt über die Repository-Einstellungen auf GitHub Pages gehostet werden, um automatische Deployments bei jedem Push zu ermöglichen.

