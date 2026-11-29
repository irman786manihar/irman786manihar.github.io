# Mohammad Imran — Portfolio Website

Clean, professional portfolio website. Simple HTML, CSS and JavaScript.
No npm, no build step, no framework.

## What is in this folder

- `index.html` — all the text and sections of the website
- `styles.css` — all the colours and design
- `script.js` — small code: mobile menu, footer year, contact form (mailto only)
- `assets/` — photos (profile photo, project photos, certificate photos)
- `videos/` — demo videos, compressed from the originals
- `Mohammad-Imran-Resume.pdf` — resume file linked from the home page

## How to open on Windows

### Easy way (double-click)
1. Open this folder.
2. Double-click `index.html`.
3. The website opens in your browser.

### Better way (VS Code Live Server)
1. Open this folder in VS Code.
2. Install the "Live Server" extension (one time only).
3. Right-click `index.html` and choose "Open with Live Server".
4. This way the videos and links work best.

## How to change text or photo

- **Change text:** open `index.html` in VS Code or Notepad. Find the words
  and change them. Save the file and refresh the browser.
- **Change the profile photo:** replace `assets/profile.jpg` with your new
  photo, and keep the same file name `profile.jpg`.
- **Change a project photo:** replace the file in `assets/` with a new photo
  of the same name. For example, replace
  `assets/aegisark-imran-trophy-2025.jpg`.
  Note: each project shows all its photos — solo, stage and team.
  The solo photo is shown first, full and clear in its original
  vertical shape, with no cropping or stretching.
- **Change colours:** open `styles.css`. At the top, change `--navy`,
  `--teal` or the other colours. Save and refresh.
- **Change email or phone:** search `index.html` for
  `irman786manihar@gmail.com` and `+91 8381988607` and change them in
  the hero and in the Contact section.

## Videos

The videos in `videos/` are compressed versions of the original videos,
so this folder stays small:

- `aegisark-part1.mp4` — AegisArk, Part 1 (78 seconds), water level monitoring
- `aegisark-part2.mp4` — AegisArk, Part 2 (50 seconds), robot in water + YOLOv8 person detection
- `water-cleaning-robot.mp4` — Water Cleaning Robot (60 seconds)

Note on videos: AegisArk has 2 videos (Part 1 water level, Part 2 robot +
YOLOv8 person detection). Water Cleaning Robot has only 1 video (60 seconds).
The file called Project_2_2 was an exact duplicate copy of that same
60-second video, so it is not listed as a second video.

If you replace a video, keep the same file name, or change the file name
in `index.html` in the `<source src="videos/...">` line.

## How to host it on GitHub Pages (free)

1. Make a new public repository on GitHub, for example `portfolio`.
2. Upload all the files from this folder to that repository.
   Keep `index.html` at the top level of the repository.
3. On GitHub, go to Settings → Pages.
4. Under "Build and deployment", choose "Deploy from a branch",
   branch `main`, folder `/ (root)`. Save.
5. After 1–2 minutes, GitHub gives you a link like
   `https://irman786manihar.github.io/portfolio/`
6. Share that link with recruiters.

## Sections in this portfolio

Home (hero: "Hello, I'm Mohammad Imran", IoT & Full-Stack Developer,
profile photo with a "2x INNOTECH Winner" badge, Hire Me / Projects /
Email / Call / LinkedIn / GitHub buttons), About, Skills, Problem
Solving (400+ DSA problems, 6+ hackathons — no LeetCode username is
listed yet, so no live stats are shown), Projects, Education,
Certifications, Achievements, Internship, Contact.

## Projects in this portfolio

1. AegisArk — AI-Driven Flood Management System (2025)
2. Water Cleaning Robot / Envol Aquacare — River Garbage Detector
3. Expense Tracker Dashboard — new frontend project, currently building.
   It is shown honestly as "currently building", with features and stack
   only. There is no demo link or screenshot for it yet.

## Contact

- Email: irman786manihar@gmail.com
- Phone: +91 8381988607
- LinkedIn: https://www.linkedin.com/in/mohammad-imran-906731298
- GitHub: https://github.com/irman786manihar
