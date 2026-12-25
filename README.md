# Zohaib Javed: Computer Science Tutor

A static website (HTML, CSS, JavaScript). No installation or build step.

## Folder structure

```
Portfolio/
├── index.html        all page text: courses, about, projects, form
├── css/style.css     colours and layout
├── js/main.js        WhatsApp number, form, trace-table lesson
├── assets/           photo and icon
├── .nojekyll         tells GitHub Pages to serve files as they are
└── README.md
```

## Open in VS Code

1. Unzip the folder.
2. In VS Code choose **File > Open Folder** and select `Portfolio`.
3. Double-click `index.html` in your file explorer to preview it, or install the **Live Server** extension and click **Go Live**.

## Put it online

In the VS Code terminal (Git must be installed):

```
git init
git add .
git commit -m "Add portfolio website"
git branch -M main
git remote add origin https://github.com/zohaibcs1997-gif/Portfolio.git
git push -u origin main
```

Then on GitHub: **Settings > Pages > Build and deployment**. Set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**, and Save.

After a few minutes the site is at https://zohaibcs1997-gif.github.io/Portfolio/

## Update later

```
git add .
git commit -m "Update website"
git push
```

## Editing

- Phone number: `WHATSAPP` in `js/main.js`. Also search `923315311398` and `+92 331 5311398` in `index.html`.
- Courses: the `<ul class="courses">` list and the `<select name="course">` options in `index.html`.
