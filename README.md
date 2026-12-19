# Divya H.L. – Portfolio Website

Static website built with HTML, CSS, JavaScript, jQuery and Three.js (all libraries are included locally – no install needed).

## Run in Visual Studio Code (Windows)
1. Unzip the folder and open it in VS Code (File > Open Folder).
2. Install the **Live Server** extension (Ritwick Dey).
3. Right-click `index.html` > **Open with Live Server**.
   (You can also simply double-click `index.html` – it works in any browser. Google Fonts need internet.)

## Structure
- `index.html`   – all page content (edit text here)
- `css/style.css` – styles; theme colours are the variables at the top (`:root`)
- `js/main.js`   – jQuery: typing effect, smooth scroll, reveal animations, 3D tilt, certificate viewer
- `js/scene.js`  – Three.js 3D hero object, floating symbols, background
- `js/jquery.min.js`, `js/three.min.js` – libraries
- `images/` – your photo and certificate images

## Easy edits
- Add a project: copy an `<article class="project ...">` block in the Projects section.
- Add GitHub repo links: replace the project "View on GitHub" `href` with the repo URL.
- Add an internship later: edit the Internships card in the Education section.
