# Prince Ahir: Portfolio Website

A responsive, animated personal portfolio built with **HTML, CSS and JavaScript**. It uses no framework, library or build step.

## About me

I am Prince Ahir, an engineering student from Ahmedabad, Gujarat, India, interested in software development, programming and emerging technologies. I have knowledge of Java, Python, Data Structures and Algorithms, Database Management Systems and web development. My goal is to become a skilled software developer and build solutions to real-world problems.

## Skills shown on the site

Java · Python · HTML · CSS · JavaScript · MySQL · Git · GitHub · React · Linux

The portfolio itself is built with HTML, CSS and JavaScript only.

## Projects shown on the site

| Project | Description | Technologies |
|---|---|---|
| Auction Management System | Application for managing auction operations using object-oriented programming | Core Java, Java SE, OOP |
| ExpenseSplitter | Splitwise-style app for groups, shared expenses, bill splitting and settlements, with a greedy priority queue to simplify debts | Java, DSA, JDBC, MySQL, DBMS |
| SmartDine | Restaurant system where customers scan a QR code, view the menu, order and receive bills | Web Development, Database |
| AgriSmart AI | Agriculture project aiming to help farmers with AI insights and data-driven recommendations | Python, AI, Database |
| ClubOps AI | Role-based platform for coordinating projects, tasks and event activities | Java, Database, Web Development |

## Features

- Hero section with a particle background, typing effect, rotating photo ring and floating badges
- Sticky header, scroll progress bar and active menu highlighting
- Sections that fade in on scroll, with counting statistics
- Skill cards and project cards with a 3D tilt and glow effect
- Project filter: All, Java, Web, AI
- Recommendation form with character counter, popup and confetti
- Dark and light theme, remembered by the browser
- Mobile menu and responsive layout
- Reduced motion for users who turn animations off

## Project structure

```text
portfolio/
├── task1.html     structure and content
├── style.css      layout, theme and animation
├── script.js      behaviour and interaction
└── profile.jpeg   profile photo
```

## How to run

1. Keep all four files in the same folder.
2. Open `task1.html` in a browser.

An internet connection is needed for the fonts and skill logos (Google Fonts and Devicon).

## Page sections

| Section | id | What it shows |
|---|---|---|
| Header and hero | `top` | Name, menu, introduction, photo |
| About Me | `about` | Introduction and statistics |
| My Skills | `skills-section` | Ten technologies |
| My Projects | `projects-section` | Five projects with filters |
| Recommendations | `recommendations` | Quotes and the submission form |

## HTML concepts

| Concept | Why it is used | Example |
|---|---|---|
| Semantic tags | Describe the meaning of each part | `<header> <nav> <section> <article> <footer>` |
| Anchor links | Jump to a section | `<a href="#about">` |
| Meta viewport | Fit phone screens | `width=device-width, initial-scale=1.0` |
| `data-*` attributes | Store values for JavaScript | `data-tags="java web ai"` |
| Accessibility | Help screen reader users | `alt`, `aria-label`, `aria-expanded` |
| Form elements | Take user input | `<textarea maxlength="300">`, `<button>` |
| Canvas | Draw the particles | `<canvas id="particles">` |

## CSS concepts

**Variables and theming.** Colours are defined once. The light theme only replaces the values.

```css
:root { --bg: #0b0714; }
[data-theme="light"] { --bg: #f7f4fc; }
body { background: var(--bg); }
```

**Flexbox** arranges items in one direction, as in the header.

```css
header { display: flex; align-items: center; gap: 24px; }
```

**Grid** fits as many cards in a row as there is space for.

```css
.skills-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
}
```

**Responsive design** uses `clamp()` for text size and media queries for layout.

```css
h1 { font-size: clamp(40px, 6vw, 76px); }
@media (max-width: 850px) { .hero { grid-template-columns: 1fr; } }
```

**Transitions and keyframes.** A transition smooths a change of state. A keyframe animation runs by itself.

```css
.topmenu a { transition: color 0.3s; }
.ring::before { animation: spin 6s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
```

| Other concept | Use in this site |
|---|---|
| `box-sizing: border-box` | Padding stays inside an element's width |
| `position: sticky, fixed, absolute` | Header, home button, floating badges |
| `z-index` | Controls which layer is in front |
| `:hover`, `:focus`, `::before`, `::after` | State styles and decoration without extra HTML |
| Gradients and `background-clip: text` | Colour effects and the gradient name |
| `backdrop-filter: blur()` | Glass effect on the header |
| `prefers-reduced-motion` | Turns animation off when requested |

## JavaScript concepts

**DOM manipulation and events.** `textContent` shows input as plain text, so a visitor cannot inject HTML.

```js
const card = document.createElement("div");
card.className = "recommendation card new";
card.textContent = '"' + text + '"';
document.getElementById("all_recommendations").appendChild(card);
```

**Class toggling.** JavaScript changes a class and CSS performs the animation.

```js
popup.classList.add("show");
```

**IntersectionObserver** detects when an element scrolls into view (shortened).

```js
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add("visible");
  });
});
```

**localStorage** remembers the theme. `try/catch` keeps the page working if storage is blocked.

```js
try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
```

**Canvas animation.** Each frame clears the canvas, moves the dots and joins nearby ones.

```js
ctx.arc(d.x, d.y, 2, 0, Math.PI * 2);
requestAnimationFrame(draw);
```

**3D tilt.** The mouse position inside a card sets its rotation.

```js
const box = card.getBoundingClientRect();
const x = e.clientX - box.left;
const rotateY = (x / box.width - 0.5) * 9;
```

| Other concept | Use in this site |
|---|---|
| `const`, `let`, arrow functions | Variables and short functions |
| Template literals | Building transform values |
| `forEach`, `filter`, `Array.from` | Project filter, links, particle list |
| `setTimeout`, `setInterval` | Typing effect and counters |
| `element.animate()` | Confetti and filter animation |
| `matchMedia` | Detects hover support and reduced motion |

## How it was built

1. **Plan:** choose the sections: About, Skills, Projects, Recommendations.
2. **Structure:** write the HTML with semantic tags and an `id` for each section.
3. **Style:** define colour variables, then lay out with Flexbox and Grid.
4. **Animate:** add transitions, keyframes and scroll effects.
5. **Interact:** add the form, popup, filter, theme switch and menu.
6. **Adapt:** add media queries and reduced motion support.
7. **Improve:** redesign the first version with AI assistance (Claude).

### Problems fixed from the first version

| Problem | Fix |
|---|---|
| Inline `<style>` overrode matching rules in `style.css` | All styles moved to `style.css` |
| Line break inside `<textarea>` hid the placeholder | Opening and closing tags kept together |
| `innerHTML` allowed HTML injection | Replaced with `textContent` |

## Hosting on GitHub Pages

1. Upload all four files to the root of the repository.
2. Open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Visit `https://<username>.github.io/<repository>/task1.html`.

If you rename `task1.html` to `index.html`, the site opens without the file name in the address.

## Limitations and next steps

- New recommendations disappear on refresh. A backend and database would save them.
- The three existing recommendations are marked as samples. Replace them with real, named ones.
- Possible additions: project links to GitHub and a contact form.

## Author

**Prince Ahir**, Ahmedabad, India
