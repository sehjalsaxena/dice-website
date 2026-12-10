# DICE Website — Complete Extracted Source, Content & Media Placement Record

- **Source URL**: https://rajneeshtalwar.github.io/DICE-WEBSITE/#/
- **Extraction Timestamp**: 2026-12-09T14:21:00.871Z
- **Total Assets Checked**: 268 | **Downloaded (200 OK)**: 252 | **Broken/404/Empty Upstream**: 16 | **Total Downloaded Size**: 268.46 MB
- **Total Media Placements Recorded**: 273 | **Unmapped Assets**: 0

---

## 1. Local Workspace Layout

- `extracted-site/index.html` — Deployed entry HTML
- `extracted-site/assets/index-CVdS-QGZ.js` — Deployed Vite/React production bundle (`306,399` bytes)
- `extracted-site/assets/index-D1MymutZ.css` — Deployed Tailwind + custom CSS bundle (`27,862` bytes)
- `extracted-site/assets/...` — All valid same-origin images & videos preserving exact site directory structure
- `extracted-site/external-assets/...` — All external images referenced by CSS/JSX (`CU_logo-5.svg`, VectorStock bg, Freepik/Magnific bg, Google UserContent `.aboutHero` bg)
- `readable-source/app-code-formatted.js` — Formatted application source slice (`2,943` lines)
- `readable-source/index-formatted.css` — Formatted CSS (`1,714` lines)
- `readable-source/site-data.json` — All extracted structured data arrays (events, projects, FDPs, competitions, hackathons, research, patents, funding, industrial visits, staff, FAQ, navigation)
- `readable-source/download-manifest.json` — HTTP status, URL, local path, MIME type, and byte size for every referenced asset
- `readable-source/media-placement-index.json` — Machine-readable media-to-location index
- `readable-source/goatcounter-total.json` — Live analytics counter snapshot (`520` total visitors at fetch time)

---

## 2. Technical Architecture, Build Details & Upstream Bugs

- **Tech Stack**: React 18 SPA bundled with **Vite** + **Tailwind CSS** + **React Router DOM v6.22.2** (`HashRouter`) + inline SVG icons (`react-icons`).
- **Source Maps**: None deployed (`.js.map` and `.css.map` return `404`).
- **Analytics**: GoatCounter (`//gc.zgo.at/count.js` -> `https://dicewebsite.goatcounter.com/count`, plus live footer counter fetched from `https://dicewebsite.goatcounter.com/counter/TOTAL.json`).
- **Special Media / Embeds Check**: Zero `<iframe>`, zero `<canvas>`, zero `<picture>`, zero downloadable `.pdf`/doc files, zero Lottie JSON files.
- **Head Metadata (`index.html`)**:
  - Title: `DICE`
  - Copyright meta tags: `© DICE`, `© Chitkara `, `© Chitkara university`, `© dice`, `© rajneesh talwar`, `© dice department`
  - Broken Favicon (`404`): `/DICE-WEBSITE/assets/dice.png`
- **Known Bugs / Quirks Observed on Original Site**:
  1. **Broken Footer Links**: Footer `<a href="/">`, `/about`, `/national`, `/event`, `/research`, `/contact` omit `/DICE-WEBSITE/#/` and resolve to root domain 404s.
  2. **Missing Footer/FAQ**: `#/Hackathons` and `#/Funding` render Header only (no Footer, no FAQ). `#/register/:eventId` renders neither Header nor Footer.
  3. **Duplicate Route**: `/FDP` is registered twice identically in `<Routes>`.
  4. **Invalid CSS Class `h-50`**: On `#/projects`, cards `id=3` (*Electric Kick Scooter*) and `id=5` (*Smart IoT enabled Wheel Chair*) use invalid Tailwind class `h-50` instead of `h-48`.
  5. **Typo in FAQ & Upcoming Events**: `"Events listed on out Event page."` and `"For Parctipation in the following events..."`.
  6. **16 Missing (`404`) Files + 1 Empty `""` Image Src**:
     - Favicon `/DICE-WEBSITE/assets/dice.png` (`404`)
     - Home Hero CSS keyframe `75.8%–80.8%`: `/public/assets/about45.jpg` (`404`, causes grey frame; valid file is `/DICE-WEBSITE/assets/slider/about45.jpg`)
     - Unused CSS `.animation-slide-two`: `/assests/slider/about2.jpg` (`404` typo; valid file is `/DICE-WEBSITE/assets/slider/about2.jpg`)
     - FDP 3.0 slide 3: `./assets/FDP/2026-S4-2.jpeg` (`404`)
     - Projects Electric Kick Scooter slide 2: `./assets/projects/kickscooter4group.jpg` (`404`)
     - Hackathons SIH 2026 (all 8 slides): `./assets/events/SIH26-1.1.jpg`, `SIH26-1.JPG`, `SIH26-2.1.JPG`, `SIH26-2.2.jpg`, `SIH26-2.JPG`, `SIH26-3.2.jpg`, `SIH26-4.jpg`, `SIH26-5.1.JPG` (`404`)
     - Hackathons SIH 2025 videos: `/assets/hackathons/sih1.mp4`, `/assets/hackathons/sih2.mp4` (`404`)
     - Hackathons Smart Cataloging video: `/assets/hackathons/hackverse2024.mp4` (`404`)
     - Competitions Card 11 (*Energy Conservation Week*): `images: [""]` (empty `src`)

---

## 3. Global Shared Components

### A. Fixed Top Navbar (`He`)
Rendered on all routes except `#/register/:eventId`.

| Slot | Tag | Original Src / Href | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Left brand logo | `<img>` | `/DICE-WEBSITE/assets/diceLogo-wKo7ckbU.png` | `extracted-site/assets/diceLogo-wKo7ckbU.png` | 200 | 60.1 KB (61,586 B) | dice logo | width=170 (natural 500x189, rendered 170x64), not a link |

- **Navigation Links (11 items — desktop `sm:flex` & mobile red slide-in drawer `w-[250px] bg-red-600`)**:
  1. `Home` -> `#/`
  2. `About` -> `#/about`
  3. `Industrial visits` -> `#/national`
  4. `Projects` -> `#/projects`
  5. `Events` -> `#/event`
  6. `Research` -> `#/research`
  7. `FDP` -> `#/FDP`
  8. `Competitions` -> `#/competitions`
  9. `Hackathons` -> `#/Hackathons`
  10. `Funding` -> `#/Funding`
  11. `Contact` -> `#/contact`
- **Second Sub-Bar Row**: `MOU` -> https://www.linkedin.com/posts/dr-rajneesh-talwar-58086a31_tgpsglobal-chitkarauniversity-2026begins-activity-7420352526451089408-MXFl?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEnwLlMB14v00NgcmMnBbhmgKp21UPCTpCc (`target="_blank"`)
- **Icons (Inline SVG)**: Mobile menu hamburger (`viewBox="0 0 512 512"`) and bouncing dice SVG (`viewBox="0 0 512 512"`) inside mobile drawer.

### B. Frequently Asked Questions Accordion (`mr`)
Rendered on `#/`, `#/about`, `#/event`, `#/research`, `#/competitions`. Heading: `Frequently Asked Questions`.

1. **Q:** How to join DICE Core Team?
   **A:** The only way to make to the core team is to crack the interview process.
2. **Q:** How to contact the core team?
   **A:** You can email your queries to our contact page
3. **Q:** What do DICE Provides?
   **A:** All the resources that can make you a better person in the terms of getting a good placement, improve your oratory skills or your lifestyle. Check our website and Social Media handles for more Details.
4. **Q:** How to join DICE?
   **A:** You can join by taking part in Events listed on out Event page.

### C. Footer (`et`)
Rendered on `#/`, `#/about`, `#/national`, `#/projects`, `#/event`, `#/research`, `#/FDP`, `#/competitions`, `#/contact`. Omitted on `#/Hackathons`, `#/Funding`, `#/register/:eventId`.

- **Top-Center Floating Pill Badge**: User SVG (`viewBox="0 0 448 512"`) + `Visitors` + live GoatCounter count (`https://dicewebsite.goatcounter.com/counter/TOTAL.json`).
- **Left Footer Links (plain `<a>`, missing `#` & `/DICE-WEBSITE`)**: `Home` (`/`), `About` (`/about`), `Industrial Visits` (`/national`), `Event` (`/event`), `Research` (`/research`), `Contact` (`/contact`).
- **Right Socials (`Follow us on:`)**:
  - Instagram (`viewBox="0 0 448 512"`) -> https://www.instagram.com/dice_cuiet/
  - LinkedIn (`viewBox="0 0 448 512"`) -> https://www.linkedin.com/in/dice-chitkara-university-12481b266/
- **Copyright**: `© 2024 DICE CUIET. All rights reserved.`

---

## 4. Page-by-Page Complete Content & Media Placement Record

### Page 1: `#/` — Home (`Em`)

#### Section 1: Full-Screen Hero Slideshow (`am`, `h-screen animation-slide`)
- **Overlay Text**:
  - `<h1>` (`.stretch`, `scale(4,1.5)`): `DICE`
  - `<p>`: `DEPARTMENT OF INTERDISCIPLINARY COURSES IN ENGINEERING`
  - `<p>`: `Dean: Dr. Rajneesh Talwaar`
  - CTA `<Link>`: `Know More` -> `#/about`
  - Bottom-Left Logo Link (`https://www.chitkara.edu.in/`): Chitkara University SVG

| Slot | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Hero CSS Slide 1/10 (0%–11.1%) | `CSS background-image` | `/DICE-WEBSITE/assets/heroBg-D4hjHADF.jpeg` | `extracted-site/assets/heroBg-D4hjHADF.jpeg` | 200 | 114.5 KB (117,281 B) | — | @keyframes slide 20s infinite |
| Hero CSS Slide 2/10 (11.2%–22.2%) | `CSS background-image` | `/DICE-WEBSITE/assets/herobg2-DV6JLKiJ.jpg` | `extracted-site/assets/herobg2-DV6JLKiJ.jpg` | 200 | 585.8 KB (599,878 B) | — | @keyframes slide 20s infinite |
| Hero CSS Slide 3/10 (22.3%–33.3%) | `CSS background-image` | `/DICE-WEBSITE/assets/herobg3-D2XIS5WH.jpg` | `extracted-site/assets/herobg3-D2XIS5WH.jpg` | 200 | 162.2 KB (166,095 B) | — | @keyframes slide 20s infinite |
| Hero CSS Slide 4/10 (33.4%–44.4%) | `CSS background-image` | `/DICE-WEBSITE/assets/herobg4-26aHPs4N.jpg` | `extracted-site/assets/herobg4-26aHPs4N.jpg` | 200 | 153.6 KB (157,265 B) | — | @keyframes slide 20s infinite |
| Hero CSS Slide 5/10 (44.5%–55.5%) | `CSS background-image` | `/DICE-WEBSITE/assets/herobg5-RL4lJ9Pp.jpg` | `extracted-site/assets/herobg5-RL4lJ9Pp.jpg` | 200 | 215.3 KB (220,484 B) | — | @keyframes slide 20s infinite |
| Hero CSS Slide 6/10 (55.6%–66.6%) | `CSS background-image` | `/DICE-WEBSITE/assets/herobg6-YXAYG6K2.jpg` | `extracted-site/assets/herobg6-YXAYG6K2.jpg` | 200 | 575.5 KB (589,288 B) | — | @keyframes slide 20s infinite |
| Hero CSS Slide 7/10 (66.7%–75.7%) | `CSS background-image` | `/DICE-WEBSITE/assets/herobg7-Dkmzc9wI.jpg` | `extracted-site/assets/herobg7-Dkmzc9wI.jpg` | 200 | 204.4 KB (209,279 B) | — | @keyframes slide 20s infinite |
| Hero CSS Slide 8/10 (75.8%–80.8%) | `CSS background-image` | `/public/assets/about45.jpg` | `(not downloaded — 404/failed)` | 404 | 0 B | — | BROKEN 404 root path in @keyframes slide |
| Hero CSS Slide 9/10 (80.9%–90.8%) | `CSS background-image` | `/DICE-WEBSITE/assets/iit_ropar_ai_smart_farming-CobPyLxi.jpg` | `extracted-site/assets/iit_ropar_ai_smart_farming-CobPyLxi.jpg` | 200 | 118.3 KB (121,167 B) | — | @keyframes slide 20s infinite |
| Hero CSS Slide 10/10 (90.9%–100%) | `CSS background-image` | `/DICE-WEBSITE/assets/dice_ebike-B-pWb9LF.jpg` | `extracted-site/assets/dice_ebike-B-pWb9LF.jpg` | 200 | 165.5 KB (169,489 B) | — | @keyframes slide 20s infinite |
| Bottom-left Chitkara Logo | `<img>` | `https://www.chitkara.edu.in/wp-content/themes/chitkara/images/CU_logo-5.svg` | `extracted-site/external-assets/www.chitkara.edu.in_CU_logo-5.svg` | 200 | 15.2 KB (15,604 B) | Chitkara University Logo | width=60, wrapped in link to chitkara.edu.in |

#### Section 2: Intro / Engineering Adventures (`jm`)
- **Heading (`<h1>`)**: `Engineering Adventures: Where Dreams Take Flight!`
- **Paragraph**: `Welcome to the Department of Interdisciplinary Courses in Engineering! This place is all about sparking your imagination and helping you dive into the coolest parts of engineering. We're talking about doing exciting research, exploring new ideas for patents, and getting hands-on in workshops. It's like a playground for your brain, where you can discover what you're really good at and make amazing stuff happen. So, if you're ready to have fun while learning and push the limits of what you think is possible, then this is the place for you! Let's embark on this awesome engineering journey together!`
- **CTA `<Link>`**: `Know More` -> `#/about`

| Slot | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Left illustration | `<img>` | `/DICE-WEBSITE/assets/image3-BFWtn3xe.png` | `extracted-site/assets/image3-BFWtn3xe.png` | 200 | 987.2 KB (1,010,857 B) | Abt Image | 1920x1920 3D illustration |

#### Section 3: Events Carousel (`dd`)
Displays 3 cards at a time from the 20 events array (`ga`), auto-advancing every 15s with left/right chevron buttons and 5s per-card image rotation. *(See Page 5 `#/event` below for the complete verbatim text & image table of all 20 events.)*

#### Section 4: "What's for You...?" (`xm`)
- **Heading (`<h1>`)**: `What's for You...?`
- **4 Feature Cards (2x2 Grid, Left)**:
  1. **Workshops** (inline SVG icon): By organizing regular workshops, we ensure that your journey to becoming a skilled programmer is smooth and straightforward.
  2. **Codathons** (inline SVG icon): We host codathons for all to test coding limits, improve skills, and advance careers in technology. Join us to enhance your coding journey!
  3. **Hackathons** (inline SVG icon): A gathering for programmers and enthusiasts to create and showcase software, receiving feedback from experienced individuals.
  4. **Seminars** (inline SVG icon): We organize seminars with industry experts to aid students in workplace readiness and skill enhancement for professional growth.

| Slot | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Right 3D VR illustration | `<img>` | `/DICE-WEBSITE/assets/image2-BZEpu3se.jpeg` | `extracted-site/assets/image2-BZEpu3se.jpeg` | 200 | 101.2 KB (103,674 B) | for you image | 1094x869 |

#### Section 5: Vertical DICE Pillars Video Showcase (`fm`)
- **Flanking Pillars**: Left & Right vertical red bars (`h-[100px] w-[5px]`) + vertical stacked `D`, `I`, `C`, `E` headings.

| Slot | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Center Video Showcase | `<video>` | `/DICE-WEBSITE/assets/DiceVid2-BtvY-_BM.mp4` | `extracted-site/assets/DiceVid2-BtvY-_BM.mp4` | 200 | 37.36 MB (39,176,946 B) | — | autoPlay, loop, controls, muted; scroll-triggered play when top < 50% vh |

#### Section 6 & 7 & Floating CTA
- FAQ Accordion (`mr`), Footer (`et`), plus Home-only bottom-right floating pulsing button `Join DICE` -> https://docs.google.com/forms/d/e/1FAIpQLSe_fz3kiciHuMxocAwUKnXD5B7txcjcN1bP9sMzHNGH5ruTDg/viewform

---

### Page 2: `#/about` — About (`Dm`)

#### Section 1: Hero Banner Slider (`h-[550px]`, 5s inline `backgroundImage` rotation)
- **Heading (`<h1>`)**: `Welcome to the DICE community`
- **Subtitle (`<p>`)**: `Where Ideas Meet Innovation`

| Slot | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Hero Slider Frame 1/2 | `Inline CSS backgroundImage` | `./assets/slider/about45.jpg` | `(not in manifest)` | UNKNOWN | 0 B | — | Cycles every 5s |
| Hero Slider Frame 2/2 | `Inline CSS backgroundImage` | `./assets/slider/about2.jpg` | `extracted-site/assets/slider/about2.jpg` | 200 | 170.9 KB (175,052 B) | — | Cycles every 5s |

#### Section 2: Who we are...?
- **Heading (`<h1>`)**: `Who we are...?`
- **Text**: `The Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University fosters collaboration among students and faculty from diverse academic backgrounds. It encourages them to work together on interdisciplinary projects, competitions, and hackathons, thereby promoting cross-disciplinary competencies and futuristic career decisions. By providing a platform for interaction with industry professionals, DICE helps students make informed career choices and stay abreast of industry trends. This initiative aligns with the objectives of the Government of India's National Education Policy (NEP) 2020, which emphasizes vocational exposure for learners and the integration of vocational education into academic institutions. NEP 2020's mandate is expected to lead to significant growth in vocational education, making it accessible to millions of students across the country. DICE embodies a community of developers, innovators, and entrepreneurs dedicated to leveraging technology to create positive change and fostering collaboration, innovation, and creativity.`

| Slot | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Right column logo | `<img>` | `/DICE-WEBSITE/assets/diceLogo-wKo7ckbU.png` | `extracted-site/assets/diceLogo-wKo7ckbU.png` | 200 | 60.1 KB (61,586 B) | dice logo | 500x189 |

#### Section 3: Our Esteemed Staff
- **Heading (`<h1>`)**: `Our Esteemed Staff`

| Slot | Tag | Original Src | Local File | HTTP | Size | Alt / Name | Details |
|---|---|---|---|---|---|---|---|
| Top Center (Founder/Dean) | `<img>` | `./assets/staff1.png` | `extracted-site/assets/staff1.png` | 200 | 152.1 KB (155,737 B) | Dr. (Prof) Rajneesh Talwaar | Dean DICE \| Head CSE Examination \| LinkedIn: https://www.linkedin.com/in/dr-rajneesh-talwar-58086a31/ |
| Staff Row Card 1/4 | `<img>` | `./assets/dr_danveer_mandal_2.jpg` | `extracted-site/assets/dr_danveer_mandal_2.jpg` | 200 | 153.9 KB (157,584 B) | Dr. Danveer Mandal | Course Coordinator \| ESIoT (Evening Shift) \| LinkedIn: https://www.linkedin.com/in/dr-danvir-mandal-8a1833104/ |
| Staff Row Card 2/4 | `<img>` | `./assets/dr_pardeep_jindal.jpg` | `extracted-site/assets/dr_pardeep_jindal.jpg` | 200 | 12.9 KB (13,196 B) | Dr. Pardeep Jindal | Course Coordinator \| DECA (Evening Shift) \| LinkedIn: https://www.linkedin.com/in/dr-pardeep-kumar-jindal-1bb1b1217/ |
| Staff Row Card 3/4 | `<img>` | `./assets/staff3.png` | `extracted-site/assets/staff3.png` | 200 | 154.7 KB (158,456 B) | Dr Satyajit Anand | Associate Professor \| (DECA Morning Shift) \| LinkedIn: https://www.linkedin.com/in/dr-satyajit-anand-9661b01b/ |
| Staff Row Card 4/4 | `<img>` | `./assets/staff4.png` | `extracted-site/assets/staff4.png` | 200 | 182.9 KB (187,280 B) | Dr. Manvinder Sharma | Associate Professor \| (ESIoT Morning Shift) \| LinkedIn: https://www.linkedin.com/in/dr-manvinder-sharma-81a70965/ |

- Followed by FAQ (`mr`) and Footer (`et`).

---

### Page 3: `#/national` — Industrial visits (`Fm`)
- **Outer CSS Background (`.Blogs`)**: VectorStock white soft light vector
- **Heading (`<h1>`)**: `Industrial visits` | **Note**: `date` exists in JS data (`Um`) but is not rendered in DOM. No FAQ; has Footer (`et`).

| Slot | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Page CSS Background (.Blogs) | `CSS background` | `https://cdn.vectorstock.com/i/preview-1x/82/52/white-soft-light-background-vector-26318252.jpg` | `extracted-site/external-assets/cdn.vectorstock.com_white-soft-light-background-vector-26318252.jpg` | 200 | 7.7 KB (7,845 B) | — | cover/center |
| Entry 1/9 (Photo Left) | `<img>` | `./assets/events/2025-03-08-RevExpo.jpg` | `extracted-site/assets/events/2025-03-08-RevExpo.jpg` | 200 | 197.2 KB (201,950 B) | Blog Image | REV Expo 2025 (data date: 2025-03-08) |
| Entry 2/9 (Photo Right) | `<img>` | `./assets/national_events/2025-02-22-machauto-expo.jpg` | `extracted-site/assets/national_events/2025-02-22-machauto-expo.jpg` | 200 | 232.5 KB (238,092 B) | Blog Image | MachAuto Expo Visit (data date: 2025-02-22) |
| Entry 3/9 (Photo Left) | `<img>` | `./assets/iit_ropar_ai_smart_farming.jpg` | `extracted-site/assets/iit_ropar_ai_smart_farming.jpg` | 200 | 118.3 KB (121,167 B) | Blog Image | Chitkara University Secures Prestigious Funding for AI-Smart Farming Project (data date: 2024-01-01) |
| Entry 4/9 (Photo Right) | `<img>` | `./assets/BlogPageImg7.png` | `extracted-site/assets/BlogPageImg7.png` | 200 | 572.8 KB (586,595 B) | Blog Image | Chitkara University Represents Punjab at Bharatiya Vigyan Sammelan 2023 (data date: 2023-12-21) |
| Entry 5/9 (Photo Left) | `<img>` | `./assets/BlogPageImg6.png` | `extracted-site/assets/BlogPageImg6.png` | 200 | 695.2 KB (711,888 B) | Blog Image | Innovative Endeavors: DICE Technovation Project Exhibition at Chitkara University (data date: 2023-12-13) |
| Entry 6/9 (Photo Right) | `<img>` | `./assets/BlogPageImg5.png` | `extracted-site/assets/BlogPageImg5.png` | 200 | 541.2 KB (554,154 B) | Blog Image | Blockbash Workshop: Unlocking the Power of Blockchain at Chitkara University (data date: 2023-11-23) |
| Entry 7/9 (Photo Left) | `<img>` | `./assets/BlogPageImg4.png` | `extracted-site/assets/BlogPageImg4.png` | 200 | 601.7 KB (616,176 B) | Blog Image | Empowering Minds: Exploring Machine Learning Workshop at Chitkara University (data date: 2023-11-16) |
| Entry 8/9 (Photo Right) | `<img>` | `./assets/BlogPageImg2.png` | `extracted-site/assets/BlogPageImg2.png` | 200 | 826.9 KB (846,722 B) | Blog Image | TechQuake 2023: A Hackathon Extravaganza at Chitkara University (data date: 2023-10-07) |
| Entry 9/9 (Photo Left) | `<img>` | `./assets/BlogPageImg1.png` | `extracted-site/assets/BlogPageImg1.png` | 200 | 640.6 KB (656,018 B) | Blog Image | Exploring Machine Learning Applications Workshop at Chitkara University (data date: 2023-10-07) |

**Verbatim Entries:**

1. **REV Expo 2025** *(data date: 2025-03-08, layout: image left)*
   - Image: `./assets/events/2025-03-08-RevExpo.jpg` -> `extracted-site/assets/events/2025-03-08-RevExpo.jpg`
   - Content: The Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University, Punjab, organized an educational visit for students from various engineering disciplines on March 8, 2025, to the Renewable Energy and Electric Vehicle (REV) Expo 2025 in Chandigarh. Dr. Rajneesh Talwar, Professor and Dean of DICE, along with faculty members, led a group of 60+ students to gain practical exposure to emerging technologies in sustainable energy and electric mobility. During the visit, students explored the latest advancements in electric vehicles, solar panels, IoT-based solar management systems, batteries and battery management system solutions.

2. **MachAuto Expo Visit** *(data date: 2025-02-22, layout: image right)*
   - Image: `./assets/national_events/2025-02-22-machauto-expo.jpg` -> `extracted-site/assets/national_events/2025-02-22-machauto-expo.jpg`
   - Content: Department of Interdisciplinary Courses in Engineering (DICE) organized an educational trip to Machautoexpo 2025 at Ludhiana on 22-02-2025. The visit aimed at exposing students to the latest advancements in engineering, manufacturing, and automation technologies. Dr. Rajneesh Talwar, Professor and Dean of DICE, along with students from various engineering branches, participated in the visit, making it an enriching learning experience. Machautoexpo 2025 showcased a wide range of emerging technologies, including Robotics, Automation, Industrial IoT (IIoT), Advance Manufacturing Technologies and 3D printing.

3. **Chitkara University Secures Prestigious Funding for AI-Smart Farming Project** *(data date: 2024-01-01, layout: image left)*
   - Image: `./assets/iit_ropar_ai_smart_farming.jpg` -> `extracted-site/assets/iit_ropar_ai_smart_farming.jpg`
   - Content: The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, has achieved a significant milestone with its project, "AI-Smart Farming using IoT and GIS," receiving esteemed funding from Indian Institute of Technology, Ropar. Among numerous submissions from across India, the project was recognised as one of the top four. The distinguished honour was conferred at IIT Ropar upon Dr. Rajneesh Talwar, Dean, and Dr. Manvinder Sharma, Associate Professor, DICE, in the presence of Dr. Madhu Chitkara, Pro-Chancellor, Chitkara University. The award was presented by Keshav Hingonia, IAS, Punjab, and Dr. Jatinder Kaur Arora, Former Executive Director, PSCST.

4. **Chitkara University Represents Punjab at Bharatiya Vigyan Sammelan 2023** *(data date: 2023-12-21, layout: image right)*
   - Image: `./assets/BlogPageImg7.png` -> `extracted-site/assets/BlogPageImg7.png`
   - Content: From December 21 to 24, 2023, the 6th Bharatiya Vigyan Sammelan and Expo, jointly organized by Vijnana Bharati and the Government of Gujarat, took place in Ahmedabad. Dr. Rajneesh Talwar, Dean of the Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University, was invited as a judge and represented both the university and the state of Punjab as the 'State Coordinator'. At the event, Dr. Talwar shared his valuable insights with participants, thought leaders, and organizers. The Bharatiya Vigyan Sammelan showcased a diverse range of activities, including a themed conference, a science exhibition, and interactive sessions with scientists from India and abroad. BVS 2023 aimed to provide an excellent platform for integrating and showcasing Indian traditional practices, grassroots innovations, and contributions of common people in science, alongside the scientific contributions of researchers and scientists in contemporary science. The event welcomed scientists, researchers, academicians, technocrats, grassroots innovators, farmers, artisans, and students to share their research, scientific innovations, and creative ideas aimed at providing sustainable solutions for the country's problems. Dr. Talwar's participation underscored Chitkara University's commitment to promoting scientific advancements and fostering collaboration in the field of science and technology.

5. **Innovative Endeavors: DICE Technovation Project Exhibition at Chitkara University** *(data date: 2023-12-13, layout: image left)*
   - Image: `./assets/BlogPageImg6.png` -> `extracted-site/assets/BlogPageImg6.png`
   - Content: On December 13, 2023, DICE at Chitkara University, Punjab, organized a Project Exhibition titled DICE Technovation: A Step Towards Innovations at Alpha Zone, Chitkara University. The event, graced by Mr. Jogvinder Singh, M.D., and Mr. Gagan from Solitarie Infosystems Pvt. Ltd., showcased 60 projects from first-year students, attracting over 500 participants. Projects featured advanced technologies such as IoT, Li-Fi, and Machine Learning, reflecting the students' dedication to innovation. Participants presented their ideas, designs, and prototypes, fostering collaboration and knowledge exchange within the engineering community. Under the leadership of Dr. Rajneesh Talwar, the Project Exhibition celebrated innovation and provided invaluable exposure to real-world engineering challenges. The event's success underscored the talent, creativity, and collaborative spirit of the engineering community at Chitkara University.

6. **Blockbash Workshop: Unlocking the Power of Blockchain at Chitkara University** *(data date: 2023-11-23, layout: image right)*
   - Image: `./assets/BlogPageImg5.png` -> `extracted-site/assets/BlogPageImg5.png`
   - Content: In collaboration with the 3rd Year Computer Science Engineering (CSE) department, the Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University organized a two-day workshop titled Blockbash Workshop on November 23 and 24, 2023. The workshop, inaugurated by Dr. Rajneesh Talwar, Dean of DICE, and Dr. Rupali Gill, Dean of 3rd Year CSE, aimed to equip students with the fundamentals of blockchain technology. Led by Vinayak Kalra from Crewsphere ICP India Hub, the workshop provided a comprehensive introduction to blockchain technology, emphasizing its decentralized and distributed nature. Students were guided through the Motoko playground on GitHub, learning to create smart contracts and decentralized applications step by step. Upon completion of the workshop, students received certification from Crewsphere ICP India Hub, accrediting them as Level-1 Blockchain Developers. Mentors continued to support students in their blockchain projects through online interactions on platforms like Google Meet. Additionally, each participant received coupons worth Rs 1000/- to aid in their projects, with winning teams standing a chance to win up to Rs 25,000/- upon project submission. The Blockbash Workshop not only empowered students with blockchain development skills but also provided them with the resources and support needed to pursue their blockchain projects effectively.

7. **Empowering Minds: Exploring Machine Learning Workshop at Chitkara University** *(data date: 2023-11-16, layout: image left)*
   - Image: `./assets/BlogPageImg4.png` -> `extracted-site/assets/BlogPageImg4.png`
   - Content: On November 16, 2023, the Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University organized a workshop titled Exploring Machine Learning. Led by Dr. Satyajit Anand, an expert in the field, the workshop aimed to provide attendees with a comprehensive understanding of machine learning and its practical applications. Prof (Dr.) Rajneesh Talwar, Dean of DICE, commenced the event with an insightful introduction highlighting the significance of machine learning in today's technological landscape. Dr. Anand's presentation covered core machine learning concepts, types, and real-world applications across various industries. Attendees were guided through practical implementation, including dataset handling, data visualization, and model building. The workshop fostered open dialogue, encouraging participants to explore further in the field of machine learning. It was a significant step in nurturing a culture of continuous learning and innovation within the university.

8. **TechQuake 2023: A Hackathon Extravaganza at Chitkara University** *(data date: 2023-10-07, layout: image right)*
   - Image: `./assets/BlogPageImg2.png` -> `extracted-site/assets/BlogPageImg2.png`
   - Content: DICE, the student-led innovation hub at Chitkara University, sent a team of six students to participate in TechQuake 2023, a prestigious hackathon event. Over the course of two days, participants collaborated to develop innovative solutions to societal challenges. The event featured keynote speeches, presentations on Open Innovation and the United Nations' Sustainable Development Goals, and group discussions. Chitkara University's teams, Impact Catalyst and Team Innovation Invincibles, impressed judges with their projects, with Team Innovation Invincibles receiving the Award of Honour. TechQuake 2023 underscored the dedication of DICE at Chitkara University to fostering innovation and driving positive change.

9. **Exploring Machine Learning Applications Workshop at Chitkara University** *(data date: 2023-10-07, layout: image left)*
   - Image: `./assets/BlogPageImg1.png` -> `extracted-site/assets/BlogPageImg1.png`
   - Content: The Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University hosted a workshop titled Exploring Machine Learning on October 7, 2023. Led by Prof (Dr.) Rajneesh Talwar, the event highlighted the importance of machine learning in today's technology landscape. Dr. Satyajit Anand, an expert in the field, guided participants through various aspects of machine learning, including dataset handling, data visualization, and model building. The interactive session concluded with attendees feeling inspired to delve deeper into the field.

---

### Page 4: `#/projects` — Projects (`Qm`)
- **Section 1 — Open Projects Box**:
  - `<h2>`: `Open Projects`
  - `<p>`: `Interested in building something real? Join one of our ongoing projects and gain hands-on experience.`
  - Bullet list (8 items): `Autonomous Grass Cutter`, `Drone-Based Campus Survey`, `E-Bike BLDC Motor Installation`, `Voice-Controlled Wheelchair`, `Smart Voice-Controlled Curtains`, `Smart Interacting Humanoid`, `Smart Vending Machine`, `DICE Mobile App`
  - CTA `<a>`: `Apply Now →` -> https://forms.gle/7LFZi1KhxaTjqkPX8
- **Section 2 — 9 Project Cards (`$m`, 4s auto-carousel + dot indicators + click-to-open lightbox + optional `Show Specs` toggle)**. *(No FAQ; has Footer `et`.)*

#### Project 1/9: E-Bike (`id: 7`)
- **Description**: A retrofitted old fuel-based bike, converted into an electric bike for sustainable and cost-effective transportation.
- **Unrendered `specss` field in JS**: `Range: 100 Km (per charge), Top Speed: 90+ Km/h, BLDC Hub Motor (60-72V, 2000W,)`
- **Expandable Specs (`Show Specs`)**:
  - **Battery**: 60-72V, 42Ah (Li-Ion), 120 Km/Charge (Range)
  - **BLDC Hub Motor**: 60-72V, 2KW, 17', 80-90 Km/H (Speed)
  - **BLDC Controller**: 60-72V, 2KW
- **SDGs**: SDG 7, SDG 9, SDG 13
  - 7 (Affordable and Clean Energy): Promotes clean, electric-powered mobility.
  - 9 (Industry, Innovation and Infrastructure): Represents innovation in sustainable vehicle retrofitting.
  - 13 (Climate Action): Reduces carbon emissions through EV conversion.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/4 | `<img>` | `./assets/projects/e-bike-0.jpg` | `extracted-site/assets/projects/e-bike-0.jpg` | 200 | 210.6 KB (215,642 B) | E-Bike - image 1 | Lightbox modal on click |
| Slide 2/4 | `<img>` | `./assets/projects/e-bike-1.jpg` | `extracted-site/assets/projects/e-bike-1.jpg` | 200 | 192.8 KB (197,448 B) | E-Bike - image 2 | Lightbox modal on click |
| Slide 3/4 | `<video>` | `./assets/projects/e-bike-riding-0.mp4` | `extracted-site/assets/projects/e-bike-riding-0.mp4` | 200 | 3.11 MB (3,259,627 B) | — | Card: muted autoPlay loop; Modal: controls autoPlay |
| Slide 4/4 | `<video>` | `./assets/projects/e-bike-2.mp4` | `extracted-site/assets/projects/e-bike-2.mp4` | 200 | 3.34 MB (3,501,897 B) | — | Card: muted autoPlay loop; Modal: controls autoPlay |

#### Project 2/9: Solar Tricycle (`id: 6`)
- **Description**: A solar-powered wheelchair/tricycle hybrid that provides sustainable mobility for differently-abled individuals in off-grid areas.
- **SDGs**: SDG 3, SDG 7, SDG 10
  - 3 (Good Health and Well-being): Enhances mobility and well-being for users.
  - 7 (Affordable and Clean Energy): Uses solar power to provide sustainable transport.
  - 10 (Reduced Inequalities): Improves accessibility for people with disabilities.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/3 | `<img>` | `./assets/projects/wheelchair-tricycle-0.jpg` | `extracted-site/assets/projects/wheelchair-tricycle-0.jpg` | 200 | 191.9 KB (196,499 B) | Solar Tricycle - image 1 | Lightbox modal on click |
| Slide 2/3 | `<img>` | `./assets/projects/wheelchair-tricycle-1.jpg` | `extracted-site/assets/projects/wheelchair-tricycle-1.jpg` | 200 | 152.6 KB (156,301 B) | Solar Tricycle - image 2 | Lightbox modal on click |
| Slide 3/3 | `<video>` | `./assets/projects/solar-wheel-chair-riding-0.mp4` | `extracted-site/assets/projects/solar-wheel-chair-riding-0.mp4` | 200 | 1.15 MB (1,208,533 B) | — | Card: muted autoPlay loop; Modal: controls autoPlay |

#### Project 3/9: IoT enabled Curtains (`id: 4`)
- **Description**: Smart curtains that can be controlled via mobile or voice, designed for convenience, energy efficiency, and accessibility.
- **SDGs**: SDG 7, SDG 9, SDG 11
  - 7 (Affordable and Clean Energy): Helps reduce power usage via natural light optimization.
  - 9 (Industry, Innovation and Infrastructure): Smart home tech application.
  - 11 (Sustainable Cities and Communities): Increases home automation and accessibility.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/2 | `<img>` | `./assets/projects/iot-curtains.jpg` | `extracted-site/assets/projects/iot-curtains.jpg` | 200 | 167.4 KB (171,446 B) | IoT enabled Curtains - image 1 | Lightbox modal on click |
| Slide 2/2 | `<video>` | `./assets/projects/Curtains.mp4` | `extracted-site/assets/projects/Curtains.mp4` | 200 | 3.68 MB (3,855,586 B) | — | Card: muted autoPlay loop; Modal: controls autoPlay |

#### Project 4/9: Smart LED Matrix Notice Board (`id: 2`)
- **Description**: An IoT-enabled LED display board for real-time announcements in schools, public places, and offices.
- **SDGs**: SDG 4, SDG 9, SDG 11
  - 4 (Quality Education): Improves communication in educational spaces.
  - 9 (Industry, Innovation and Infrastructure): Applies smart display tech.
  - 11 (Sustainable Cities and Communities): Enhances information access in public areas.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/2 | `<img>` | `./assets/projects/electric-matrix-notice-board.jpg` | `extracted-site/assets/projects/electric-matrix-notice-board.jpg` | 200 | 135.4 KB (138,626 B) | Smart LED Matrix Notice Board - image 1 | Lightbox modal on click |
| Slide 2/2 | `<video>` | `./assets/projects/smart-led-sign.mp4` | `extracted-site/assets/projects/smart-led-sign.mp4` | 200 | 6.27 MB (6,573,700 B) | — | Card: muted autoPlay loop; Modal: controls autoPlay |

#### Project 5/9: Smart Barricade (`id: 6`)
- **Description**: An intelligent barricade system designed for traffic management and safety, equipped with IoT features for real-time monitoring and control.
- **Expandable Specs (`Show Specs`)**:
  - **Material**: High-strength, weather-resistant material for durability.
  - **IoT Features**: Real-time monitoring, remote control, and automated alerts.
  - **Power Source**: Battery backup.
- **SDGs**: SDG 9, SDG 11
  - 9 (Industry, Innovation and Infrastructure): Incorporates advanced assistive technology.
  - 11 (Sustainable Cities and Communities): Enhances information access in public areas.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/2 | `<video>` | `./assets/projects/smart-barricade.mp4` | `extracted-site/assets/projects/smart-barricade.mp4` | 200 | 1.01 MB (1,054,585 B) | — | Card: muted autoPlay loop; Modal: controls autoPlay |
| Slide 2/2 | `<img>` | `./assets/projects/Smart-Barricade-0.jpeg` | `extracted-site/assets/projects/Smart-Barricade-0.jpeg` | 200 | 92.1 KB (94,261 B) | Smart Barricade - image 2 | Lightbox modal on click |

#### Project 6/9: Office Automation using IOT (`id: 9`)
- **Description**: *(empty in data; renders "No description provided.")*
- **SDGs**: *(none)*

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/1 | `<video>` | `./assets/projects/office-autonation.mp4` | `extracted-site/assets/projects/office-autonation.mp4` | 200 | 17.68 MB (18,543,621 B) | — | Card: muted autoPlay loop; Modal: controls autoPlay |

#### Project 7/9: E-Cycle (`id: 8`)
- **Description**: A lightweight, electric-powered bicycle designed for eco-friendly and efficient urban commuting.
- **Expandable Specs (`Show Specs`)**:
  - **Battery**: 36V, 10Ah (Li-Ion), 50 Km/Charge (Range)
  - **Motor**: 250W Hub Motor, 25 Km/H (Speed)
  - **Frame**: Aluminum alloy, lightweight and durable.
- **SDGs**: SDG 7, SDG 11
  - 7 (Affordable and Clean Energy): Promotes clean energy usage for transportation.
  - 11 (Sustainable Cities and Communities): Encourages sustainable urban mobility.
  - 13 (Climate Action): Reduces carbon emissions through eco-friendly commuting.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/5 | `<img>` | `./assets/projects/e-cycle-0.jpg` | `extracted-site/assets/projects/e-cycle-0.jpg` | 200 | 18.44 MB (19,336,971 B) | E-Cycle - image 1 | Lightbox modal on click |
| Slide 2/5 | `<img>` | `./assets/projects/e-cycle-1.jpg` | `extracted-site/assets/projects/e-cycle-1.jpg` | 200 | 21.62 MB (22,670,167 B) | E-Cycle - image 2 | Lightbox modal on click |
| Slide 3/5 | `<video>` | `./assets/projects/E-cycle.mp4` | `extracted-site/assets/projects/E-cycle.mp4` | 200 | 1.27 MB (1,332,613 B) | — | Card: muted autoPlay loop; Modal: controls autoPlay |
| Slide 4/5 | `<video>` | `./assets/projects/E-cycle-2.mp4` | `extracted-site/assets/projects/E-cycle-2.mp4` | 200 | 7.49 MB (7,856,571 B) | — | Card: muted autoPlay loop; Modal: controls autoPlay |
| Slide 5/5 | `<video>` | `./assets/projects/e-cycle-3.mp4` | `extracted-site/assets/projects/e-cycle-3.mp4` | 200 | 22.48 MB (23,576,592 B) | — | Card: muted autoPlay loop; Modal: controls autoPlay |

#### Project 8/9: Electric Kick Scooter (`id: 3`)
- **Description**: A compact, electric-powered scooter ideal for last-mile connectivity, reducing pollution and traffic in urban areas.
- **SDGs**: SDG 9, SDG 11, SDG 13
  - 9 (Industry, Innovation and Infrastructure): Innovative transport for smart cities.
  - 11 (Sustainable Cities and Communities): Promotes eco-friendly urban transport.
  - 13 (Climate Action): Reduces carbon footprint.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/4 | `<img>` | `./assets/projects/electric-scooter-0.jpg` | `extracted-site/assets/projects/electric-scooter-0.jpg` | 200 | 199.4 KB (204,232 B) | Electric Kick Scooter - image 1 | Lightbox modal on click |
| Slide 2/4 | `<img>` | `./assets/projects/kickscooter4group.jpg` | `(not downloaded — 404/failed)` | 404 | 0 B | Electric Kick Scooter - image 2 | Lightbox modal on click |
| Slide 3/4 | `<img>` | `./assets/projects/electric-scooter-1.jpg` | `extracted-site/assets/projects/electric-scooter-1.jpg` | 200 | 246.6 KB (252,497 B) | Electric Kick Scooter - image 3 | Lightbox modal on click |
| Slide 4/4 | `<video>` | `./assets/projects/Electric-Kick-Scooter.mp4` | `extracted-site/assets/projects/Electric-Kick-Scooter.mp4` | 200 | 4.23 MB (4,437,254 B) | — | Card: muted autoPlay loop; Modal: controls autoPlay |

#### Project 9/9: Smart IoT enabled Wheel Chair (`id: 5`)
- **Description**: An intelligent wheelchair equipped with IoT features like health monitoring, GPS, and fall detection to enhance safety and autonomy.
- **SDGs**: SDG 3, SDG 9, SDG 10
  - 3 (Good Health and Well-being): Supports users’ health and safety.
  - 9 (Industry, Innovation and Infrastructure): Incorporates advanced assistive technology.
  - 10 (Reduced Inequalities): Increases independence for disabled individuals.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/4 | `<img>` | `./assets/projects/electric-wheel-chair.jpg` | `extracted-site/assets/projects/electric-wheel-chair.jpg` | 200 | 247.2 KB (253,096 B) | Smart IoT enabled Wheel Chair - image 1 | Lightbox modal on click |
| Slide 2/4 | `<video>` | `./assets/projects/electric-wheel-chair-riding-0.mp4` | `extracted-site/assets/projects/electric-wheel-chair-riding-0.mp4` | 200 | 1.19 MB (1,247,216 B) | — | Card: muted autoPlay loop; Modal: controls autoPlay |
| Slide 3/4 | `<video>` | `./assets/projects/electric-wheel-chair-riding-1.mp4` | `extracted-site/assets/projects/electric-wheel-chair-riding-1.mp4` | 200 | 4.03 MB (4,226,960 B) | — | Card: muted autoPlay loop; Modal: controls autoPlay |
| Slide 4/4 | `<video>` | `./assets/events/voicewheelchair2.mp4` | `extracted-site/assets/events/voicewheelchair2.mp4` | 200 | 5.55 MB (5,815,236 B) | — | Card: muted autoPlay loop; Modal: controls autoPlay |

---

### Page 5: `#/event` — Events (`Vm`)
- **Section 1 — Upcoming Events**:
  - `<h1>`: `Upcoming Events`
  - Black scrolling marquee: `Python · Arduino Uno · Raspberry Pi Workshops | Join & Build: Autonomous Grass Cutter · Drone-Based Campus Survey · E-Bike BLDC Motor Installation · Voice-Controlled Wheelchair · Smart Voice-Controlled Curtains · Smart Interacting Humanoid · Smart Vending Machine · DICE Mobile App — Interested students are welcome to participate!`
  - Notice (`_l` array is `[]`): `For Parctipation in the following events you may contact Ms. Navneet ( Ph no: 8146939181 )`
- **Section 2 — Events Carousel (`dd`, 20 cards — shared identically with Home `#/` Section 3)**:

#### Event 1/20: Cloud Computing and Its Applications (`id: 20`, `date: 2026-03-28`)
- **Verbatim Content**: The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, organized a webinar on “Cloud Computing and Its Applications” on 28 March 2026. The session was delivered by Shashank Tripathi, Technical Trainer at PyNet Labs, Gurugram, Haryana. The webinar witnessed enthusiastic participation from students and faculty members across various disciplines. During the session, the expert provided a comprehensive overview of cloud computing, highlighting its importance in modern computing environments. He explained why cloud computing is widely adopted, emphasizing benefits such as cost efficiency, scalability, flexibility, reliability, and on-demand self-service. The session covered cloud computing services delivered over the internet, supported by real-world examples to help participants understand its relevance in daily life. The expert elaborated on various cloud service models, including Infrastructure as a Service (IaaS), Platform as a Service (PaaS), and Software as a Service (SaaS), along with development models. Further, different cloud deployment models were discussed, including public cloud, private cloud, hybrid cloud, and community cloud, explaining their features and use cases. The speaker also provided insights into career opportunities in cloud computing, discussing various job roles such as Cloud Engineer, Cloud Developer, SysOps Administrator, Cloud Architect, DevOps Engineer, Cloud Security Engineer, and Data Engineer, along with their average salary ranges in India. Additionally, the session included guidance on industry-recognized certifications such as AWS Certification. The expert also shared useful learning resources and platforms related to Amazon Web Services and Microsoft Azure, enabling participants to explore hands-on practice and further skill development in cloud technologies. He also demonstrated how to host a web service using a Linux operating system and deploy a website on the cloud, providing practical exposure to real-world implementation. An interactive question-and-answer session was conducted, where participants actively engaged with the speaker, raising queries related to cloud concepts, tools, and career opportunities. The event was aligned with SDG 4 (Quality Education), SDG 5 (Gender Equality), SDG 9 (Industry, Innovation and Infrastructure), and SDG 17 (Partnerships for the Goals), promoting knowledge sharing, inclusivity, innovation, and collaborative learning among participants.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/3 | `<img>` | `./assets/events/CLOUD1.jpeg` | `extracted-site/assets/events/CLOUD1.jpeg` | 200 | 209.8 KB (214,812 B) | Cloud Computing and Its Applications  image 1 | 5s rotation inside card |
| Image 2/3 | `<img>` | `./assets/events/CLOUD2.jpeg` | `extracted-site/assets/events/CLOUD2.jpeg` | 200 | 208.2 KB (213,148 B) | Cloud Computing and Its Applications  image 2 | 5s rotation inside card |
| Image 3/3 | `<img>` | `./assets/events/CLOUD3.jpeg` | `extracted-site/assets/events/CLOUD3.jpeg` | 200 | 206.2 KB (211,103 B) | Cloud Computing and Its Applications  image 3 | 5s rotation inside card |

#### Event 2/20: AI Driven Research Tools and Safety for Manuscript Writing (`id: 19`, `date: 2026-03-21`)
- **Verbatim Content**: The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, organized a webinar on “AI Driven Research Tools and Safety for Manuscript Writing” on 21 March 2026. The session was delivered by Dr. Brijesh Mishra, Associate Professor, CMR University, Bengaluru. The webinar witnessed active participation from more than 125 participants from across India, including students, researchers, and faculty members. During the session, the expert provided valuable insights into a wide range of research and writing tools, including Mendeley, OriginLab, LaTeX, Graph Data Extraction tools, Reuse Permission protocols, MATLAB, ChatGPT, Stealth Writer, Virtual Labs, Grammarly, and QuillBot. The session also included practical demonstrations, enabling participants to gain hands-on understanding of these tools. An interactive question-and-answer segment was conducted, during which participants actively engaged with the expert to clarify their queries related to manuscript writing and research practices. The event was aligned with SDG 4 (Quality Education), SDG 9 (Industry, Innovation and Infrastructure), and SDG 17 (Partnerships for the Goals), fostering innovation, collaboration, and experiential learning among students and faculty members.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/3 | `<img>` | `./assets/MW21MARCH2.jpeg` | `extracted-site/assets/MW21MARCH2.jpeg` | 200 | 267.5 KB (273,888 B) | AI Driven Research Tools and Safety for Manuscript Writing  image 1 | 5s rotation inside card |
| Image 2/3 | `<img>` | `./assets/MW21MARCH1.jpeg` | `extracted-site/assets/MW21MARCH1.jpeg` | 200 | 162.6 KB (166,501 B) | AI Driven Research Tools and Safety for Manuscript Writing  image 2 | 5s rotation inside card |
| Image 3/3 | `<img>` | `./assets/MW21MARCH3.jpeg` | `extracted-site/assets/MW21MARCH3.jpeg` | 200 | 297.8 KB (304,943 B) | AI Driven Research Tools and Safety for Manuscript Writing  image 3 | 5s rotation inside card |

#### Event 3/20: Machina Inversa (`id: 18`, `date: 2026-02-13`)
- **Verbatim Content**: On 13th February 2026, the Department of Interdisciplinary Courses in Engineering (DICE), in collaboration with ProtoHub Lab (Tinkerers Lab) and CUIET-AE, organized Machina Inversa—a reverse engineering event that quietly redefined what it means to be an engineer. The session invited students to look beyond polished exteriors and into the logic, circuitry, and design thinking hidden within everyday devices such as ceiling fans, induction cooktops, microwave ovens, drill machines, and even the humble optical mouse. The session was formally initiated by Dr. Rajneesh Talwar, Dean – DICE, who addressed the participants and emphasized the importance of reverse engineering. He highlighted how reverse engineering strengthens analytical thinking, problem-solving skills, and innovation by encouraging students to understand the practical implementation of theoretical concepts. Further Dr.Talwar explained what facilities DICE has been providing along with Projects DICE has done with the students. The event carried a deeper message: engineering is not memorizing formulas, but cultivating the courage to question, analyze, and improve the world around us. He emphasized that DICE is more than a department—it is a mindset where disciplines intersect, ideas evolve, and innovation becomes a habit. Machina Inversa reflected this very philosophy. The technical session was further conducted by Dr. Anukriti Sharma, who provided detailed insights into the devices selected for the activity and explained the various components involved in reverse engineering. Through Dr. Anukriti’s insightful explanations, machines were not merely opened—they were understood. And in that understanding, students discovered something far more powerful than mechanisms and circuits: they rediscovered the essence of engineering itself—curiosity with purpose, knowledge with application, and learning that transforms the way we see the world. Students participated enthusiastically and showcased creativity, teamwork, and technical curiosity throughout the activity. The interactive and hands-on approach made the session highly engaging and enriched the students’ practical understanding of engineering systems while covering SDG 4,SDG 9 and SDG 12. The workshop successfully fostered a spirit of innovation, critical thinking, and hands-on learning among students, reinforcing the importance of practical exposure in engineering education.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/8 | `<img>` | `./assets/events/mi1.jpeg` | `extracted-site/assets/events/mi1.jpeg` | 200 | 249.7 KB (255,686 B) | Machina Inversa  image 1 | 5s rotation inside card |
| Image 2/8 | `<img>` | `./assets/events/mi2.jpeg` | `extracted-site/assets/events/mi2.jpeg` | 200 | 379.5 KB (388,587 B) | Machina Inversa  image 2 | 5s rotation inside card |
| Image 3/8 | `<img>` | `./assets/events/mi3.jpeg` | `extracted-site/assets/events/mi3.jpeg` | 200 | 277.1 KB (283,756 B) | Machina Inversa  image 3 | 5s rotation inside card |
| Image 4/8 | `<img>` | `./assets/events/mi4.jpeg` | `extracted-site/assets/events/mi4.jpeg` | 200 | 257.8 KB (263,956 B) | Machina Inversa  image 4 | 5s rotation inside card |
| Image 5/8 | `<img>` | `./assets/events/mi5.jpeg` | `extracted-site/assets/events/mi5.jpeg` | 200 | 304.5 KB (311,777 B) | Machina Inversa  image 5 | 5s rotation inside card |
| Image 6/8 | `<img>` | `./assets/events/mi6.jpeg` | `extracted-site/assets/events/mi6.jpeg` | 200 | 292.4 KB (299,430 B) | Machina Inversa  image 6 | 5s rotation inside card |
| Image 7/8 | `<img>` | `./assets/events/mi7.jpeg` | `extracted-site/assets/events/mi7.jpeg` | 200 | 203.6 KB (208,489 B) | Machina Inversa  image 7 | 5s rotation inside card |
| Image 8/8 | `<img>` | `./assets/events/mi8.jpeg` | `extracted-site/assets/events/mi8.jpeg` | 200 | 310.1 KB (317,510 B) | Machina Inversa  image 8 | 5s rotation inside card |

#### Event 4/20: Understanding Arduino for Innovations and IoT Applications (`id: 17`, `date: 2026-02-21`)
- **Verbatim Content**: The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, organized a hands-on workshop on “Understanding Arduino for Innovations and IoT Applications” on 21st February 2026 in the DICE Lab. The workshop aimed to equip budding engineers with practical exposure to embedded systems and IoT technologies. Dr. Rajneesh Talwar, Professor and Dean, DICE, opened the session with fundamentals of computing, embedded systems, and Arduino technology, highlighting diverse boards such as Lilypad, Mega, Nano, and Uno. He emphasized experiential learning, prototyping, debugging, and optimization as essential skills for engineers. In the second half, Dr. Manvinder Sharma, Associate Professor, provided demonstrations on Arduino Uno programming, device interfacing, and simulations using Tinkercad. Students gained hands-on experience through mini-projects including a Traffic Light Control System and Gas Detection System, learning sensor interfacing, LED control, and real-time data processing. The workshop aligned with SDGs 4, 9, 11, and 12, fostering innovation, sustainability, and quality education.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/9 | `<img>` | `./assets/events/ar1.jpeg` | `extracted-site/assets/events/ar1.jpeg` | 200 | 337.7 KB (345,810 B) | Understanding Arduino for Innovations and IoT Applications image 1 | 5s rotation inside card |
| Image 2/9 | `<img>` | `./assets/events/ar2.jpeg` | `extracted-site/assets/events/ar2.jpeg` | 200 | 323.3 KB (331,045 B) | Understanding Arduino for Innovations and IoT Applications image 2 | 5s rotation inside card |
| Image 3/9 | `<img>` | `./assets/events/ar3.jpeg` | `extracted-site/assets/events/ar3.jpeg` | 200 | 329.3 KB (337,206 B) | Understanding Arduino for Innovations and IoT Applications image 3 | 5s rotation inside card |
| Image 4/9 | `<img>` | `./assets/events/ar4.jpeg` | `extracted-site/assets/events/ar4.jpeg` | 200 | 221.9 KB (227,190 B) | Understanding Arduino for Innovations and IoT Applications image 4 | 5s rotation inside card |
| Image 5/9 | `<img>` | `./assets/events/ar5.jpeg` | `extracted-site/assets/events/ar5.jpeg` | 200 | 309.1 KB (316,488 B) | Understanding Arduino for Innovations and IoT Applications image 5 | 5s rotation inside card |
| Image 6/9 | `<img>` | `./assets/events/ar6.jpeg` | `extracted-site/assets/events/ar6.jpeg` | 200 | 328.7 KB (336,570 B) | Understanding Arduino for Innovations and IoT Applications image 6 | 5s rotation inside card |
| Image 7/9 | `<img>` | `./assets/events/ar7.jpeg` | `extracted-site/assets/events/ar7.jpeg` | 200 | 320.7 KB (328,351 B) | Understanding Arduino for Innovations and IoT Applications image 7 | 5s rotation inside card |
| Image 8/9 | `<img>` | `./assets/events/ar8.jpeg` | `extracted-site/assets/events/ar8.jpeg` | 200 | 240.1 KB (245,883 B) | Understanding Arduino for Innovations and IoT Applications image 8 | 5s rotation inside card |
| Image 9/9 | `<img>` | `./assets/events/ar9.jpeg` | `extracted-site/assets/events/ar9.jpeg` | 200 | 219.7 KB (224,976 B) | Understanding Arduino for Innovations and IoT Applications image 9 | 5s rotation inside card |

#### Event 5/20: Shiksha Mahakumbh Abhiyan 2025 (`id: 16`, `date: 2025-11-02`)
- **Verbatim Content**: Department of Interdisciplinary Courses in Engineering (DICE), played a key role in organising and coordinating at Shiksha Mahakumbh Abhiyan 2025 which was held from 31st October to 2nd November 2025 at the National Institute of Pharmaceutical Education & Research (NIPER), Mohali, Punjab. The event served as a national platform uniting educators, researchers, innovators, and students from across India to deliberate on the evolving landscape of education and its role in building Viksit Bharat @ 2047. Dr Rajneesh Talwar, Professor & Dean, DICE, Chitkara University, and the team of the department actively contributed to two major events i.e Project display and Paper presentation. the Project Display Event, where innovative projects from schools and colleges across India showcased creativity, technology, and social impact.Dr Talwar chaired the technical session on “EdTech and Digital Education,” where 15 research papers were presented, highlighting transformative ideas in AI-enabled learning, digital pedagogy, and technology-driven education.The contribution of the Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, in the Shiksha Mahakumbh Abhiyan 2025 underscores the university’s commitment to educational innovation, interdisciplinary collaboration, and national educational development.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/6 | `<img>` | `./assets/events/shiksha (1).jpeg` | `extracted-site/assets/events/shiksha (1).jpeg` | 200 | 220.6 KB (225,850 B) | Shiksha Mahakumbh Abhiyan 2025  image 1 | 5s rotation inside card |
| Image 2/6 | `<img>` | `./assets/events/shiksha (2).jpeg` | `extracted-site/assets/events/shiksha (2).jpeg` | 200 | 161.0 KB (164,896 B) | Shiksha Mahakumbh Abhiyan 2025  image 2 | 5s rotation inside card |
| Image 3/6 | `<img>` | `./assets/events/shiksha (3).jpeg` | `extracted-site/assets/events/shiksha (3).jpeg` | 200 | 269.7 KB (276,188 B) | Shiksha Mahakumbh Abhiyan 2025  image 3 | 5s rotation inside card |
| Image 4/6 | `<img>` | `./assets/events/shiksha (4).jpeg` | `extracted-site/assets/events/shiksha (4).jpeg` | 200 | 422.5 KB (432,609 B) | Shiksha Mahakumbh Abhiyan 2025  image 4 | 5s rotation inside card |
| Image 5/6 | `<img>` | `./assets/events/Shiksha (5).jpeg` | `extracted-site/assets/events/Shiksha (5).jpeg` | 200 | 232.3 KB (237,906 B) | Shiksha Mahakumbh Abhiyan 2025  image 5 | 5s rotation inside card |
| Image 6/6 | `<img>` | `./assets/events/Shiksha (6).jpeg` | `extracted-site/assets/events/Shiksha (6).jpeg` | 200 | 145.6 KB (149,124 B) | Shiksha Mahakumbh Abhiyan 2025  image 6 | 5s rotation inside card |

#### Event 6/20: Exploring Hackathons and Projects with DICE (`id: 15`, `date: 2025-08-29`)
- **Verbatim Content**: Dr. Rajneesh Talwar led an engaging session titled 'Exploring Hackathons and Projects with DICE' for first-year students of Computer Science Engineering (CSE), Artificial Intelligence (AI), and Future Technology. The session emphasized the power of innovation, highlighting how technology and creativity can come together to drive meaningful societal impact. Dr. Talwar encouraged students to cultivate an innovative mindset early in their academic journey.
Smart India Hackathon (SIH) 2025: Dr. Talwar provided detailed insights into SIH 2025, a national-level platform that enables students to develop innovative solutions to real-world challenges through teamwork.
The hackathon covers various themes, including:
- Smart Automation,Smart Resource Conservation
Smart Education,Disaster Management
Blockchain & Cybersecurity,Renewable / Sustainable Energy
Travel & Tourism,Clean & Green Technology
Robotics and Drones,Transportation & Logistics,Smart Vehicles
Agriculture, FoodTech & Rural Development,MedTech / BioTech / HealthTech
Heritage & Culture,Fitness & Sports
Toys & Games, Space Technology
Dr. Talwar shared tips on analyzing problem statements, aligning solutions with industry and societal needs, and building effective multidisciplinary teams.
The session inspired students to utilize DICE as a hub for innovation and experimentation, preparing them for SIH 2025 and other hackathons, entrepreneurial ventures, and future-ready projects

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/events/dice_poster_remaster.png` | `extracted-site/assets/events/dice_poster_remaster.png` | 200 | 2.28 MB (2,387,677 B) | Exploring Hackathons and Projects with DICE image 1 | 5s rotation inside card |

#### Event 7/20: Techinnovate 2.0 (`id: 13`, `date: 2025-05-19`)
- **Verbatim Content**: Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University organized “TECHINNOVATE 2.0”, a showcase of creativity and innovation in technology. The event featured the top 36 projects selected from over 200+ submissions. The projects were meticulously curated for their innovation, real world applicability and technical finesse.The event was inaugurated with great enthusiasm by Dr. K.K. Mishra,(Pro Vice Chancellor Accreditation and Quality Assurance Cell), Dr. Rakesh Sharma (Registrar), and Dr. Praveen Kumar Khosla (Pro Vice Chancellor, Advanced research). The event also saw the participation of Dr. Rajeev (Controller of Examinations), and Dr. Shushil Narang, Dean AI . Dr. Rajneesh Talwar, Professor and Dean, DICE, warmly welcomed the dignitaries and accompanied them as they interacted with the students.Students demonstrated a wide array of IoT-based innovations across diverse domains such as smart healthcare, home automation, liquid vending systems, wearable technologies, human follower rovers and stair-climbing robots. The event highlighted the ingenuity and technical acumen of young engineers aiming to solve real-world challenges through smart technology.Among the displayed projects, five outstanding innovations were awarded for their excellence in design, implementation and societal impact. TECHINNOVATE 2.0 served not only as a platform to celebrate student innovation but also as a bridge between academic learning and industry relevance.This event fostered an environment of learning, collaboration, and future-focused thinking, encouraging students to build solutions that contribute meaningfully to society and covered  SDG 3 – Good Health and Well-being, SDG 4 – Quality Education, SDG 7 – Affordable and Clean Energy, SDG 9 – Industry, Innovation and Infrastructure, SDG 11 – Sustainable Cities and Communities, SDG 12 – Responsible Consumption and Production and SDG 17 – Partnerships for the Goals

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/10 | `<img>` | `./assets/events/TECHINNOVATE-1.jpg` | `extracted-site/assets/events/TECHINNOVATE-1.jpg` | 200 | 230.4 KB (235,904 B) | Techinnovate 2.0 image 1 | 5s rotation inside card |
| Image 2/10 | `<img>` | `./assets/events/TECHINNOVATE-2.jpeg` | `extracted-site/assets/events/TECHINNOVATE-2.jpeg` | 200 | 449.9 KB (460,687 B) | Techinnovate 2.0 image 2 | 5s rotation inside card |
| Image 3/10 | `<img>` | `./assets/events/TECHINNOVATE-3.jpeg` | `extracted-site/assets/events/TECHINNOVATE-3.jpeg` | 200 | 131.7 KB (134,857 B) | Techinnovate 2.0 image 3 | 5s rotation inside card |
| Image 4/10 | `<img>` | `./assets/events/TECHINNOVATE-4.jpeg` | `extracted-site/assets/events/TECHINNOVATE-4.jpeg` | 200 | 170.6 KB (174,692 B) | Techinnovate 2.0 image 4 | 5s rotation inside card |
| Image 5/10 | `<img>` | `./assets/events/TECHINNOVATE-5.jpeg` | `extracted-site/assets/events/TECHINNOVATE-5.jpeg` | 200 | 162.5 KB (166,352 B) | Techinnovate 2.0 image 5 | 5s rotation inside card |
| Image 6/10 | `<img>` | `./assets/events/TECHINNOVATE-6.jpeg` | `extracted-site/assets/events/TECHINNOVATE-6.jpeg` | 200 | 170.9 KB (174,990 B) | Techinnovate 2.0 image 6 | 5s rotation inside card |
| Image 7/10 | `<img>` | `./assets/events/TECHINNOVATE-7.jpeg` | `extracted-site/assets/events/TECHINNOVATE-7.jpeg` | 200 | 145.8 KB (149,321 B) | Techinnovate 2.0 image 7 | 5s rotation inside card |
| Image 8/10 | `<img>` | `./assets/events/TECHINNOVATE-8.jpeg` | `extracted-site/assets/events/TECHINNOVATE-8.jpeg` | 200 | 131.6 KB (134,790 B) | Techinnovate 2.0 image 8 | 5s rotation inside card |
| Image 9/10 | `<img>` | `./assets/events/TECHINNOVATE-9.jpeg` | `extracted-site/assets/events/TECHINNOVATE-9.jpeg` | 200 | 149.5 KB (153,115 B) | Techinnovate 2.0 image 9 | 5s rotation inside card |
| Image 10/10 | `<img>` | `./assets/events/TECHINNOVATE-10.jpeg` | `extracted-site/assets/events/TECHINNOVATE-10.jpeg` | 200 | 142.8 KB (146,245 B) | Techinnovate 2.0 image 10 | 5s rotation inside card |

#### Event 8/20: Technovision 4.0 (`id: 12`, `date: 2025-05-31`)
- **Verbatim Content**: The Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University proudly hosted TECHNOVISION 4.0 — a vibrant celebration of innovation, creativity, and real-world problem-solving. From an automated voice-controlled wheelchair to a gesture-based navigation system for the visually impaired, the event spotlighted 34 standout projects handpicked from over 180+ submissions — each a testament to the ingenuity of our budding engineers.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/12 | `<img>` | `./assets/events/TECHNOVISION_4.0-1.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-1.jpeg` | 200 | 396.4 KB (405,871 B) | Technovision 4.0 image 1 | 5s rotation inside card |
| Image 2/12 | `<img>` | `./assets/events/TECHNOVISION_4.0-2.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-2.jpeg` | 200 | 495.7 KB (507,639 B) | Technovision 4.0 image 2 | 5s rotation inside card |
| Image 3/12 | `<img>` | `./assets/events/TECHNOVISION_4.0-3.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-3.jpeg` | 200 | 437.4 KB (447,897 B) | Technovision 4.0 image 3 | 5s rotation inside card |
| Image 4/12 | `<img>` | `./assets/events/TECHNOVISION_4.0-4.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-4.jpeg` | 200 | 273.6 KB (280,121 B) | Technovision 4.0 image 4 | 5s rotation inside card |
| Image 5/12 | `<img>` | `./assets/events/TECHNOVISION_4.0-5.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-5.jpeg` | 200 | 178.6 KB (182,841 B) | Technovision 4.0 image 5 | 5s rotation inside card |
| Image 6/12 | `<img>` | `./assets/events/TECHNOVISION_4.0-6.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-6.jpeg` | 200 | 183.1 KB (187,534 B) | Technovision 4.0 image 6 | 5s rotation inside card |
| Image 7/12 | `<img>` | `./assets/events/TECHNOVISION_4.0-7.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-7.jpeg` | 200 | 435.4 KB (445,857 B) | Technovision 4.0 image 7 | 5s rotation inside card |
| Image 8/12 | `<img>` | `./assets/events/TECHNOVISION_4.0-8.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-8.jpeg` | 200 | 177.1 KB (181,345 B) | Technovision 4.0 image 8 | 5s rotation inside card |
| Image 9/12 | `<img>` | `./assets/events/TECHNOVISION_4.0-9.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-9.jpeg` | 200 | 481.9 KB (493,471 B) | Technovision 4.0 image 9 | 5s rotation inside card |
| Image 10/12 | `<img>` | `./assets/events/TECHNOVISION_4.0-10.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-10.jpeg` | 200 | 158.6 KB (162,413 B) | Technovision 4.0 image 10 | 5s rotation inside card |
| Image 11/12 | `<img>` | `./assets/events/TECHNOVISION_4.0-11.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-11.jpeg` | 200 | 142.8 KB (146,242 B) | Technovision 4.0 image 11 | 5s rotation inside card |
| Image 12/12 | `<img>` | `./assets/events/TECHNOVISION_4.0-12.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-12.jpeg` | 200 | 165.9 KB (169,901 B) | Technovision 4.0 image 12 | 5s rotation inside card |

#### Event 9/20: Expert Session By Dr.Rajneesh Talwar for Abstract writing (`id: 11`, `date: 2025-07-14`)
- **Verbatim Content**: A pre-conference workshop session was organised by CRIO, Chitkara on “Topic: Think, Test, Theorize: Interactive Bootcamp on Psychological Research Design”on 14th July 2025.An expert session was organized for psychology students wherein Dr. Rajneesh Talwar, Dean DICE deliberated on the topic. The session aimed to equip students with the essential skills and techniques required to write an effective abstract for international conference. Dr.Talwar began the session by emphasizing the significance of abstracts in academic submissions, particularly in international conferences and journal where the abstract often determines acceptance and sets the stage for presentation impact. Key points covered included: Understanding the Abstract Structure, Characteristics of a Good Abstract, Common Mistakes to Avoid, Tips for Success. The session also included a practical segment where students were shared a sample abstracts based on hypothetical research topics. The session was informative and well-received by the participants. Dr. Rajneesh Talwar’s expertise and engaging delivery greatly enhanced the students’ understanding of abstract writing. The session concluded with an interactive Q&A, allowing students to clarify doubts and gain deeper insight into academic writing standards for international platforms.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/3 | `<img>` | `./assets/events/EXPERT_SESSION-0.jpeg` | `extracted-site/assets/events/EXPERT_SESSION-0.jpeg` | 200 | 348.2 KB (356,574 B) | Expert Session By Dr.Rajneesh Talwar for Abstract writing image 1 | 5s rotation inside card |
| Image 2/3 | `<img>` | `./assets/events/EXPERT_SESSION-1.jpeg` | `extracted-site/assets/events/EXPERT_SESSION-1.jpeg` | 200 | 404.2 KB (413,872 B) | Expert Session By Dr.Rajneesh Talwar for Abstract writing image 2 | 5s rotation inside card |
| Image 3/3 | `<img>` | `./assets/events/EXPERT_SESSION-2.jpeg` | `extracted-site/assets/events/EXPERT_SESSION-2.jpeg` | 200 | 474.8 KB (486,158 B) | Expert Session By Dr.Rajneesh Talwar for Abstract writing image 3 | 5s rotation inside card |

#### Event 10/20: Vigyaan Manthan 2025 (`id: 10`, `date: 2025-04-24`)
- **Verbatim Content**: Department of Interdisciplinary courses in engineering (DICE) showcased 30 Projects in "Vigyaan Manthan 2025" held at Chitkara University, Punjab in alpha zone on 24-04-2025. This inspiring event was supported by the Punjab State Council for Science and Technology, highlighting a strong commitment to fostering innovation and scientific spirit among young minds. Students from DICE showcased an impressive array of innovative projects focused on Electric Vehicles, Internet of Things (IoT), sustainable energy solutions, and smart automation demonstrating the future-ready mindset and technical prowess of Chitkara’s budding engineers.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/events/2025-04-24-Vigyaan-Manthan-2025.jpg` | `extracted-site/assets/events/2025-04-24-Vigyaan-Manthan-2025.jpg` | 200 | 325.8 KB (333,621 B) | Vigyaan Manthan 2025 image 1 | 5s rotation inside card |

#### Event 11/20: Indo-African Academia Industry Meet (`id: 9`, `date: 2025-04-07`)
- **Verbatim Content**: Department of Interdisciplinary Courses in Engineering (DICE Chitkara University) presented their innovative project, “Smart Electric Wheelchair,” at the Indo-African Academia Industry Meet on hashtag#Healthcare hashtag#Innovations, held on April 7, 2025. The event was jointly organized by the Department of Healthcare Management, Chitkara Business School, and the DST-funded Chitkara University Technology Enabling Centre (CU-TEC). This project was mentored by Dr. Rajneesh Talwar, Professor and Dean, DICE. Foreign delegates from Africa attended the event and commended the innovation, calling it “a very good and impactful initiative that aligns well with current global healthcare needs.” The project bridges the gap between engineering and healthcare, embodying a true interdisciplinary approach to solving real-world problems.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/events/2025-04-07-Indo-African-Meet.jpg` | `extracted-site/assets/events/2025-04-07-Indo-African-Meet.jpg` | 200 | 177.6 KB (181,906 B) | Indo-African Academia Industry Meet image 1 | 5s rotation inside card |

#### Event 12/20: Arduino/NodeMCU using Sensors (`id: 8`, `date: 2025-04-14`)
- **Verbatim Content**: The Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University organized a hands-on workshop titled - “Arduino/NodeMCU Using Sensors” on April 4, 2025, at Turing Block (TG022). The session was led by Prof. (Dr.) Rajneesh Talwar, Dean, DICE, and Dr. Pardeep Kumar Jindal, DICE department. Dr. Talwar introduced participants to the capabilities of Arduino and NodeMCU platforms in IoT applications, emphasizing their use with various sensors.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/events/2025-02-02-Arduino-NodeMCU-Using-Sensors.jpg` | `extracted-site/assets/events/2025-02-02-Arduino-NodeMCU-Using-Sensors.jpg` | 200 | 100.9 KB (103,356 B) | Arduino/NodeMCU using Sensors image 1 | 5s rotation inside card |

#### Event 13/20: Innovative Ideas Implementation Using Drone (`id: 7`, `date: 2025-02-13`)
- **Verbatim Content**: The Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University organized a workshop titled "Innovative Ideas Implementation Using Drone" on February 13, 2025. The session, focused on leveraging drone technology for innovation and real-world applications.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/events/2025-02-13-Drone-Workshop.jpg` | `extracted-site/assets/events/2025-02-13-Drone-Workshop.jpg` | 200 | 266.9 KB (273,288 B) | Innovative Ideas Implementation Using Drone image 1 | 5s rotation inside card |

#### Event 14/20: Innovation in Computer Vision Techniques (`id: 6`, `date: 2025-02-27`)
- **Verbatim Content**: Chitkara University's DICE department hosted a hands-on workshop on "Innovation in Computer Vision Techniques" to bridge academia and industry. Dr. Rajneesh Talwar emphasized computer vision’s significance in various industries. Industry expert Mr. Sarabjit Singh introduced key concepts like image processing and object detection. His team led practical sessions.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/events/2025-04-14-Innovations-in-Computer-Vision-Techniques.jpg` | `extracted-site/assets/events/2025-04-14-Innovations-in-Computer-Vision-Techniques.jpg` | 200 | 373.7 KB (382,621 B) | Innovation in Computer Vision Techniques image 1 | 5s rotation inside card |

#### Event 15/20: National Science Day Presentation Competition (`id: 5`, `date: 2024-02-28`)
- **Verbatim Content**: DICE organized a presentation competition on indigenous technologies, promoting innovation and scientific curiosity among students. 66 presentations showcased creative ideas, enhancing research skills and communication abilities.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/blog1.jpeg` | `extracted-site/assets/blog1.jpeg` | 200 | 240.9 KB (246,674 B) | National Science Day Presentation Competition image 1 | 5s rotation inside card |

#### Event 16/20: Arduino and IoT Workshop (`id: 4`, `date: 2024-02-03`)
- **Verbatim Content**: DICE organized a workshop focusing on Arduino and IoT, led by Dr. Rajneesh Talwar and Dr. Manvinder Sharma. Students gained hands-on experience in coding, implementing LED circuits, traffic lights, and more, fostering innovation in engineering.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/blog2.jpeg` | `extracted-site/assets/blog2.jpeg` | 200 | 285.9 KB (292,740 B) | Arduino and IoT Workshop image 1 | 5s rotation inside card |

#### Event 17/20: Dice-Skoar Gamers Arcade (`id: 3`, `date: 2023-12-08`)
- **Verbatim Content**: Organized the 'DICE-SKOAR Gamers Arcade'. Over 500 students participated, experiencing AR/VR gaming, PS5, and laptop gaming. The event showcased how gaming technologies enhance learning and offered online gaming competitions with cash prizes.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/blog3.jpeg` | `extracted-site/assets/blog3.jpeg` | 200 | 404.2 KB (413,914 B) | Dice-Skoar Gamers Arcade image 1 | 5s rotation inside card |

#### Event 18/20: Expert Talk on Data Structures (`id: 2`, `date: 2023-08-04`)
- **Verbatim Content**: DICE organized an Expert Talk on Data Structures at Plato Hall. Dr. Rajneesh Talwar introduced the session, followed by Dr. Sandeep Sachdeva's informative talk covering types, applications, time complexity, optimization, and live coding demonstrations.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/blog5.jpeg` | `extracted-site/assets/blog5.jpeg` | 200 | 106.9 KB (109,515 B) | Expert Talk on Data Structures image 1 | 5s rotation inside card |

#### Event 19/20: International Conference (`id: 1`, `date: 2023-01-01`)
- **Verbatim Content**: Dr. Rajneesh Talwar's project paper on 'E-Bike' was selected at the International Conference, organized by DST-Centre, Panjab University, RFRF, FPTU-Vietnam, NTU-UK, and CICU. The conference facilitated discussions on practical knowledge opportunities, and funding initiatives, aiming to foster innovation and collaboration between industry, and government bodies.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/blog4.jpeg` | `extracted-site/assets/blog4.jpeg` | 200 | 78.2 KB (80,035 B) | International Conference image 1 | 5s rotation inside card |

#### Event 20/20: Exploring Hackathons and Projects with DICE (`id: 14`, `date: 2025-08-30`)
- **Verbatim Content**: *(empty string)*

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/events/dice_poster_(002).png` | `extracted-site/assets/events/dice_poster_(002).png` | 200 | 1.53 MB (1,603,968 B) | Exploring Hackathons and Projects with DICE image 1 | 5s rotation inside card |

#### Section 3: Some glimpse of our past events
- **Heading (`<h1>`)**: `Some glimpse of our past events`
- **Paragraph**: `Embark on a visual journey through our past events, presented in a captivating video. Each scene offers a glimpse into our history, unfolding like a storybook. Experience our triumphs, setbacks, and the unfolding of time through dynamic imagery and narration. Dive into our narrative, where every frame reveals a piece of our collective heritage. Showcasing vibrant collaboration among students and faculty from diverse fields. Through projects, competitions, and industry engagements, DICE fosters innovation and cross-disciplinary learning, preparing students for dynamic career paths aligned with the evolving demands of the industry.`

| Slot | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Right column oval video | `<video>` | `/DICE-WEBSITE/assets/DiceVid3-DFfEgahO.mp4` | `extracted-site/assets/DiceVid3-DFfEgahO.mp4` | 200 | 3.48 MB (3,650,358 B) | — | rounded-full w-[320px] h-[520px] object-cover autoPlay muted loop |

- Followed by FAQ (`mr`) and Footer (`et`).

---

### Page 6: `#/research` — Research (`Mm`)
- **Heading (`<h1>`)**: `Research` | **Tabs**: `Publications` (default active) | `Patents`

#### Tab 1: Publications
| Slot | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Top centered QPS/APS chart | `<img>` | `./assets/chart.png` | `extracted-site/assets/chart.png` | 200 | 44.4 KB (45,478 B) | Publications chart | 596x804; QPS (2023:25.25, 2024:99.33, 2025:16.65, 2026:21.1) & APS (2023:20.5, 2024:31.33, 2025:9.05, 2026:3) |

| # | Title | Faculty | Status | Database |
|---|---|---|---|---|
| 1 | Tri-band Antenna for Compact Wireless Sensor Nodes | Dr. Anupma, Dr. Shonak, Dr. Rachit | Published | Scopus |
| 2 | SIW based Leaky Wave antenna for Aerospace application in X band | Dr. Ramandeep Kaur, Dr. Harjinder Singh, Dr. Manvinder Sharma | Published | Scopus |
| 3 | Recent Prospects of Medical Imaging and Sensing Technologies Based on Electrical Impedance Data Acquisition System | Dr. Ramesh Kumar. R K Ratnesh, Jai Singh | Published | SCI |
| 4 | Target identification and control model of autopilot for passive homing missiles | Manvinder Sharma, Harjinder Singh, Anuj Gupta | Published | SCIE |
| 5 | Application of Artificial Neural Network Unified with Fuzzy Logic for Systematic Stock Market Prediction | Akhilesh Kumar, I. Keshtha, Jyoti Bhola, MW Bhatt | Published | SCI |
| 6 | Sustainable Development of a Direct Methanol Fuel Cell Using the Enhanced LSHADE Algorithm and Newton Raphson Method | Manish Singla, Jyoti Gupta. M. Alsharif, K. Yahay, A. Jahid | Published | SCI |
| 7 | A Comparative Analysis of Fetomaternal monitoring Techniques utilizing the Bio-Impedance Technique | Ashish Kumar Singh, Ramesh Kumar, Sunil Dhawan, Vikas Malhotra | Published | SCI |
| 8 | Landscape of epilepsy research: Analysis and Future Trajectory | Manisha Sharma, Satyajit Anand, Rajeev Pourush | Published | SCI |
| 9 | Recent Prospects of Medical Imaging and Sensing Technologies Based on Electrical Impedance Data Acquisition System | Ramesh Kumar, R.K. Ratnesh, J. Singh, R. Chandra, G. Singh, V. Vishnoi | Published | Scopus |

#### Tab 2: Patents (`bm = []` empty card grid + 20-row table `Published Patents — DICE Department`)
| Sr No. | Title | Inventor(s) | Dept. | Applicant | Filing Date | Application No. | Publication Date | Journal No. |
|---|---|---|---|---|---|---|---|---|
| 1 | A COMPUTING SYSTEM FOR PARAMETER EXTRACTION OF PROTON EXCHANGE MEMBRANE FUEL CELL | RAJNEESH TALWAR, MANISH KUMAR SINGLA, JYOTI GUPTA, MANPREET SINGH | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 10/06/2023 | 202311039769 | 07/07/2023 | 27/2023 |
| 2 | METHOD FOR FABRICATING TRIPLE BAND UWB MIMO ANTENNA AND TRIPLE BAND UWB MIMO ANTENNA | EKTA THAKUR, NAVEEN JAGLAN | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 19/06/2023 | 202311041420 | 21/07/2023 | 29/2023 |
| 3 | ULTRA-WIDE BAND MULTIPLE INPUT MULTIPLE OUTPUT ANTENNA WITH TVC-EBG STRUCTURE | EKTA THAKUR, NAVEEN JAGLAN | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 26/07/2023 | 202311050472 | 25/08/2023 | 34/2023 |
| 4 | 1*2 MIMO ANTENNA WITH ENHANCED BANDWIDTH IN MICROWAVE MILLIMETER BANDS FOR UWB APPLICATIONS | EKTA THAKUR, NAVEEN JAGLAN, MANISH KUMAR SINGLA, JYOTI GUPTA, RAJNEESH TALWAR | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 23/01/2024 | 202411004461 | 02/02/2024 | 05/2024 |
| 5 | MICROSTRIP ANTENNA SYSTEM | EKTA THAKUR, NAVEEN JAGLAN, MANISH KUMAR SINGLA, RAJNEESH TALWAR, ANUPMA GUPTA | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 31/03/2024 | 202411026906 | 03/05/2024 | 18/2024 |
| 6 | DRIVER ASSIST AND COLLISION AVOIDANCE SYSTEM FOR CRANE VEHICLES | RAJNEESH TALWAR, MANVINDER SHARMA | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 31/03/2024 | 202411026904 | 03/05/2024 | 18/2024 |
| 7 | SOLAR POWER-BASED SYSTEM TO REPEL BIRDS AND ANIMALS BY A SCARECROW | RAJNEESH TALWAR, MANVINDER SHARMA | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 10/04/2024 | 202411029193 | 10/05/2024 | 19/2024 |
| 8 | WEARABLE NEUROLOGICAL MONITORING DEVICE | SATYAJIT ANAND, RAJNEESH TALWAR, MANVINDER SHARMA, CHIRAG MONGIA | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 31/12/2024 | 202411104866 | 10/01/2025 | 2/2025 |
| 9 | VEHICLE HEADLAMP CONTROL SYSTEM | MANVINDER SHARMA, RAJNEESH TALWAR, SATYAJIT ANAND | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 27/05/2025 | 202511050636 | 13/06/2025 | 24/2025 |
| 10 | AUTONOMOUS LANE MANAGEMENT AND BARRIER SYSTEM | RAJNEESH TALWAR, MANVINDER SHARMA, SATYAJIT ANAND, DANVIR MANDAL, AJAY KAKKAR, YUGNANDA | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 03/06/2025 | 202511053839 | 20/06/2025 | 25/2025 |
| 11 | SMOKE CONTAINMENT SYSTEM FOR AIRCRAFT CABIN | RAJNEESH TALWAR, MANVINDER SHARMA, SATYAJIT ANAND | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 14/08/2025 | 202511077724 | 05/09/2025 | 36/2025 |
| 12 | INTEGRATED BEDSIDE ALARM SYSTEM | RAJNEESH TALWAR, MANVINDER SHARMA, DANVIR MANDAL | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 14/08/2025 | 202511077745 | 05/09/2025 | 36/2025 |
| 13 | BLOOD EXTRACTION AND TESTING DEVICE | SATYAJIT ANAND, RAJNEESH TALWAR, MANVINDER SHARMA | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 14/08/2025 | 202511077749 | 05/09/2025 | 36/2025 |
| 14 | SYSTEM FOR AUTOMATED RESPIRATORY MEDICINE DELIVERY | SATYAJIT ANAND, RAJNEESH TALWAR, MANVINDER SHARMA | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 14/08/2025 | 202511077744 | 05/09/2025 | 36/2025 |
| 15 | STREET LIGHT POLE WITH INTEGRATED MIST SPRAYER | RAJNEESH TALWAR, MANVINDER SHARMA, SATYAJIT ANAND, DANVIR MANDAL | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 29/09/2025 | 202511093627 | 14/11/2025 | 46/2025 |
| 16 | BOOK STORAGE DEVICE | RAJNEESH TALWAR, MANVINDER SHARMA, RITU TALWAR | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 28/09/2025 | 202511093110 | 14/11/2025 | 46/2025 |
| 17 | SAFETY ROOF HATCH | RAJNEESH TALWAR, DEVANSH VERMA, DISHU SINGLA, YUGANDA PURI | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 07/10/2025 | 202511096648 | 05/12/2025 | 49/2025 |
| 18 | SPEED BREAKER | HARDIK BATRA, ARCHITA GROVER, RAJNEESH TALWAR, MANVINDER SHARMA | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 17/10/2025 | 202511100857 | 05/12/2025 | 49/2025 |
| 19 | WEARABLE SAFETY DEVICE FOR NEUROLOGICAL AND ENVIRONMENTAL PROTECTION | SATYAJIT ANAND, RAJNEESH TALWAR, MANVINDER SHARMA | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 30/10/2025 | 202511105027 | 12/12/2025 | 50/2025 |
| 20 | AUTOMATED ROAD SURFACE REPAIRING DEVICE | MANVINDER SHARMA, SATYAJIT ANAND, RAJNEESH TALWAR, YUGNANDA PURI | DICE | CHITKARA UNIVERSITY, CHITKARA INNOVATION INCUBATOR FOUNDATION | 03/11/2025 | 202511106371 | 19/12/2025 | 51/2025 |

- Followed by FAQ (`mr`) and Footer (`et`).

---

### Page 7: `#/FDP` — Faculty Development Programme (`Ml`)
- **Heading (`<h1>`)**: `Faculty Development Programme` | *(No FAQ; has Footer `et`.)*

#### FDP 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (`2024-06-25` to `2024-06-29`)
- **Description**: The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, Punjab, successfully organized a five-day Faculty Development Programme (FDP) on “Emerging Interdisciplinary Technologies in Engineering” from June 25th to June 29th, 2024. The FDP aimed to upskill faculty in rapidly evolving technological domains through expert talks and hands-on training.The program covered a wide range of topics including the Internet of Things (IoT), Arduino-based development, Python programming, Machine Learning, Augmented and Virtual Reality (AR/VR), Teachable Machines, and Bibliometric Analysis. Practical sessions included coding in Google Colab, developing AR projects using Unity and Vuforia, and research data analysis using Scopus, R Studio, and SciMAT. The FDP was inaugurated by Prof. (Dr.) Rajneesh Talwar, Dean DICE, who also led multiple sessions, encouraging participants to integrate these technologies into their academic and research practices.

| Slide | Tag | Original Src | Local File | HTTP | Size | Caption Overlay | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/29 | `<img>` | `./assets/FDP/2024-poster.jpeg` | `extracted-site/assets/FDP/2024-poster.jpeg` | 200 | 330.0 KB (337,871 B) | Poster | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 2/29 | `<img>` | `./assets/FDP/Day1/day1-1.jpeg` | `extracted-site/assets/FDP/Day1/day1-1.jpeg` | 200 | 374.8 KB (383,783 B) | Day1: Arduino and IoT | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 3/29 | `<img>` | `./assets/FDP/Day1/day1-2.jpeg` | `extracted-site/assets/FDP/Day1/day1-2.jpeg` | 200 | 459.1 KB (470,148 B) | Day1: Arduino and IoT | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 4/29 | `<img>` | `./assets/FDP/Day1/day1-4.jpeg` | `extracted-site/assets/FDP/Day1/day1-4.jpeg` | 200 | 386.5 KB (395,799 B) | Day1: Arduino and IoT | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 5/29 | `<img>` | `./assets/FDP/Day1/day1-4.jpeg` | `extracted-site/assets/FDP/Day1/day1-4.jpeg` | 200 | 386.5 KB (395,799 B) | Day1: Arduino and IoT | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 6/29 | `<img>` | `./assets/FDP/Day2/Day2.1.jpeg` | `extracted-site/assets/FDP/Day2/Day2.1.jpeg` | 200 | 367.4 KB (376,245 B) | Day2: Python Programming and Its Applications | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 7/29 | `<img>` | `./assets/FDP/Day2/Day2.2.jpeg` | `extracted-site/assets/FDP/Day2/Day2.2.jpeg` | 200 | 331.4 KB (339,361 B) | Day2: Python Programming and Its Applications | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 8/29 | `<img>` | `./assets/FDP/Day2/Day2.3.jpeg` | `extracted-site/assets/FDP/Day2/Day2.3.jpeg` | 200 | 367.5 KB (376,354 B) | Day2: Python Programming and Its Applications | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 9/29 | `<img>` | `./assets/FDP/Day2/Day2.4.jpeg` | `extracted-site/assets/FDP/Day2/Day2.4.jpeg` | 200 | 374.5 KB (383,456 B) | Day2: Python Programming and Its Applications | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 10/29 | `<img>` | `./assets/FDP/Day2/Day2.5.jpeg` | `extracted-site/assets/FDP/Day2/Day2.5.jpeg` | 200 | 316.3 KB (323,845 B) | Day2: Python Programming and Its Applications | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 11/29 | `<img>` | `./assets/FDP/Day2/Day2.6.jpeg` | `extracted-site/assets/FDP/Day2/Day2.6.jpeg` | 200 | 378.7 KB (387,802 B) | Day2: Python Programming and Its Applications | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 12/29 | `<img>` | `./assets/FDP/Day3/Day3 (1).jpeg` | `extracted-site/assets/FDP/Day3/Day3 (1).jpeg` | 200 | 241.6 KB (247,375 B) | Day3: Augmented Reality and Virtual Reality (AR/VR) | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 13/29 | `<img>` | `./assets/FDP/Day3/Day3 (2).jpeg` | `extracted-site/assets/FDP/Day3/Day3 (2).jpeg` | 200 | 353.2 KB (361,727 B) | Day3: Augmented Reality and Virtual Reality (AR/VR) | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 14/29 | `<img>` | `./assets/FDP/Day3/Day3 (3).jpeg` | `extracted-site/assets/FDP/Day3/Day3 (3).jpeg` | 200 | 316.6 KB (324,235 B) | Day3: Augmented Reality and Virtual Reality (AR/VR) | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 15/29 | `<img>` | `./assets/FDP/Day3/Day3 (4).jpeg` | `extracted-site/assets/FDP/Day3/Day3 (4).jpeg` | 200 | 400.3 KB (409,951 B) | Day3: Augmented Reality and Virtual Reality (AR/VR) | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 16/29 | `<img>` | `./assets/FDP/Day3/Day3 (5).jpeg` | `extracted-site/assets/FDP/Day3/Day3 (5).jpeg` | 200 | 361.0 KB (369,707 B) | Day3: Augmented Reality and Virtual Reality (AR/VR) | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 17/29 | `<img>` | `./assets/FDP/Day4/Day4 (1).jpeg` | `extracted-site/assets/FDP/Day4/Day4 (1).jpeg` | 200 | 380.3 KB (389,385 B) | Day4: Artificial Intelligence | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 18/29 | `<img>` | `./assets/FDP/Day4/Day4 (2).jpeg` | `extracted-site/assets/FDP/Day4/Day4 (2).jpeg` | 200 | 363.8 KB (372,496 B) | Day4: Artificial Intelligence | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 19/29 | `<img>` | `./assets/FDP/Day4/Day4 (3).jpeg` | `extracted-site/assets/FDP/Day4/Day4 (3).jpeg` | 200 | 124.4 KB (127,354 B) | Day4: Artificial Intelligence | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 20/29 | `<img>` | `./assets/FDP/Day4/Day4 (4).jpeg` | `extracted-site/assets/FDP/Day4/Day4 (4).jpeg` | 200 | 384.4 KB (393,592 B) | Day4: Artificial Intelligence | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 21/29 | `<img>` | `./assets/FDP/Day5/Day5 (1).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (1).jpeg` | 200 | 185.9 KB (190,337 B) | Day5: Bibliometric Analysis | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 22/29 | `<img>` | `./assets/FDP/Day5/Day5 (2).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (2).jpeg` | 200 | 234.0 KB (239,583 B) | Day5: Bibliometric Analysis | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 23/29 | `<img>` | `./assets/FDP/Day5/Day5 (3).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (3).jpeg` | 200 | 327.8 KB (335,644 B) | Day5: Bibliometric Analysis | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 24/29 | `<img>` | `./assets/FDP/Day5/Day5 (4).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (4).jpeg` | 200 | 352.0 KB (360,442 B) | Day5: Bibliometric Analysis | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 25/29 | `<img>` | `./assets/FDP/Day5/Day5 (5).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (5).jpeg` | 200 | 159.4 KB (163,253 B) | Day5: Bibliometric Analysis | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 26/29 | `<img>` | `./assets/FDP/Day5/Day5 (6).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (6).jpeg` | 200 | 139.1 KB (142,482 B) | Day5: Bibliometric Analysis | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 27/29 | `<img>` | `./assets/FDP/Day5/Day5 (7).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (7).jpeg` | 200 | 316.3 KB (323,941 B) | Day5: Bibliometric Analysis | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 28/29 | `<img>` | `./assets/FDP/Day5/Day5 (8).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (8).jpeg` | 200 | 163.9 KB (167,827 B) | Day5: Bibliometric Analysis | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |
| Slide 29/29 | `<img>` | `./assets/FDP/Day5/Day5 (9).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (9).jpeg` | 200 | 395.0 KB (404,512 B) | Day5: Bibliometric Analysis | alt="Emerging Interdisciplinary Technologies in Engineering 1.0", 3s auto-slideshow |

#### FDP 2/3: Emerging Interdisciplinary Technologies in Engineering 2.0 (`2025-06-23` to `2025-06-27`)
- **Description**: The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, Punjab, successfully organized a five-day Faculty Development Program (FDP) titled “Emerging Interdisciplinary Technologies in Engineering 2.0” from June 23rd to June 27th, 2025. The program was attended by participants from both within and outside Chitkara University. The FDP aimed to provide in-depth theoretical understanding and hands-on exposure to some of the most rapidly and latest evolving interdisciplinary domains in engineering, such as (IoT), Python Programming, Machine Learning, (AI), Generative AI, Explainable AI (XAI), and Blockchain.The FDP was inaugurated by Prof. (Dr.) Rajneesh Talwar, Dean DICE, who also delivered multiple sessions throughout the program.

| Slide | Tag | Original Src | Local File | HTTP | Size | Caption Overlay | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/6 | `<img>` | `./assets/FDP/day0.jpeg` | `extracted-site/assets/FDP/day0.jpeg` | 200 | 393.3 KB (402,778 B) | Poster | alt="Emerging Interdisciplinary Technologies in Engineering 2.0", 3s auto-slideshow |
| Slide 2/6 | `<img>` | `./assets/fdp11.jpeg` | `extracted-site/assets/fdp11.jpeg` | 200 | 217.4 KB (222,607 B) | Day 1: Introduction to IoT | alt="Emerging Interdisciplinary Technologies in Engineering 2.0", 3s auto-slideshow |
| Slide 3/6 | `<img>` | `./assets/fdp12.jpeg` | `extracted-site/assets/fdp12.jpeg` | 200 | 210.1 KB (215,116 B) | Day 2: Python Programming Workshop | alt="Emerging Interdisciplinary Technologies in Engineering 2.0", 3s auto-slideshow |
| Slide 4/6 | `<img>` | `./assets/fdp13.jpeg` | `extracted-site/assets/fdp13.jpeg` | 200 | 189.5 KB (194,025 B) | Day 3: Machine Learning Applications | alt="Emerging Interdisciplinary Technologies in Engineering 2.0", 3s auto-slideshow |
| Slide 5/6 | `<img>` | `./assets/fdp14.jpeg` | `extracted-site/assets/fdp14.jpeg` | 200 | 246.6 KB (252,529 B) | Day 4: AI and Generative AI | alt="Emerging Interdisciplinary Technologies in Engineering 2.0", 3s auto-slideshow |
| Slide 6/6 | `<img>` | `./assets/fdp15.jpeg` | `extracted-site/assets/fdp15.jpeg` | 200 | 223.5 KB (228,894 B) | Day 5: Blockchain & Wrap-Up | alt="Emerging Interdisciplinary Technologies in Engineering 2.0", 3s auto-slideshow |

#### FDP 3/3: Emerging Interdisciplinary Technologies in Engineering 3.0 (`2026-06-29` to `2026-07-03`)
- **Description**: The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, successfully organized a Five-Day Faculty Development Program (FDP) on "Emerging Interdisciplinary Technologies in Engineering 3.0" from 29 June to 3 July 2026 in hybrid mode. The program was designed to provide faculty members, research scholars, postgraduate students, and industry professionals with comprehensive knowledge of emerging technologies through expert lectures, hands-on demonstrations, and practical learning experiences. The FDP witnessed the enthusiastic participation of 35 faculty members, research scholars, and academicians from various institutions across India, providing a vibrant platform for interdisciplinary learning, knowledge sharing, and academic collaboration.Day 1 (29 June 2026) was dedicated to Arduino and Raspberry Pi. The inaugural session, delivered by Dr. Manvinder Sharma, introduced participants to the fundamentals of embedded systems, Arduino, Raspberry Pi architecture, sensors, actuators, and the Internet of Things (IoT).In the afternoon session Dr. Manvinder Sharma, focused on the practical applications and use cases of Arduino through simulator-based demonstrations and hands-on activities. Participants gained practical exposure by developing introductory embedded system projects, thereby establishing a strong foundation in embedded systems and IoT technologies.Day 2 (30 June 2026) focused on Python Programming and Its Applications. Both sessions were conducted by Dr. Satyajit Anand, who introduced participants to Python programming fundamentals, data structures, and widely used libraries such as NumPy, Pandas, Matplotlib, and Scikit-learn. Through practical demonstrations, participants explored numerical computing, data preprocessing, data visualization, and machine learning concepts. The sessions also included the implementation of a Support Vector Machine (SVM) classification model, enabling participants to appreciate the significance of Python in data science, artificial intelligence, and engineering applications.Day 3 (1 July 2026) was devoted to Artificial Intelligence and AI Tools. The sessions, delivered by Prof. (Dr.) Rajneesh Talwar, provided participants with a comprehensive introduction to the principles of Artificial Intelligence, machine learning, intelligent systems, and their applications across diverse engineering domains. The resource person also demonstrated various AI tools and highlighted their practical utility in teaching, research, content generation, and decision-making. The interactive sessions enabled participants to understand the transformative potential of AI in academia and industry.Day 4 (2 July 2026) focused on Blockchain Technology, offering participants both conceptual understanding and practical insights. The morning session, "Introduction to Blockchain," was conducted by Prof. (Dr.) Rajneesh Talwar, who explained blockchain as a decentralized and distributed digital ledger that ensures transparency, security, and immutability of data. The session covered key concepts including the evolution of blockchain, centralized and decentralized systems, block architecture, cryptographic hashing, consensus mechanisms (Proof of Work and Proof of Stake), smart contracts, public and private blockchains, blockchain security, and future prospects. The afternoon session, "Applications of Blockchain," was delivered by Mr. Abhinav, Founder of Stringy, who demonstrated real-world applications of blockchain technology in sectors such as finance, healthcare, supply chain management, digital identity, and decentralized applications (DApps). The sessions effectively bridged theoretical concepts with practical industry applications.Day 5 (3 July 2026) concluded the FDP with sessions on Generative AI and Agentic AI, delivered by Prof. (Dr.) Sushil Narang, Dean–CSE AI. The morning session introduced participants to the fundamentals of Generative AI, Large Language Models (LLMs), prompt engineering, and AI-assisted content generation for education, research, and software development. The concluding session on Agentic AI and Its Applications explored the concept of autonomous AI agents capable of planning, reasoning, and executing complex tasks with minimal human intervention. The sessions also addressed emerging trends, ethical considerations, and the future impact of intelligent AI systems across various domains.The Faculty Development Program concluded with an interactive discussion, participant feedback, and a formal vote of thanks. With the active participation  academicians and researchers from institutions across India, the FDP served as an excellent platform for professional development, interdisciplinary collaboration, and the exchange of innovative ideas. Overall, the program successfully achieved its objective of enhancing participants understanding of emerging technologies by integrating theoretical knowledge with practical exposure. The FDP equipped participants with valuable insights into Embedded Systems, Internet of Things (IoT), Python Programming, Artificial Intelligence, Blockchain Technology, Generative AI, and Agentic AI, thereby strengthening their capabilities in teaching, research, innovation, and professional practice

| Slide | Tag | Original Src | Local File | HTTP | Size | Caption Overlay | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/3 | `<img>` | `./assets/FDP/FDP POSTER-JUNE2026.jpeg` | `extracted-site/assets/FDP/FDP POSTER-JUNE2026.jpeg` | 200 | 387.2 KB (396,478 B) | Poster | alt="Emerging Interdisciplinary Technologies in Engineering 3.0", 3s auto-slideshow |
| Slide 2/3 | `<img>` | `./assets/FDP/2026-S4-1.jpeg` | `extracted-site/assets/FDP/2026-S4-1.jpeg` | 200 | 190.8 KB (195,400 B) | Day 4: Introduction to AI | alt="Emerging Interdisciplinary Technologies in Engineering 3.0", 3s auto-slideshow |
| Slide 3/3 | `<img>` | `./assets/FDP/2026-S4-2.jpeg` | `(not downloaded — 404/failed)` | 404 | 0 B | Day 4: AI and Generative AI | alt="Emerging Interdisciplinary Technologies in Engineering 3.0", 3s auto-slideshow |

---

### Page 8: `#/competitions` — Competitions (`Zm`)
- **Heading (`<h1>`)**: `Competitions` | *(Followed by FAQ `mr` and Footer `et`.)*

#### Competition 1/19: Chitkara University (DICE Team) participates at  IIT Mandi in Xpecto 2026: 14-16March 2026 (`sno: 19`)
- **Date**: 2026-03-13 to 2026-03-15 | **Organized By**: IIT Mandi | **Venue**: IIT Mandi | **Participation/Position**: A team of fifteen students from Chitkara University participated in Xpecto 2026, the annual technical fest of IIT Mandi. Students actively participated in various events that challenged their problem-solving abilities and teamwork. Apart from competitions, the fest offered valuable learning opportunities through workshops and interactions with students from different institutions. These exchanges broadened students perspectives and encouraged them to explore new ideas and technologies.What made this journey truly memorable was the strong sense of teamwork among the group.From preparing for events to supporting each other throughout the fest, students grew together as a team. The team  participated  in the  WedTech Hackathon, where innovative ideas were developed and practical skills were applied to solve real-world problems. It was a great learning experience that enhanced teamwork, creativity, and technical knowledge.The team attended the Messier Marathon. It was a completely new and exciting experience, and a lot was learned from it. The team also attended an AI/ML workshop at IIT Mandi, where valuable knowledge about artificial intelligence and machine learning was gained.Surrounded by the scenic beauty of Himachal Pradesh, the campus of IIT Mandi provided an inspiring setting for learning and innovation. Students participation in Xpecto 2026 was not just about competing—it was about gaining experience, building connections, and returning with new confidence and insights.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/3 | `<img>` | `./assets/1-IITMANDI.jpeg` | `extracted-site/assets/1-IITMANDI.jpeg` | 200 | 252.6 KB (258,667 B) | Chitkara University (DICE Team) participates at  IIT Mandi in Xpecto 2026: 14-16March 2026 image 1 | 3s opacity crossfade |
| Image 2/3 | `<img>` | `./assets/2-IITMANDI.jpeg` | `extracted-site/assets/2-IITMANDI.jpeg` | 200 | 273.2 KB (279,724 B) | Chitkara University (DICE Team) participates at  IIT Mandi in Xpecto 2026: 14-16March 2026 image 2 | 3s opacity crossfade |
| Image 3/3 | `<img>` | `./assets/3-IITMANDI.jpeg` | `extracted-site/assets/3-IITMANDI.jpeg` | 200 | 211.2 KB (216,243 B) | Chitkara University (DICE Team) participates at  IIT Mandi in Xpecto 2026: 14-16March 2026 image 3 | 3s opacity crossfade |

#### Competition 2/19: Chitkara DICE Team participates at IIT Roorkee annual Techfest, Cognizance (`sno: 18`)
- **Date**: 2026-03-13 to 2026-03-15 | **Organized By**: IIT Roorkee | **Venue**: IIT Roorkee | **Participation/Position**:  DICE Team participated in ‘Bit by Bit’ hackathon, at IIT Roorke,which was supposed to be full stack hackathon, but In every stage of hackathon, students had to build AI agents! Then through some vibe coding and several YouTube tutorials students were finally reached near building one through OpenClaw but then came an issue “Your API limits have reached. Please buy credits.” This error kept popping up even when students created a new key every time. After a couple hrs of debugging, students still had no luck. With just 4 hrs left before the final deadline, students switched to n8n and proceeded further. Eventually it turned out to be the easiest way to build AI agents. In the last 30 mins students had part 1 of project ready- it was supposed to comprehend the input by user and give a humanistic conversational toned output. Students were supposed to build an AI agent that could clean and segregate medical data, and were given 2 CSV files as dataset. Students submitted text comprehending part of project. Students also attended a guest lecture delivered by CEO of HiLabs, peeked into what was going on in other events, listened to the pitches of students at Techzibition, a professor was narrating his experience and some stories of ISRO, Everything, be it food or other daily necessity items, were very affordable and easily accessible. Students spent 3 days at IIT Roorkee and as per them, those were the most worth-it 72 hrs. Students are thankful for such an opportunity. Since it is one of the oldest engineering institutions, it carried a strong sense of tradition and the legacy of Indian culture, while also embodying a perfect blend of cultural heritage and modern innovation. Such participation helps students to learn , grow and innovate.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/5 | `<img>` | `./assets/iitj1.jpeg` | `extracted-site/assets/iitj1.jpeg` | 200 | 125.4 KB (128,398 B) | Chitkara DICE Team participates at IIT Roorkee annual Techfest, Cognizance image 1 | 3s opacity crossfade |
| Image 2/5 | `<img>` | `./assets/iitj2.jpeg` | `extracted-site/assets/iitj2.jpeg` | 200 | 268.5 KB (274,976 B) | Chitkara DICE Team participates at IIT Roorkee annual Techfest, Cognizance image 2 | 3s opacity crossfade |
| Image 3/5 | `<img>` | `./assets/iitj3.jpeg` | `extracted-site/assets/iitj3.jpeg` | 200 | 111.6 KB (114,263 B) | Chitkara DICE Team participates at IIT Roorkee annual Techfest, Cognizance image 3 | 3s opacity crossfade |
| Image 4/5 | `<img>` | `./assets/iitj4.jpeg` | `extracted-site/assets/iitj4.jpeg` | 200 | 120.0 KB (122,879 B) | Chitkara DICE Team participates at IIT Roorkee annual Techfest, Cognizance image 4 | 3s opacity crossfade |
| Image 5/5 | `<img>` | `./assets/iitj5.jpeg` | `extracted-site/assets/iitj5.jpeg` | 200 | 90.5 KB (92,627 B) | Chitkara DICE Team participates at IIT Roorkee annual Techfest, Cognizance image 5 | 3s opacity crossfade |

#### Competition 3/19: Chitkara (DICE) Shines at IIT Jodhpur (`sno: 17`)
- **Date**: 2026-01-17 | **Organized By**: IIT Jodhpur | **Venue**: IIT Jodhpur | **Participation/Position**: 3rd Position
- **Description**: On 17 January 2026, IIT Jodhpur hosted a dynamic Hackathon and Startup Presentation Event, showcasing cutting-edge entrepreneurial ideas. The Chitkara (DICE) first year team achieved third position with a visionary startup in the EdTech sector, emphasizing AI-driven adaptive learning systems and cloud-based scalability. Their solution integrates machine learning analytics to personalize learning, identify gaps, and deliver real-time feedback. By embedding gamification and interactive simulations, the model enhances learner engagement and outcomes. This recognition highlights the team’s commitment to reimagining education through technology-enabled ecosystems, bridging innovation with academic excellence.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/iitjodhpur3.jpeg` | `extracted-site/assets/iitjodhpur3.jpeg` | 200 | 6.74 MB (7,071,612 B) | Chitkara (DICE) Shines at IIT Jodhpur image 1 | Single image |

#### Competition 4/19: DICE team wins First position in Plinth 2025, a SUST-AIN-A-THON held at LMNIIT Jaipur (`sno: 16`)
- **Date**: 2025-01-24 to 2025-01-26 | **Organized By**: LMNIIT Jaipur | **Venue**: LMNIIT Jaipur | **Participation/Position**: 1st Position
- **Description**: DICE team wins First position in Plinth 2025, a SUST-AIN-A-THON held at LMNIIT JaipurDICE team, under the guidance of Dr. Rajneesh Talwar, Dean DICE, participated with enthusiasm and determination in plinth 2025, a Sustain-a-thon, at LMNIIT , Jaipur held from 24-26th Jan 2025. Over the three-day event, team worked rigorously on  project, which was designed to tackle key environmental challenges. The event required participants to come up with sustainable solutions, ranging from renewable energy solutions to waste management strategies. After three days of hard work, brainstorming, and collaboration, our team emerged victorious and won the First Prize in the event. The recognition was an acknowledgment of our innovative solution, which we believe can make a real impact in the field of sustainability. As the first-place winners, our team comprising of Mr Nimarpreet and Parul, 2nd Year Students were  awarded a cash prize of ₹10,000 as a token of appreciation for  efforts and contributions

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/3 | `<img>` | `./assets/lmniit1.jpg` | `extracted-site/assets/lmniit1.jpg` | 200 | 230.6 KB (236,107 B) | DICE team wins First position in Plinth 2025, a SUST-AIN-A-THON held at LMNIIT Jaipur image 1 | 3s opacity crossfade |
| Image 2/3 | `<img>` | `./assets/lmniit2.jpg` | `extracted-site/assets/lmniit2.jpg` | 200 | 226.0 KB (231,428 B) | DICE team wins First position in Plinth 2025, a SUST-AIN-A-THON held at LMNIIT Jaipur image 2 | 3s opacity crossfade |
| Image 3/3 | `<img>` | `./assets/lmniit3.jpg` | `extracted-site/assets/lmniit3.jpg` | 200 | 431.8 KB (442,123 B) | DICE team wins First position in Plinth 2025, a SUST-AIN-A-THON held at LMNIIT Jaipur image 3 | 3s opacity crossfade |

#### Competition 5/19: DICE wins positions in Sustainable Eco Harvesting - Agro Expo Competition for Green Future (`sno: 15`)
- **Date**: 2025-04-02 | **Organized By**: CURIN | **Venue**: Chitkara University | **Participation/Position**: 2nd, 3rd Position
- **Description**: Students from the Department of Interdisciplinary Courses in Engineering (DICE) at Chitkara University actively participated in the 'Sustainable Eco Harvesting - Agro Expo for Green Future'held at Alpha Zone on April 2, 2025. Under the mentorship of Dr. Rajneesh Talwar, Professor and Dean of DICE, students showcased their innovative Electric Vehicle (EV) projects, including the E-Bike, Solar E-Tricycle, Electric Kick Scooter, Electric Cycle, and Bluetooth-Controlled Electric Wheelchair, along with the IoT Project - Mine Guard: Mining Safety. These projects exhibited practical applications of engineering knowledge for sustainable and eco-friendly development. These innovations aim to reduce carbon footprints by promoting green transportation solutions. Each project was designed with sustainability in mind, integrating renewable energy sources and energy-efficient technologies. The evaluators, guests and dignitaries not only appreciated the students' efforts but also took rides on the EV projects. The evaluators and guests congratulated Chitkara University, its students, and their mentor for their innovation and dedication toward sustainable solutions. With this,student demonstrated their ability to translate theoretical concepts into real-world applications. Through interactions with guests and evaluators, students improved their ability to present and explain their projects effectively

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/dice_ebike.jpg` | `extracted-site/assets/dice_ebike.jpg` | 200 | 165.5 KB (169,489 B) | DICE wins positions in Sustainable Eco Harvesting - Agro Expo Competition for Green Future image 1 | Single image |

#### Competition 6/19: DICE Team at IIT Mandi (`sno: 14`)
- **Date**: 2025-03-31 | **Organized By**: IIT Mandi | **Venue**: IIT Mandi | **Participation/Position**: From Drones to Debugging: Chitkara Students Make a Mark at IIT Mandi Students from Chitkara University’s Department of Interdisciplinary Courses in Engineering (DICE) guided by Dr.Rajneesh Talwar, showcased their talent at XPECTO 2025—the annual tech fest at IIT Mandi, held from March 28–31. Competing alongside top institutions like IIT Mandi, DTU, PEC, IIT Delhi, and more, our students participated in high-impact events such as Domination, Wall Maze Solver, Sky Quest R-1 & R-2, Samsaya, Dementia, and Frost Hack.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/national_events/2025-03-31-iit-mandi.jpg` | `extracted-site/assets/national_events/2025-03-31-iit-mandi.jpg` | 200 | 345.5 KB (353,836 B) | DICE Team at IIT Mandi image 1 | Single image |

#### Competition 7/19: TechQuake 2023 (`sno: 13`)
- **Date**: 2023-10-18 | **Organized By**: Indian Society for Technical Education | **Venue**: S.B.S. State University | **Participation/Position**: 1st, 2nd, 3rd Position

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/comp12.png` | `extracted-site/assets/comp12.png` | 200 | 78.9 KB (80,830 B) | TechQuake 2023 image 1 | Single image |

#### Competition 8/19: Engineer's Day Celebrations (`sno: 12`)
- **Date**: 2023-09-15 | **Organized By**: Chitkara University, Punjab | **Venue**: Rajpura | **Participation/Position**: 2nd Position

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/9 | `<img>` | `./assets/EngineerDayCelebrations-1.jpeg` | `extracted-site/assets/EngineerDayCelebrations-1.jpeg` | 200 | 328.4 KB (336,326 B) | Engineer's Day Celebrations image 1 | 3s opacity crossfade |
| Image 2/9 | `<img>` | `./assets/EngineerDayCelebrations-2.jpeg` | `extracted-site/assets/EngineerDayCelebrations-2.jpeg` | 200 | 417.9 KB (427,956 B) | Engineer's Day Celebrations image 2 | 3s opacity crossfade |
| Image 3/9 | `<img>` | `./assets/EngineerDayCelebrations-3.jpeg` | `extracted-site/assets/EngineerDayCelebrations-3.jpeg` | 200 | 478.0 KB (489,476 B) | Engineer's Day Celebrations image 3 | 3s opacity crossfade |
| Image 4/9 | `<img>` | `./assets/EngineerDayCelebrations-4.jpeg` | `extracted-site/assets/EngineerDayCelebrations-4.jpeg` | 200 | 235.3 KB (240,996 B) | Engineer's Day Celebrations image 4 | 3s opacity crossfade |
| Image 5/9 | `<img>` | `./assets/EngineerDayCelebrations-5.jpeg` | `extracted-site/assets/EngineerDayCelebrations-5.jpeg` | 200 | 539.5 KB (552,451 B) | Engineer's Day Celebrations image 5 | 3s opacity crossfade |
| Image 6/9 | `<img>` | `./assets/EngineerDayCelebrations-6.jpeg` | `extracted-site/assets/EngineerDayCelebrations-6.jpeg` | 200 | 403.6 KB (413,270 B) | Engineer's Day Celebrations image 6 | 3s opacity crossfade |
| Image 7/9 | `<img>` | `./assets/EngineerDayCelebrations-7.jpeg` | `extracted-site/assets/EngineerDayCelebrations-7.jpeg` | 200 | 189.9 KB (194,457 B) | Engineer's Day Celebrations image 7 | 3s opacity crossfade |
| Image 8/9 | `<img>` | `./assets/EngineerDayCelebrations-8.jpeg` | `extracted-site/assets/EngineerDayCelebrations-8.jpeg` | 200 | 497.7 KB (509,665 B) | Engineer's Day Celebrations image 8 | 3s opacity crossfade |
| Image 9/9 | `<img>` | `./assets/EngineerDayCelebrations-9.jpeg` | `extracted-site/assets/EngineerDayCelebrations-9.jpeg` | 200 | 506.7 KB (518,844 B) | Engineer's Day Celebrations image 9 | 3s opacity crossfade |

#### Competition 9/19: Hackathon Solution for Waste Reduction (`sno: 11`)
- **Date**: 2023-06-30 | **Organized By**: Chitkara University, Punjab | **Venue**: Rajpura | **Participation/Position**: 3rd Position

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/comp10.png` | `extracted-site/assets/comp10.png` | 200 | 33.2 KB (34,041 B) | Hackathon Solution for Waste Reduction image 1 | Single image |

#### Competition 10/19: Hack IT Sapiens (`sno: 10`)
- **Date**: 2023-04-14 | **Organized By**: Poornima College of Engineering | **Venue**: Jaipur | **Participation/Position**: 1st and 2nd Position

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/comp9.png` | `extracted-site/assets/comp9.png` | 200 | 55.7 KB (57,079 B) | Hack IT Sapiens image 1 | Single image |

#### Competition 11/19: Energy Conservation Week (`sno: 9`)
- **Date**: 2023-03-29 | **Organized By**: Indian Institute of Technology | **Venue**: Ropar | **Participation/Position**: 3rd Position
- **Description**: Students from the Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, participated in the 'Energy Conservation Week' competition held at IIT Ropar on 29th March 2023. It was a valuable learning experience, as the students not only presented their innovative ideas but also explored several projects on energy conservation presented by students from various universities, including IIT Ropar, Chandigarh University, and Guru Nanak Dev University. The DICE students presented their project titled 'ECP 2-Wheeler', which focused on energy saving by converting old, existing two-wheelers into electric vehicles. This initiative highlighted a sustainable approach to mobility and energy conservation.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `"" (empty string)` | `(none — broken empty src)` | EMPTY_SRC | 0 B | Energy Conservation Week image 1 | Single image |

#### Competition 12/19: Chitkara Valorant Championship (`sno: 8`)
- **Date**: 2023-02-19 | **Organized By**: Chitkara University, Punjab | **Venue**: Rajpura | **Participation/Position**: 2nd Position

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/comp7.png` | `extracted-site/assets/comp7.png` | 200 | 40.7 KB (41,642 B) | Chitkara Valorant Championship image 1 | Single image |

#### Competition 13/19: 5th Technovation Hackathon (`sno: 7`)
- **Date**: 2023-01-30 | **Organized By**: Sharda University | **Venue**: Greater Noida | **Participation/Position**: 3rd Position

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/comp6.png` | `extracted-site/assets/comp6.png` | 200 | 126.1 KB (129,157 B) | 5th Technovation Hackathon image 1 | Single image |

#### Competition 14/19: India International Science Festival (`sno: 6`)
- **Date**: 2023-01-21 | **Organized By**: Ministry of Science & Technology, Department of Atomic Energy, Government of M.P. India | **Venue**: Bhopal | **Participation/Position**: 3rd Position

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/comp13.png` | `extracted-site/assets/comp13.png` | 200 | 109.5 KB (112,144 B) | India International Science Festival image 1 | Single image |

#### Competition 15/19: Smart App Development Hackathon (`sno: 5`)
- **Date**: 2023-01-20 | **Organized By**: Department of Computer Engineering and Science | **Venue**: Punjab | **Participation/Position**: 3rd Position

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/comp5.png` | `extracted-site/assets/comp5.png` | 200 | 35.0 KB (35,816 B) | Smart App Development Hackathon image 1 | Single image |

#### Competition 16/19: Tech. Hacks 3.0 (`sno: 4`)
- **Date**: 2023-01-07 | **Organized By**: Department of Electronics and Communication Engineering | **Venue**: Punjab | **Participation/Position**: 3rd Position

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/comp4.png` | `extracted-site/assets/comp4.png` | 200 | 40.7 KB (41,678 B) | Tech. Hacks 3.0 image 1 | Single image |

#### Competition 17/19: Swach Technology Challenge (`sno: 3`)
- **Date**: 2022-12-12 | **Organized By**: Ministry of Housing & Urban Affairs | **Venue**: Chandigarh | **Participation/Position**: 3rd Position

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/comp3.png` | `extracted-site/assets/comp3.png` | 200 | 43.4 KB (44,434 B) | Swach Technology Challenge image 1 | Single image |

#### Competition 18/19: Tech. Future Hackathon (`sno: 2`)
- **Date**: 2022-11-28 | **Organized By**: Foundation for Innovation and Technology Transfer FITI | **Venue**: FITT-IIT Delhi | **Participation/Position**: 3rd Position

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/comp2.png` | `extracted-site/assets/comp2.png` | 200 | 37.7 KB (38,569 B) | Tech. Future Hackathon image 1 | Single image |

#### Competition 19/19: CentuRlTon Hackathon (`sno: 1`)
- **Date**: 2022-11-25 | **Organized By**: Ramaiyah Institute of Technology | **Venue**: Bengaluru | **Participation/Position**: 3rd Position

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Image 1/1 | `<img>` | `./assets/comp1.png` | `extracted-site/assets/comp1.png` | 200 | 69.3 KB (70,982 B) | CentuRlTon Hackathon image 1 | Single image |

---

### Page 9: `#/Hackathons` — Hackathons (`_m`)
- **Hero Header**: `<h1>`: `Hackathons` | `<p>`: `We mentor, support, and guide students through hackathons.` | *(Header only — NO Footer, NO FAQ.)*

#### Section 1/5: Smart India Hackathon (`Date: 2026`, `sno: 4`)
- **Layout**: Media Left / Text Right (6s auto-advance + clickable dots, `h-[500px]`)
- **Description**: The Department of Interdisciplinary Courses in Engineering (DICE), Chitkara University, successfully organised the Internal Smart India Hackathon (SIH) 2026 on 12 September 2026, creating an exciting platform for young innovators to transform ideas into impactful solutions. Aligned with the SIH 2026 themes, the event brought together enthusiastic student teams to tackle real-world challenges through technology, creativity, interdisciplinary collaboration, and entrepreneurial thinking.1206 Students from different departments of the university registered for the event. From ideation to solution development, students demonstrated remarkable enthusiasm, technical skills, teamwork, and a strong commitment to building solutions that can create meaningful societal, environmental, and economic impact.The event was further enriched by the presence of distinguished speakers Dr. Naveen Babu, Pro Chancellor Academics; Dr. Nitya Parkash, CEO, Quality New Zealand Education; and Dr. Rajneesh Talwar, Professor and Dean, DICE. Their inspiring insights on innovation, emerging technologies, interdisciplinary education, global competencies, and hackathon-driven problem-solving motivated students to think boldly and turn challenges into opportunities. The Internal SIH 2026 reflects DICE’s commitment to nurturing future-ready innovators, entrepreneurs, and problem-solvers who can contribute to India’s journey towards a technology-driven and innovation-led future

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/8 | `<img>` | `./assets/events/SIH26-1.1.jpg` | `(not downloaded — 404/failed)` | 404 | 0 B | Smart India Hackathon media | BROKEN 404 on server |
| Slide 2/8 | `<img>` | `./assets/events/SIH26-1.JPG` | `(not downloaded — 404/failed)` | 404 | 0 B | Smart India Hackathon media | BROKEN 404 on server |
| Slide 3/8 | `<img>` | `./assets/events/SIH26-2.1.JPG` | `(not downloaded — 404/failed)` | 404 | 0 B | Smart India Hackathon media | BROKEN 404 on server |
| Slide 4/8 | `<img>` | `./assets/events/SIH26-2.2.jpg` | `(not downloaded — 404/failed)` | 404 | 0 B | Smart India Hackathon media | BROKEN 404 on server |
| Slide 5/8 | `<img>` | `./assets/events/SIH26-2.JPG` | `(not downloaded — 404/failed)` | 404 | 0 B | Smart India Hackathon media | BROKEN 404 on server |
| Slide 6/8 | `<img>` | `./assets/events/SIH26-3.2.jpg` | `(not downloaded — 404/failed)` | 404 | 0 B | Smart India Hackathon media | BROKEN 404 on server |
| Slide 7/8 | `<img>` | `./assets/events/SIH26-4.jpg` | `(not downloaded — 404/failed)` | 404 | 0 B | Smart India Hackathon media | BROKEN 404 on server |
| Slide 8/8 | `<img>` | `./assets/events/SIH26-5.1.JPG` | `(not downloaded — 404/failed)` | 404 | 0 B | Smart India Hackathon media | BROKEN 404 on server |

#### Section 2/5: Smart India Hackathon (`Date: 2025`, `sno: 3`)
- **Layout**: Text Left / Media Right (6s auto-advance + clickable dots, `h-[500px]`)
- **Description**: The Department of Interdisciplinary Courses in Engineering (DICE) in Association with Institute Innovation council, organized an Internal Hackathon from 23rd to 25th September 2025 to identify and select the best teams for upcoming SMART INDIA HACKATHON. The event witnessed an overwhelming participation of around 1800 Students, showcasing their innovative ideas in both software and hardware categories. Students from diverse disciplines including CSE (Core), CSE (AI), CSE (AIML), ECE, Electrical, BBA, and BCA, Design Department actively participated, reflecting the true spirit of interdisciplinary collaboration.Projects were evaluated by a panel of expert judges, who assessed the teams on parameters such as innovation, technical feasibility, problem-solving approach, and implementation potential. The Hackathon served as a platform for students to demonstrate creativity, teamwork, and practical application of knowledge, while fostering a culture of innovation and entrepreneurship at the university.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/10 | `<img>` | `./assets/Hackathons/SMART_INDIA_HACKATHON (2).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (2).jpeg` | 200 | 178.0 KB (182,285 B) | Smart India Hackathon media | Image |
| Slide 2/10 | `<img>` | `./assets/Hackathons/SMART_INDIA_HACKATHON (1).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (1).jpeg` | 200 | 188.8 KB (193,366 B) | Smart India Hackathon media | Image |
| Slide 3/10 | `<img>` | `./assets/Hackathons/SMART_INDIA_HACKATHON (3).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (3).jpeg` | 200 | 73.2 KB (74,924 B) | Smart India Hackathon media | Image |
| Slide 4/10 | `<img>` | `./assets/Hackathons/SMART_INDIA_HACKATHON (4).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (4).jpeg` | 200 | 456.0 KB (466,918 B) | Smart India Hackathon media | Image |
| Slide 5/10 | `<img>` | `./assets/Hackathons/SMART_INDIA_HACKATHON (5).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (5).jpeg` | 200 | 155.1 KB (158,827 B) | Smart India Hackathon media | Image |
| Slide 6/10 | `<img>` | `./assets/Hackathons/SMART_INDIA_HACKATHON (6).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (6).jpeg` | 200 | 382.7 KB (391,838 B) | Smart India Hackathon media | Image |
| Slide 7/10 | `<img>` | `./assets/Hackathons/SMART_INDIA_HACKATHON (7).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (7).jpeg` | 200 | 377.2 KB (386,247 B) | Smart India Hackathon media | Image |
| Slide 8/10 | `<img>` | `./assets/Hackathons/SMART_INDIA_HACKATHON (8).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (8).jpeg` | 200 | 326.4 KB (334,271 B) | Smart India Hackathon media | Image |
| Slide 9/10 | `<video>` | `/assets/hackathons/sih1.mp4` | `(not downloaded — 404/failed)` | 404 | 0 B | — | BROKEN 404 root path (/assets/hackathons/...), autoPlay muted loop playsInline |
| Slide 10/10 | `<video>` | `/assets/hackathons/sih2.mp4` | `(not downloaded — 404/failed)` | 404 | 0 B | — | BROKEN 404 root path (/assets/hackathons/...), autoPlay muted loop playsInline |

#### Section 3/5: Smart Cataloging Hackathon with Shopclues (`Date: 2024`, `sno: 1`)
- **Layout**: Media Left / Text Right (6s auto-advance + clickable dots, `h-[500px]`)
- **Description**: The Smart Cataloguing Hackathon, a collaboration between Dice Explore Lab and Shopclues, illuminated the critical role of cataloguing in today’s digital world. Guided by industry mentors and Dr. Rajneesh Talwar, students dove into website development with enthusiasm and purpose.

Over two days, the event buzzed with creativity and teamwork as participants refined their projects with expert feedback. The atmosphere was a mix of serious innovation and joyful camaraderie — games like 'Chinese Whisper' and a jamming session added lighthearted breaks.

On the final day, anticipation peaked during a crucial mentoring round. Selected teams presented their solutions, impressing judges with their skill and originality.

In the end, the top team was crowned, their success reflecting the event’s core spirit: collaboration, ingenuity, and resilience. The hackathon left behind a legacy of inspiration, motivating students to continue pushing boundaries in the evolving field of digital cataloguing.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/8 | `<img>` | `./assets/Hackathons/SmartCatalogingHackathon/image (1).jpeg` | `extracted-site/assets/Hackathons/SmartCatalogingHackathon/image (1).jpeg` | 200 | 350.8 KB (359,214 B) | Smart Cataloging Hackathon with Shopclues media | Image |
| Slide 2/8 | `<img>` | `./assets/Hackathons/SmartCatalogingHackathon/image (2).jpeg` | `extracted-site/assets/Hackathons/SmartCatalogingHackathon/image (2).jpeg` | 200 | 375.2 KB (384,159 B) | Smart Cataloging Hackathon with Shopclues media | Image |
| Slide 3/8 | `<img>` | `./assets/Hackathons/SmartCatalogingHackathon/image (3).jpeg` | `extracted-site/assets/Hackathons/SmartCatalogingHackathon/image (3).jpeg` | 200 | 292.9 KB (299,911 B) | Smart Cataloging Hackathon with Shopclues media | Image |
| Slide 4/8 | `<img>` | `./assets/Hackathons/SmartCatalogingHackathon/image (4).jpeg` | `extracted-site/assets/Hackathons/SmartCatalogingHackathon/image (4).jpeg` | 200 | 574.0 KB (587,752 B) | Smart Cataloging Hackathon with Shopclues media | Image |
| Slide 5/8 | `<img>` | `./assets/Hackathons/SmartCatalogingHackathon/image (5).jpeg` | `extracted-site/assets/Hackathons/SmartCatalogingHackathon/image (5).jpeg` | 200 | 593.4 KB (607,659 B) | Smart Cataloging Hackathon with Shopclues media | Image |
| Slide 6/8 | `<img>` | `./assets/Hackathons/SmartCatalogingHackathon/image (6).jpeg` | `extracted-site/assets/Hackathons/SmartCatalogingHackathon/image (6).jpeg` | 200 | 593.4 KB (607,659 B) | Smart Cataloging Hackathon with Shopclues media | Image |
| Slide 7/8 | `<img>` | `./assets/Hackathons/SmartCatalogingHackathon/image (7).jpeg` | `extracted-site/assets/Hackathons/SmartCatalogingHackathon/image (7).jpeg` | 200 | 295.2 KB (302,287 B) | Smart Cataloging Hackathon with Shopclues media | Image |
| Slide 8/8 | `<video>` | `/assets/hackathons/hackverse2024.mp4` | `(not downloaded — 404/failed)` | 404 | 0 B | — | BROKEN 404 root path (/assets/hackathons/...), autoPlay muted loop playsInline |

#### Section 4/5: Sap Hackathon (`Date: 2024`, `sno: 2`)
- **Layout**: Text Left / Media Right (6s auto-advance + clickable dots, `h-[500px]`)
- **Description**: Chitkara University, (DICE) hosted the regional round of SAP national level Hackfest'24 on April 23, 2024. The event brought together students from various colleges and streams creating a vibrant atmosphere of innovation and collaboration with a focus on problem-solving and creativity,The hackfest'24 featured 3 themes : Crowd source disaster management , Green credit management , Empowering the future: Hacking solution for renewable energy.
There were 97 teams i.e around 380 students who participated in the event.
Event was inaugurated at Exploratorium where panel was welcomed by a big round of applause 
Dr. Rajneesh Talwar Dean DICE welcomed all the audience and judges. Mr. Rahul Sachdev director and head SAP university alliances program - India subcontinent SAP motivated students to participate in all such events and informed them about the selection procedure and final round to be held in july.  Dr.  Kuldeep Sharma made students familiar with the importance of hackathon and how the same will help them in placements. Six panels with each having one industry expert and one Academic expert were formed to look into the ideas being presented by the teams. Each team got 10 minutes for pitch and 5 minutes for question answers. The Chitkara University College Hackfest'24 in association with SAP served as a catalyst for creativity, collaboration, and problem-solving among students. It provided a platform for participants to apply their skills to real-world challenges, fostering innovation and entrepreneurship. The event also strengthened industry-academia partnerships and highlighted the importance of technology in addressing societal issues. The event not only encouraged innovation but also inspired participants to continue exploring new ideas and pushing the boundaries of technology.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/8 | `<img>` | `./assets/Hackathons/SAP/SAP1.jpg` | `extracted-site/assets/Hackathons/SAP/SAP1.jpg` | 200 | 276.1 KB (282,768 B) | Sap Hackathon media | Image |
| Slide 2/8 | `<img>` | `./assets/Hackathons/SAP/SAP2.jpg` | `extracted-site/assets/Hackathons/SAP/SAP2.jpg` | 200 | 733.0 KB (750,615 B) | Sap Hackathon media | Image |
| Slide 3/8 | `<img>` | `./assets/Hackathons/SAP/SAP3.jpg` | `extracted-site/assets/Hackathons/SAP/SAP3.jpg` | 200 | 236.4 KB (242,093 B) | Sap Hackathon media | Image |
| Slide 4/8 | `<img>` | `./assets/Hackathons/SAP/SAP4.jpg` | `extracted-site/assets/Hackathons/SAP/SAP4.jpg` | 200 | 211.6 KB (216,638 B) | Sap Hackathon media | Image |
| Slide 5/8 | `<img>` | `./assets/Hackathons/SAP/SAP5.jpg` | `extracted-site/assets/Hackathons/SAP/SAP5.jpg` | 200 | 433.9 KB (444,268 B) | Sap Hackathon media | Image |
| Slide 6/8 | `<img>` | `./assets/Hackathons/SAP/SAP6.jpg` | `extracted-site/assets/Hackathons/SAP/SAP6.jpg` | 200 | 282.6 KB (289,386 B) | Sap Hackathon media | Image |
| Slide 7/8 | `<img>` | `./assets/Hackathons/SAP/SAP7.jpg` | `extracted-site/assets/Hackathons/SAP/SAP7.jpg` | 200 | 314.1 KB (321,651 B) | Sap Hackathon media | Image |
| Slide 8/8 | `<img>` | `./assets/Hackathons/SAP/SAP8.jpg` | `extracted-site/assets/Hackathons/SAP/SAP8.jpg` | 200 | 266.4 KB (272,807 B) | Sap Hackathon media | Image |

#### Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (`Date: 2023`, `sno: 3`)
- **Layout**: Media Left / Text Right (6s auto-advance + clickable dots, `h-[500px]`)
- **Description**: The Hackathon on “Solutions for Waste Reduction,” organized by DICE in association with PPCB, engaged students for two days of innovation and learning. Participants developed impactful projects addressing waste management and were evaluated on pitching, presentation, innovation, and feasibility by a distinguished panel including Mr. Rajeev Goyal, Er. Rohit Singla from PPCB, and Dr. Rajneesh Talwar, Dean, DICE. Dr. Madhu Chitkara, Pro Chancellor of Chitkara University, graced the occasion, inspiring everyone with her guidance. In the hardware category, Team Shubham and Anjani from Sant Longowal Institute of Engineering and Technology won first prize for their solution to prevent water contamination, while Team Vizion from Dronacharya College of Engineering and Team Falcons from Baba Banda Singh Bahadur Engineering College secured second and third prizes respectively. In the software category, Team Vikas Kumar Garg from Baba Farid College, Bathinda, earned first prize for their method to degrade PET plastic, followed by Team OBOT with their tree-planting initiative and Team DigiAccess with a solution for reducing food and paper waste. Dr. Madhu Chitkara presented awards to the winners, and all participants were felicitated with certificates and gifts. The hackathon inspired the next generation to create sustainable solutions and fostered a spirit of collaboration and technological innovation among everyone involved.

| Slide | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Slide 1/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p1.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p1.jpg` | 200 | 208.6 KB (213,635 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 2/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p2.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p2.jpg` | 200 | 218.8 KB (224,032 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 3/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p3.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p3.jpg` | 200 | 142.1 KB (145,550 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 4/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p4.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p4.jpg` | 200 | 280.2 KB (286,937 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 5/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p5.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p5.jpg` | 200 | 247.5 KB (253,427 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 6/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p6.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p6.jpg` | 200 | 255.8 KB (261,941 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 7/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p7.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p7.jpg` | 200 | 244.8 KB (250,654 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 8/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p8.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p8.jpg` | 200 | 241.8 KB (247,555 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 9/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p9.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p9.jpg` | 200 | 267.2 KB (273,639 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 10/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p10.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p10.jpg` | 200 | 240.0 KB (245,804 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 11/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p11.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p11.jpg` | 200 | 239.3 KB (245,057 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 12/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p12.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p12.jpg` | 200 | 226.5 KB (231,885 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 13/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p13.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p13.jpg` | 200 | 250.4 KB (256,364 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 14/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p14.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p14.jpg` | 200 | 206.0 KB (210,907 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 15/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p15.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p15.jpg` | 200 | 249.7 KB (255,725 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 16/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p16.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p16.jpg` | 200 | 276.1 KB (282,698 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 17/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p17.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p17.jpg` | 200 | 272.9 KB (279,437 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 18/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p18.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p18.jpg` | 200 | 266.7 KB (273,145 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 19/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p19.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p19.jpg` | 200 | 285.6 KB (292,453 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 20/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p20.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p20.jpg` | 200 | 165.8 KB (169,743 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 21/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p21.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p21.jpg` | 200 | 240.6 KB (246,399 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 22/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p22.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p22.jpg` | 200 | 227.3 KB (232,736 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 23/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p23.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p23.jpg` | 200 | 212.2 KB (217,248 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 24/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p24.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p24.jpg` | 200 | 211.1 KB (216,162 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 25/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p25.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p25.jpg` | 200 | 194.6 KB (199,229 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |
| Slide 26/26 | `<img>` | `./assets/Hackathons/Punjabpollution/p26.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p26.jpg` | 200 | 205.1 KB (209,985 B) | Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board media | Image |

---

### Page 10: `#/Funding` — Funded Projects (`zm`)
- **Heading (`<h1>`)**: `Funded Projects` | *(Header only — NO Footer, NO FAQ. Clicking any row opens a detail modal.)*

| S.No. | Project Name | Funding | Funding Agency | Mentor/PI | Status | Media (Table & Modal) |
|---|---|---|---|---|---|---|
| 1 | E-Bike | ₹200000 | NewGen IEDC ([Visit Site](https://newgeniedc.chitkara.edu.in/project/e-bike/)) | Dr. Rajneesh Talwar | Completed | Table (`w-32 h-20` 2s slideshow) & Modal `<img>`: `./assets/fundebike1.jpg` -> `extracted-site/assets/fundebike1.jpg` (200, 146.6 KB (150,085 B))<br>`./assets/fundebike2.jpg` -> `extracted-site/assets/fundebike2.jpg` (200, 79.7 KB (81,630 B))<br>`./assets/fundebike3.jpg` -> `extracted-site/assets/fundebike3.jpg` (200, 238.9 KB (244,678 B)) |
| 2 | Cold Storage | ₹150000 | NewGen IEDC ([Visit Site](https://newgeniedc.chitkara.edu.in/project/cold-storage-robot/)) | Dr. Rajneesh Talwar | Completed | Table: red camera SVG (`viewBox="0 0 24 24"`); Modal `<video controls>`: `./assets/ideathon_cold_storage_01.mp4` -> `extracted-site/assets/ideathon_cold_storage_01.mp4` (200, 35.41 MB (37,133,881 B)) |
| 3 | AI-Driven Precision Farming with IoT and GIS | ₹650000 | Awadh IIT Ropar-TIF | Dr. Rajneesh Talwar | Ongoing | Table (`w-32 h-20` 2s slideshow) & Modal `<img>`: `./assets/funding2.jpg` -> `extracted-site/assets/funding2.jpg` (200, 247.5 KB (253,488 B)) |
| 4 | Affordable Remote/Voice Control Smart Wheelchair | ₹150000 | NewGen IEDC ([Visit Site](https://newgeniedc.chitkara.edu.in/project/affordable-remote-voice-control-smart-wheelchair/)) | Dr. Rajneesh Talwar | Ongoing | Table (`w-32 h-20` 2s slideshow) & Modal `<img>`: `./assets/funding3.jpeg` -> `extracted-site/assets/funding3.jpeg` (200, 138.3 KB (141,655 B)) |

---

### Page 11: `#/contact` — Contact Us (`Pm`)
- **Heading (`<h1>`)**: `Contact Us`
- **Subtitle**: `We'd love to hear from you! Feel free to reach out to us with any questions, feedback, or inquiries.`
- **Form Behavior**: 3 fields (`01 What's your name` [name], `02 What's your Email` [email], `03 What's your message` [message]) + `Submit` button. Submitting redirects via `window.location.href` to https://docs.google.com/forms/d/e/1FAIpQLSe_fz3kiciHuMxocAwUKnXD5B7txcjcN1bP9sMzHNGH5ruTDg/viewform
- **Contact Details**: Email `dice@chitkara.edu.in` (`mailto:dice@chitkara.edu.in`), Phone `+91 798 657 7702` (`tel:+917986577702`)
- **Address**: `Chitkara University` / `Rajpura, Punjab` / `Location: India`
- **Socials**: Instagram (`https://www.instagram.com/dice_cuiet/`), LinkedIn (`https://www.linkedin.com/in/dice-chitkara-university-12481b266/`), Chitkara University (`https://www.chitkara.edu.in/`)

| Slot | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Page CSS Background (.Contact) | `CSS background` | `https://img.freepik.com/free-vector/blurred-bokeh-banner-perfect-backdrop-your-creative-project-vector_1017-48613.jpg` | `extracted-site/external-assets/img.freepik.com_blurred-bokeh-banner-perfect-backdrop-your-creative-project-vector_1017-48613.jpg` | 200 | 11.5 KB (11,809 B) | — | 301 redirect to img.magnific.com |

- Followed by Footer (`et`).

---

### Page 12: `#/register/:eventId` — Hidden Event Registration Route (`Wm`)
- **Route Behavior**: Decodes `:eventId` as URL-encoded JSON `{ eventName, scriptUrl }`. No Header, no Footer.
- **Heading**: `Register here for:` + `<eventName>`
- **Form (7 fields)**: `1 Name`, `2 Email` (enforces `@chitkara.edu.in`), `3 Roll Number`, `4 Hostller / Day Scholar`, `5 Mobile Number`, `6 Branch`, `7 Semester` + `Submit` (POST `FormData` `mode: "no-cors"` to `scriptUrl`).

| Slot | Tag | Original Src | Local File | HTTP | Size | Alt | Details |
|---|---|---|---|---|---|---|---|
| Top centered logo | `<img>` | `/DICE-WEBSITE/assets/diceLogo-wKo7ckbU.png` | `extracted-site/assets/diceLogo-wKo7ckbU.png` | 200 | 60.1 KB (61,586 B) | dice logo | 500x189 |

---

## 5. Complete Media-to-Placement Cross-Reference Index (All 268 Manifest Items + Empty Src)

| # | Original Reference | Local Saved Path | Status | Size | Where Used (Page -> Section -> Slot) |
|---|---|---|---|---|---|
| 1 | `/DICE-WEBSITE/assets/dice_ebike-B-pWb9LF.jpg` | `extracted-site/assets/dice_ebike-B-pWb9LF.jpg` | 200 | 165.5 KB (169,489 B) | #/ -> Section 1: Full-Screen Hero Slideshow (.animation-slide) -> Slide 10/10 (90.9%–100% of 20s infinite loop) |
| 2 | `/DICE-WEBSITE/assets/heroBg-D4hjHADF.jpeg` | `extracted-site/assets/heroBg-D4hjHADF.jpeg` | 200 | 114.5 KB (117,281 B) | #/ -> Section 1: Full-Screen Hero Slideshow (.animation-slide) -> Slide 1/10 (0%–11.1% of 20s infinite loop) |
| 3 | `/DICE-WEBSITE/assets/herobg2-DV6JLKiJ.jpg` | `extracted-site/assets/herobg2-DV6JLKiJ.jpg` | 200 | 585.8 KB (599,878 B) | #/ -> Section 1: Full-Screen Hero Slideshow (.animation-slide) -> Slide 2/10 (11.2%–22.2% of 20s infinite loop) |
| 4 | `/DICE-WEBSITE/assets/herobg3-D2XIS5WH.jpg` | `extracted-site/assets/herobg3-D2XIS5WH.jpg` | 200 | 162.2 KB (166,095 B) | #/ -> Section 1: Full-Screen Hero Slideshow (.animation-slide) -> Slide 3/10 (22.3%–33.3% of 20s infinite loop) |
| 5 | `/DICE-WEBSITE/assets/herobg4-26aHPs4N.jpg` | `extracted-site/assets/herobg4-26aHPs4N.jpg` | 200 | 153.6 KB (157,265 B) | #/ -> Section 1: Full-Screen Hero Slideshow (.animation-slide) -> Slide 4/10 (33.4%–44.4% of 20s infinite loop) |
| 6 | `/DICE-WEBSITE/assets/herobg5-RL4lJ9Pp.jpg` | `extracted-site/assets/herobg5-RL4lJ9Pp.jpg` | 200 | 215.3 KB (220,484 B) | #/ -> Section 1: Full-Screen Hero Slideshow (.animation-slide) -> Slide 5/10 (44.5%–55.5% of 20s infinite loop) |
| 7 | `/DICE-WEBSITE/assets/herobg6-YXAYG6K2.jpg` | `extracted-site/assets/herobg6-YXAYG6K2.jpg` | 200 | 575.5 KB (589,288 B) | #/ -> Section 1: Full-Screen Hero Slideshow (.animation-slide) -> Slide 6/10 (55.6%–66.6% of 20s infinite loop) |
| 8 | `/DICE-WEBSITE/assets/herobg7-Dkmzc9wI.jpg` | `extracted-site/assets/herobg7-Dkmzc9wI.jpg` | 200 | 204.4 KB (209,279 B) | #/ -> Section 1: Full-Screen Hero Slideshow (.animation-slide) -> Slide 7/10 (66.7%–75.7% of 20s infinite loop) |
| 9 | `/DICE-WEBSITE/assets/iit_ropar_ai_smart_farming-CobPyLxi.jpg` | `extracted-site/assets/iit_ropar_ai_smart_farming-CobPyLxi.jpg` | 200 | 118.3 KB (121,167 B) | #/ -> Section 1: Full-Screen Hero Slideshow (.animation-slide) -> Slide 9/10 (80.9%–90.8% of 20s infinite loop) |
| 10 | `/DICE-WEBSITE/assets/slider/about45.jpg` | `extracted-site/assets/slider/about45.jpg` | 200 | 73.9 KB (75,626 B) | Unused CSS (.animation-slide-two) -> index-D1MymutZ.css (.animation-slide-two) -> Defined in stylesheet, unused in JSX (About uses inline style instead) |
| 11 | `/assests/slider/about2.jpg` | `(not downloaded — 404/failed)` | 404 | 0 B | Unused CSS (.animation-slide-two) -> index-D1MymutZ.css (.animation-slide-two) -> Defined in stylesheet, unused in JSX (typo "assests" + root path -> 404) |
| 12 | `/public/assets/about45.jpg` | `(not downloaded — 404/failed)` | 404 | 0 B | #/ -> Section 1: Full-Screen Hero Slideshow (.animation-slide) -> Slide 8/10 (75.8%–80.8% of 20s infinite loop) |
| 13 | `https://cdn.vectorstock.com/i/preview-1x/82/52/white-soft-light-background-vector-26318252.jpg` | `extracted-site/external-assets/cdn.vectorstock.com_white-soft-light-background-vector-26318252.jpg` | 200 | 7.7 KB (7,845 B) | #/national -> Page Wrapper (.Blogs) -> Full-page background texture |
| 14 | `https://img.freepik.com/free-vector/blurred-bokeh-banner-perfect-backdrop-your-creative-project-vector_1017-48613.jpg` | `extracted-site/external-assets/img.freepik.com_blurred-bokeh-banner-perfect-backdrop-your-creative-project-vector_1017-48613.jpg` | 200 | 11.5 KB (11,809 B) | #/contact -> Page Wrapper (.Contact) -> Full-page bokeh background |
| 15 | `https://lh5.googleusercontent.com/p/AF1QipNE9uw_rVqgH7aQEdIw1PjVERXRPItNwYNmoiOg=s709-k-no` | `extracted-site/external-assets/lh5.googleusercontent.com_aboutHero-lh5-googleusercontent.jpg` | 200 | 171.0 KB (175,132 B) | Unused CSS (.aboutHero) -> index-D1MymutZ.css (.aboutHero) -> Defined in stylesheet, unused in JSX |
| 16 | `/DICE-WEBSITE/assets/dice.png` | `(not downloaded — 404/failed)` | 404 | 0 B | Global (<head>) -> index.html <link rel="icon"> -> Favicon |
| 17 | `./assets/1-IITMANDI.jpeg` | `extracted-site/assets/1-IITMANDI.jpeg` | 200 | 252.6 KB (258,667 B) | #/competitions -> Competition Card 1/19: Chitkara University (DICE Team) participates at  IIT Mandi in Xpecto 2026: 14-16March 2026 (sno=19) -> Card Image 1/3 (3s opacity fade slideshow) |
| 18 | `./assets/2-IITMANDI.jpeg` | `extracted-site/assets/2-IITMANDI.jpeg` | 200 | 273.2 KB (279,724 B) | #/competitions -> Competition Card 1/19: Chitkara University (DICE Team) participates at  IIT Mandi in Xpecto 2026: 14-16March 2026 (sno=19) -> Card Image 2/3 (3s opacity fade slideshow) |
| 19 | `./assets/3-IITMANDI.jpeg` | `extracted-site/assets/3-IITMANDI.jpeg` | 200 | 211.2 KB (216,243 B) | #/competitions -> Competition Card 1/19: Chitkara University (DICE Team) participates at  IIT Mandi in Xpecto 2026: 14-16March 2026 (sno=19) -> Card Image 3/3 (3s opacity fade slideshow) |
| 20 | `./assets/BlogPageImg1.png` | `extracted-site/assets/BlogPageImg1.png` | 200 | 640.6 KB (656,018 B) | #/national -> Entry 9/9: Exploring Machine Learning Applications Workshop at Chitkara University -> Left column photo (even index) |
| 21 | `./assets/BlogPageImg2.png` | `extracted-site/assets/BlogPageImg2.png` | 200 | 826.9 KB (846,722 B) | #/national -> Entry 8/9: TechQuake 2023: A Hackathon Extravaganza at Chitkara University -> Right column photo (odd index) |
| 22 | `./assets/BlogPageImg4.png` | `extracted-site/assets/BlogPageImg4.png` | 200 | 601.7 KB (616,176 B) | #/national -> Entry 7/9: Empowering Minds: Exploring Machine Learning Workshop at Chitkara University -> Left column photo (even index) |
| 23 | `./assets/BlogPageImg5.png` | `extracted-site/assets/BlogPageImg5.png` | 200 | 541.2 KB (554,154 B) | #/national -> Entry 6/9: Blockbash Workshop: Unlocking the Power of Blockchain at Chitkara University -> Right column photo (odd index) |
| 24 | `./assets/BlogPageImg6.png` | `extracted-site/assets/BlogPageImg6.png` | 200 | 695.2 KB (711,888 B) | #/national -> Entry 5/9: Innovative Endeavors: DICE Technovation Project Exhibition at Chitkara University -> Left column photo (even index) |
| 25 | `./assets/BlogPageImg7.png` | `extracted-site/assets/BlogPageImg7.png` | 200 | 572.8 KB (586,595 B) | #/national -> Entry 4/9: Chitkara University Represents Punjab at Bharatiya Vigyan Sammelan 2023 -> Right column photo (odd index) |
| 26 | `./assets/EngineerDayCelebrations-1.jpeg` | `extracted-site/assets/EngineerDayCelebrations-1.jpeg` | 200 | 328.4 KB (336,326 B) | #/competitions -> Competition Card 8/19: Engineer's Day Celebrations (sno=12) -> Card Image 1/9 (3s opacity fade slideshow) |
| 27 | `./assets/EngineerDayCelebrations-2.jpeg` | `extracted-site/assets/EngineerDayCelebrations-2.jpeg` | 200 | 417.9 KB (427,956 B) | #/competitions -> Competition Card 8/19: Engineer's Day Celebrations (sno=12) -> Card Image 2/9 (3s opacity fade slideshow) |
| 28 | `./assets/EngineerDayCelebrations-3.jpeg` | `extracted-site/assets/EngineerDayCelebrations-3.jpeg` | 200 | 478.0 KB (489,476 B) | #/competitions -> Competition Card 8/19: Engineer's Day Celebrations (sno=12) -> Card Image 3/9 (3s opacity fade slideshow) |
| 29 | `./assets/EngineerDayCelebrations-4.jpeg` | `extracted-site/assets/EngineerDayCelebrations-4.jpeg` | 200 | 235.3 KB (240,996 B) | #/competitions -> Competition Card 8/19: Engineer's Day Celebrations (sno=12) -> Card Image 4/9 (3s opacity fade slideshow) |
| 30 | `./assets/EngineerDayCelebrations-5.jpeg` | `extracted-site/assets/EngineerDayCelebrations-5.jpeg` | 200 | 539.5 KB (552,451 B) | #/competitions -> Competition Card 8/19: Engineer's Day Celebrations (sno=12) -> Card Image 5/9 (3s opacity fade slideshow) |
| 31 | `./assets/EngineerDayCelebrations-6.jpeg` | `extracted-site/assets/EngineerDayCelebrations-6.jpeg` | 200 | 403.6 KB (413,270 B) | #/competitions -> Competition Card 8/19: Engineer's Day Celebrations (sno=12) -> Card Image 6/9 (3s opacity fade slideshow) |
| 32 | `./assets/EngineerDayCelebrations-7.jpeg` | `extracted-site/assets/EngineerDayCelebrations-7.jpeg` | 200 | 189.9 KB (194,457 B) | #/competitions -> Competition Card 8/19: Engineer's Day Celebrations (sno=12) -> Card Image 7/9 (3s opacity fade slideshow) |
| 33 | `./assets/EngineerDayCelebrations-8.jpeg` | `extracted-site/assets/EngineerDayCelebrations-8.jpeg` | 200 | 497.7 KB (509,665 B) | #/competitions -> Competition Card 8/19: Engineer's Day Celebrations (sno=12) -> Card Image 8/9 (3s opacity fade slideshow) |
| 34 | `./assets/EngineerDayCelebrations-9.jpeg` | `extracted-site/assets/EngineerDayCelebrations-9.jpeg` | 200 | 506.7 KB (518,844 B) | #/competitions -> Competition Card 8/19: Engineer's Day Celebrations (sno=12) -> Card Image 9/9 (3s opacity fade slideshow) |
| 35 | `./assets/FDP/2024-poster.jpeg` | `extracted-site/assets/FDP/2024-poster.jpeg` | 200 | 330.0 KB (337,871 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 1/29 (3s auto-rotate, h-64) |
| 36 | `./assets/FDP/2026-S4-1.jpeg` | `extracted-site/assets/FDP/2026-S4-1.jpeg` | 200 | 190.8 KB (195,400 B) | #/FDP -> FDP Card 3/3: Emerging Interdisciplinary Technologies in Engineering 3.0 (2026-06-29 to 2026-07-03) -> Slideshow Frame 2/3 (3s auto-rotate, h-64) |
| 37 | `./assets/FDP/2026-S4-2.jpeg` | `(not downloaded — 404/failed)` | 404 | 0 B | #/FDP -> FDP Card 3/3: Emerging Interdisciplinary Technologies in Engineering 3.0 (2026-06-29 to 2026-07-03) -> Slideshow Frame 3/3 (3s auto-rotate, h-64) |
| 38 | `./assets/FDP/Day1/day1-1.jpeg` | `extracted-site/assets/FDP/Day1/day1-1.jpeg` | 200 | 374.8 KB (383,783 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 2/29 (3s auto-rotate, h-64) |
| 39 | `./assets/FDP/Day1/day1-2.jpeg` | `extracted-site/assets/FDP/Day1/day1-2.jpeg` | 200 | 459.1 KB (470,148 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 3/29 (3s auto-rotate, h-64) |
| 40 | `./assets/FDP/Day1/day1-4.jpeg` | `extracted-site/assets/FDP/Day1/day1-4.jpeg` | 200 | 386.5 KB (395,799 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 4/29 (3s auto-rotate, h-64) ;; #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 5/29 (3s auto-rotate, h-64) |
| 41 | `./assets/FDP/Day2/Day2.1.jpeg` | `extracted-site/assets/FDP/Day2/Day2.1.jpeg` | 200 | 367.4 KB (376,245 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 6/29 (3s auto-rotate, h-64) |
| 42 | `./assets/FDP/Day2/Day2.2.jpeg` | `extracted-site/assets/FDP/Day2/Day2.2.jpeg` | 200 | 331.4 KB (339,361 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 7/29 (3s auto-rotate, h-64) |
| 43 | `./assets/FDP/Day2/Day2.3.jpeg` | `extracted-site/assets/FDP/Day2/Day2.3.jpeg` | 200 | 367.5 KB (376,354 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 8/29 (3s auto-rotate, h-64) |
| 44 | `./assets/FDP/Day2/Day2.4.jpeg` | `extracted-site/assets/FDP/Day2/Day2.4.jpeg` | 200 | 374.5 KB (383,456 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 9/29 (3s auto-rotate, h-64) |
| 45 | `./assets/FDP/Day2/Day2.5.jpeg` | `extracted-site/assets/FDP/Day2/Day2.5.jpeg` | 200 | 316.3 KB (323,845 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 10/29 (3s auto-rotate, h-64) |
| 46 | `./assets/FDP/Day2/Day2.6.jpeg` | `extracted-site/assets/FDP/Day2/Day2.6.jpeg` | 200 | 378.7 KB (387,802 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 11/29 (3s auto-rotate, h-64) |
| 47 | `./assets/FDP/Day3/Day3 (1).jpeg` | `extracted-site/assets/FDP/Day3/Day3 (1).jpeg` | 200 | 241.6 KB (247,375 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 12/29 (3s auto-rotate, h-64) |
| 48 | `./assets/FDP/Day3/Day3 (2).jpeg` | `extracted-site/assets/FDP/Day3/Day3 (2).jpeg` | 200 | 353.2 KB (361,727 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 13/29 (3s auto-rotate, h-64) |
| 49 | `./assets/FDP/Day3/Day3 (3).jpeg` | `extracted-site/assets/FDP/Day3/Day3 (3).jpeg` | 200 | 316.6 KB (324,235 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 14/29 (3s auto-rotate, h-64) |
| 50 | `./assets/FDP/Day3/Day3 (4).jpeg` | `extracted-site/assets/FDP/Day3/Day3 (4).jpeg` | 200 | 400.3 KB (409,951 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 15/29 (3s auto-rotate, h-64) |
| 51 | `./assets/FDP/Day3/Day3 (5).jpeg` | `extracted-site/assets/FDP/Day3/Day3 (5).jpeg` | 200 | 361.0 KB (369,707 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 16/29 (3s auto-rotate, h-64) |
| 52 | `./assets/FDP/Day4/Day4 (1).jpeg` | `extracted-site/assets/FDP/Day4/Day4 (1).jpeg` | 200 | 380.3 KB (389,385 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 17/29 (3s auto-rotate, h-64) |
| 53 | `./assets/FDP/Day4/Day4 (2).jpeg` | `extracted-site/assets/FDP/Day4/Day4 (2).jpeg` | 200 | 363.8 KB (372,496 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 18/29 (3s auto-rotate, h-64) |
| 54 | `./assets/FDP/Day4/Day4 (3).jpeg` | `extracted-site/assets/FDP/Day4/Day4 (3).jpeg` | 200 | 124.4 KB (127,354 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 19/29 (3s auto-rotate, h-64) |
| 55 | `./assets/FDP/Day4/Day4 (4).jpeg` | `extracted-site/assets/FDP/Day4/Day4 (4).jpeg` | 200 | 384.4 KB (393,592 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 20/29 (3s auto-rotate, h-64) |
| 56 | `./assets/FDP/Day5/Day5 (1).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (1).jpeg` | 200 | 185.9 KB (190,337 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 21/29 (3s auto-rotate, h-64) |
| 57 | `./assets/FDP/Day5/Day5 (2).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (2).jpeg` | 200 | 234.0 KB (239,583 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 22/29 (3s auto-rotate, h-64) |
| 58 | `./assets/FDP/Day5/Day5 (3).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (3).jpeg` | 200 | 327.8 KB (335,644 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 23/29 (3s auto-rotate, h-64) |
| 59 | `./assets/FDP/Day5/Day5 (4).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (4).jpeg` | 200 | 352.0 KB (360,442 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 24/29 (3s auto-rotate, h-64) |
| 60 | `./assets/FDP/Day5/Day5 (5).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (5).jpeg` | 200 | 159.4 KB (163,253 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 25/29 (3s auto-rotate, h-64) |
| 61 | `./assets/FDP/Day5/Day5 (6).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (6).jpeg` | 200 | 139.1 KB (142,482 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 26/29 (3s auto-rotate, h-64) |
| 62 | `./assets/FDP/Day5/Day5 (7).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (7).jpeg` | 200 | 316.3 KB (323,941 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 27/29 (3s auto-rotate, h-64) |
| 63 | `./assets/FDP/Day5/Day5 (8).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (8).jpeg` | 200 | 163.9 KB (167,827 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 28/29 (3s auto-rotate, h-64) |
| 64 | `./assets/FDP/Day5/Day5 (9).jpeg` | `extracted-site/assets/FDP/Day5/Day5 (9).jpeg` | 200 | 395.0 KB (404,512 B) | #/FDP -> FDP Card 1/3: Emerging Interdisciplinary Technologies in Engineering 1.0 (2024-06-25 to 2024-06-29) -> Slideshow Frame 29/29 (3s auto-rotate, h-64) |
| 65 | `./assets/FDP/FDP POSTER-JUNE2026.jpeg` | `extracted-site/assets/FDP/FDP POSTER-JUNE2026.jpeg` | 200 | 387.2 KB (396,478 B) | #/FDP -> FDP Card 3/3: Emerging Interdisciplinary Technologies in Engineering 3.0 (2026-06-29 to 2026-07-03) -> Slideshow Frame 1/3 (3s auto-rotate, h-64) |
| 66 | `./assets/FDP/day0.jpeg` | `extracted-site/assets/FDP/day0.jpeg` | 200 | 393.3 KB (402,778 B) | #/FDP -> FDP Card 2/3: Emerging Interdisciplinary Technologies in Engineering 2.0 (2025-06-23 to 2025-06-27) -> Slideshow Frame 1/6 (3s auto-rotate, h-64) |
| 67 | `./assets/Hackathons/Punjabpollution/p1.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p1.jpg` | 200 | 208.6 KB (213,635 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 1/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 68 | `./assets/Hackathons/Punjabpollution/p10.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p10.jpg` | 200 | 240.0 KB (245,804 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 10/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 69 | `./assets/Hackathons/Punjabpollution/p11.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p11.jpg` | 200 | 239.3 KB (245,057 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 11/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 70 | `./assets/Hackathons/Punjabpollution/p12.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p12.jpg` | 200 | 226.5 KB (231,885 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 12/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 71 | `./assets/Hackathons/Punjabpollution/p13.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p13.jpg` | 200 | 250.4 KB (256,364 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 13/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 72 | `./assets/Hackathons/Punjabpollution/p14.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p14.jpg` | 200 | 206.0 KB (210,907 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 14/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 73 | `./assets/Hackathons/Punjabpollution/p15.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p15.jpg` | 200 | 249.7 KB (255,725 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 15/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 74 | `./assets/Hackathons/Punjabpollution/p16.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p16.jpg` | 200 | 276.1 KB (282,698 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 16/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 75 | `./assets/Hackathons/Punjabpollution/p17.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p17.jpg` | 200 | 272.9 KB (279,437 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 17/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 76 | `./assets/Hackathons/Punjabpollution/p18.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p18.jpg` | 200 | 266.7 KB (273,145 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 18/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 77 | `./assets/Hackathons/Punjabpollution/p19.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p19.jpg` | 200 | 285.6 KB (292,453 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 19/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 78 | `./assets/Hackathons/Punjabpollution/p2.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p2.jpg` | 200 | 218.8 KB (224,032 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 2/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 79 | `./assets/Hackathons/Punjabpollution/p20.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p20.jpg` | 200 | 165.8 KB (169,743 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 20/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 80 | `./assets/Hackathons/Punjabpollution/p21.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p21.jpg` | 200 | 240.6 KB (246,399 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 21/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 81 | `./assets/Hackathons/Punjabpollution/p22.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p22.jpg` | 200 | 227.3 KB (232,736 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 22/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 82 | `./assets/Hackathons/Punjabpollution/p23.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p23.jpg` | 200 | 212.2 KB (217,248 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 23/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 83 | `./assets/Hackathons/Punjabpollution/p24.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p24.jpg` | 200 | 211.1 KB (216,162 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 24/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 84 | `./assets/Hackathons/Punjabpollution/p25.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p25.jpg` | 200 | 194.6 KB (199,229 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 25/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 85 | `./assets/Hackathons/Punjabpollution/p26.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p26.jpg` | 200 | 205.1 KB (209,985 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 26/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 86 | `./assets/Hackathons/Punjabpollution/p3.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p3.jpg` | 200 | 142.1 KB (145,550 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 3/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 87 | `./assets/Hackathons/Punjabpollution/p4.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p4.jpg` | 200 | 280.2 KB (286,937 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 4/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 88 | `./assets/Hackathons/Punjabpollution/p5.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p5.jpg` | 200 | 247.5 KB (253,427 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 5/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 89 | `./assets/Hackathons/Punjabpollution/p6.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p6.jpg` | 200 | 255.8 KB (261,941 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 6/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 90 | `./assets/Hackathons/Punjabpollution/p7.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p7.jpg` | 200 | 244.8 KB (250,654 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 7/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 91 | `./assets/Hackathons/Punjabpollution/p8.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p8.jpg` | 200 | 241.8 KB (247,555 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 8/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 92 | `./assets/Hackathons/Punjabpollution/p9.jpg` | `extracted-site/assets/Hackathons/Punjabpollution/p9.jpg` | 200 | 267.2 KB (273,639 B) | #/Hackathons -> Section 5/5: Hackathon on Solution For Waste Reduction In Association With Punjab Pollution Control Board (2023) -> Carousel Slide 9/26 (6s auto-rotate + dot buttons, h-[500px]) |
| 93 | `./assets/Hackathons/SAP/SAP1.jpg` | `extracted-site/assets/Hackathons/SAP/SAP1.jpg` | 200 | 276.1 KB (282,768 B) | #/Hackathons -> Section 4/5: Sap Hackathon (2024) -> Carousel Slide 1/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 94 | `./assets/Hackathons/SAP/SAP2.jpg` | `extracted-site/assets/Hackathons/SAP/SAP2.jpg` | 200 | 733.0 KB (750,615 B) | #/Hackathons -> Section 4/5: Sap Hackathon (2024) -> Carousel Slide 2/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 95 | `./assets/Hackathons/SAP/SAP3.jpg` | `extracted-site/assets/Hackathons/SAP/SAP3.jpg` | 200 | 236.4 KB (242,093 B) | #/Hackathons -> Section 4/5: Sap Hackathon (2024) -> Carousel Slide 3/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 96 | `./assets/Hackathons/SAP/SAP4.jpg` | `extracted-site/assets/Hackathons/SAP/SAP4.jpg` | 200 | 211.6 KB (216,638 B) | #/Hackathons -> Section 4/5: Sap Hackathon (2024) -> Carousel Slide 4/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 97 | `./assets/Hackathons/SAP/SAP5.jpg` | `extracted-site/assets/Hackathons/SAP/SAP5.jpg` | 200 | 433.9 KB (444,268 B) | #/Hackathons -> Section 4/5: Sap Hackathon (2024) -> Carousel Slide 5/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 98 | `./assets/Hackathons/SAP/SAP6.jpg` | `extracted-site/assets/Hackathons/SAP/SAP6.jpg` | 200 | 282.6 KB (289,386 B) | #/Hackathons -> Section 4/5: Sap Hackathon (2024) -> Carousel Slide 6/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 99 | `./assets/Hackathons/SAP/SAP7.jpg` | `extracted-site/assets/Hackathons/SAP/SAP7.jpg` | 200 | 314.1 KB (321,651 B) | #/Hackathons -> Section 4/5: Sap Hackathon (2024) -> Carousel Slide 7/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 100 | `./assets/Hackathons/SAP/SAP8.jpg` | `extracted-site/assets/Hackathons/SAP/SAP8.jpg` | 200 | 266.4 KB (272,807 B) | #/Hackathons -> Section 4/5: Sap Hackathon (2024) -> Carousel Slide 8/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 101 | `./assets/Hackathons/SMART_INDIA_HACKATHON (1).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (1).jpeg` | 200 | 188.8 KB (193,366 B) | #/Hackathons -> Section 2/5: Smart India Hackathon (2025) -> Carousel Slide 2/10 (6s auto-rotate + dot buttons, h-[500px]) |
| 102 | `./assets/Hackathons/SMART_INDIA_HACKATHON (2).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (2).jpeg` | 200 | 178.0 KB (182,285 B) | #/Hackathons -> Section 2/5: Smart India Hackathon (2025) -> Carousel Slide 1/10 (6s auto-rotate + dot buttons, h-[500px]) |
| 103 | `./assets/Hackathons/SMART_INDIA_HACKATHON (3).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (3).jpeg` | 200 | 73.2 KB (74,924 B) | #/Hackathons -> Section 2/5: Smart India Hackathon (2025) -> Carousel Slide 3/10 (6s auto-rotate + dot buttons, h-[500px]) |
| 104 | `./assets/Hackathons/SMART_INDIA_HACKATHON (4).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (4).jpeg` | 200 | 456.0 KB (466,918 B) | #/Hackathons -> Section 2/5: Smart India Hackathon (2025) -> Carousel Slide 4/10 (6s auto-rotate + dot buttons, h-[500px]) |
| 105 | `./assets/Hackathons/SMART_INDIA_HACKATHON (5).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (5).jpeg` | 200 | 155.1 KB (158,827 B) | #/Hackathons -> Section 2/5: Smart India Hackathon (2025) -> Carousel Slide 5/10 (6s auto-rotate + dot buttons, h-[500px]) |
| 106 | `./assets/Hackathons/SMART_INDIA_HACKATHON (6).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (6).jpeg` | 200 | 382.7 KB (391,838 B) | #/Hackathons -> Section 2/5: Smart India Hackathon (2025) -> Carousel Slide 6/10 (6s auto-rotate + dot buttons, h-[500px]) |
| 107 | `./assets/Hackathons/SMART_INDIA_HACKATHON (7).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (7).jpeg` | 200 | 377.2 KB (386,247 B) | #/Hackathons -> Section 2/5: Smart India Hackathon (2025) -> Carousel Slide 7/10 (6s auto-rotate + dot buttons, h-[500px]) |
| 108 | `./assets/Hackathons/SMART_INDIA_HACKATHON (8).jpeg` | `extracted-site/assets/Hackathons/SMART_INDIA_HACKATHON (8).jpeg` | 200 | 326.4 KB (334,271 B) | #/Hackathons -> Section 2/5: Smart India Hackathon (2025) -> Carousel Slide 8/10 (6s auto-rotate + dot buttons, h-[500px]) |
| 109 | `./assets/Hackathons/SmartCatalogingHackathon/image (1).jpeg` | `extracted-site/assets/Hackathons/SmartCatalogingHackathon/image (1).jpeg` | 200 | 350.8 KB (359,214 B) | #/Hackathons -> Section 3/5: Smart Cataloging Hackathon with Shopclues (2024) -> Carousel Slide 1/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 110 | `./assets/Hackathons/SmartCatalogingHackathon/image (2).jpeg` | `extracted-site/assets/Hackathons/SmartCatalogingHackathon/image (2).jpeg` | 200 | 375.2 KB (384,159 B) | #/Hackathons -> Section 3/5: Smart Cataloging Hackathon with Shopclues (2024) -> Carousel Slide 2/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 111 | `./assets/Hackathons/SmartCatalogingHackathon/image (3).jpeg` | `extracted-site/assets/Hackathons/SmartCatalogingHackathon/image (3).jpeg` | 200 | 292.9 KB (299,911 B) | #/Hackathons -> Section 3/5: Smart Cataloging Hackathon with Shopclues (2024) -> Carousel Slide 3/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 112 | `./assets/Hackathons/SmartCatalogingHackathon/image (4).jpeg` | `extracted-site/assets/Hackathons/SmartCatalogingHackathon/image (4).jpeg` | 200 | 574.0 KB (587,752 B) | #/Hackathons -> Section 3/5: Smart Cataloging Hackathon with Shopclues (2024) -> Carousel Slide 4/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 113 | `./assets/Hackathons/SmartCatalogingHackathon/image (5).jpeg` | `extracted-site/assets/Hackathons/SmartCatalogingHackathon/image (5).jpeg` | 200 | 593.4 KB (607,659 B) | #/Hackathons -> Section 3/5: Smart Cataloging Hackathon with Shopclues (2024) -> Carousel Slide 5/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 114 | `./assets/Hackathons/SmartCatalogingHackathon/image (6).jpeg` | `extracted-site/assets/Hackathons/SmartCatalogingHackathon/image (6).jpeg` | 200 | 593.4 KB (607,659 B) | #/Hackathons -> Section 3/5: Smart Cataloging Hackathon with Shopclues (2024) -> Carousel Slide 6/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 115 | `./assets/Hackathons/SmartCatalogingHackathon/image (7).jpeg` | `extracted-site/assets/Hackathons/SmartCatalogingHackathon/image (7).jpeg` | 200 | 295.2 KB (302,287 B) | #/Hackathons -> Section 3/5: Smart Cataloging Hackathon with Shopclues (2024) -> Carousel Slide 7/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 116 | `./assets/MW21MARCH1.jpeg` | `extracted-site/assets/MW21MARCH1.jpeg` | 200 | 162.6 KB (166,501 B) | #/event (and #/ Section 3 Carousel) -> Event Card 2/20: AI Driven Research Tools and Safety for Manuscript Writing (id=19, 2026-03-21) -> Card Image 2/3 (5s auto-rotate inside 15s 3-card carousel) |
| 117 | `./assets/MW21MARCH2.jpeg` | `extracted-site/assets/MW21MARCH2.jpeg` | 200 | 267.5 KB (273,888 B) | #/event (and #/ Section 3 Carousel) -> Event Card 2/20: AI Driven Research Tools and Safety for Manuscript Writing (id=19, 2026-03-21) -> Card Image 1/3 (5s auto-rotate inside 15s 3-card carousel) |
| 118 | `./assets/MW21MARCH3.jpeg` | `extracted-site/assets/MW21MARCH3.jpeg` | 200 | 297.8 KB (304,943 B) | #/event (and #/ Section 3 Carousel) -> Event Card 2/20: AI Driven Research Tools and Safety for Manuscript Writing (id=19, 2026-03-21) -> Card Image 3/3 (5s auto-rotate inside 15s 3-card carousel) |
| 119 | `./assets/blog1.jpeg` | `extracted-site/assets/blog1.jpeg` | 200 | 240.9 KB (246,674 B) | #/event (and #/ Section 3 Carousel) -> Event Card 15/20: National Science Day Presentation Competition (id=5, 2024-02-28) -> Card Image 1/1 (5s auto-rotate inside 15s 3-card carousel) |
| 120 | `./assets/blog2.jpeg` | `extracted-site/assets/blog2.jpeg` | 200 | 285.9 KB (292,740 B) | #/event (and #/ Section 3 Carousel) -> Event Card 16/20: Arduino and IoT Workshop (id=4, 2024-02-03) -> Card Image 1/1 (5s auto-rotate inside 15s 3-card carousel) |
| 121 | `./assets/blog3.jpeg` | `extracted-site/assets/blog3.jpeg` | 200 | 404.2 KB (413,914 B) | #/event (and #/ Section 3 Carousel) -> Event Card 17/20: Dice-Skoar Gamers Arcade (id=3, 2023-12-08) -> Card Image 1/1 (5s auto-rotate inside 15s 3-card carousel) |
| 122 | `./assets/blog4.jpeg` | `extracted-site/assets/blog4.jpeg` | 200 | 78.2 KB (80,035 B) | #/event (and #/ Section 3 Carousel) -> Event Card 19/20: International Conference (id=1, 2023-01-01) -> Card Image 1/1 (5s auto-rotate inside 15s 3-card carousel) |
| 123 | `./assets/blog5.jpeg` | `extracted-site/assets/blog5.jpeg` | 200 | 106.9 KB (109,515 B) | #/event (and #/ Section 3 Carousel) -> Event Card 18/20: Expert Talk on Data Structures (id=2, 2023-08-04) -> Card Image 1/1 (5s auto-rotate inside 15s 3-card carousel) |
| 124 | `./assets/chart.png` | `extracted-site/assets/chart.png` | 200 | 44.4 KB (45,478 B) | #/research -> Tab 1: Publications -> Top centered QPS/APS Summary Chart |
| 125 | `./assets/comp1.png` | `extracted-site/assets/comp1.png` | 200 | 69.3 KB (70,982 B) | #/competitions -> Competition Card 19/19: CentuRlTon Hackathon (sno=1) -> Card Image 1/1 (single static image) |
| 126 | `./assets/comp10.png` | `extracted-site/assets/comp10.png` | 200 | 33.2 KB (34,041 B) | #/competitions -> Competition Card 9/19: Hackathon Solution for Waste Reduction (sno=11) -> Card Image 1/1 (single static image) |
| 127 | `./assets/comp12.png` | `extracted-site/assets/comp12.png` | 200 | 78.9 KB (80,830 B) | #/competitions -> Competition Card 7/19: TechQuake 2023 (sno=13) -> Card Image 1/1 (single static image) |
| 128 | `./assets/comp13.png` | `extracted-site/assets/comp13.png` | 200 | 109.5 KB (112,144 B) | #/competitions -> Competition Card 14/19: India International Science Festival (sno=6) -> Card Image 1/1 (single static image) |
| 129 | `./assets/comp2.png` | `extracted-site/assets/comp2.png` | 200 | 37.7 KB (38,569 B) | #/competitions -> Competition Card 18/19: Tech. Future Hackathon (sno=2) -> Card Image 1/1 (single static image) |
| 130 | `./assets/comp3.png` | `extracted-site/assets/comp3.png` | 200 | 43.4 KB (44,434 B) | #/competitions -> Competition Card 17/19: Swach Technology Challenge (sno=3) -> Card Image 1/1 (single static image) |
| 131 | `./assets/comp4.png` | `extracted-site/assets/comp4.png` | 200 | 40.7 KB (41,678 B) | #/competitions -> Competition Card 16/19: Tech. Hacks 3.0 (sno=4) -> Card Image 1/1 (single static image) |
| 132 | `./assets/comp5.png` | `extracted-site/assets/comp5.png` | 200 | 35.0 KB (35,816 B) | #/competitions -> Competition Card 15/19: Smart App Development Hackathon (sno=5) -> Card Image 1/1 (single static image) |
| 133 | `./assets/comp6.png` | `extracted-site/assets/comp6.png` | 200 | 126.1 KB (129,157 B) | #/competitions -> Competition Card 13/19: 5th Technovation Hackathon (sno=7) -> Card Image 1/1 (single static image) |
| 134 | `./assets/comp7.png` | `extracted-site/assets/comp7.png` | 200 | 40.7 KB (41,642 B) | #/competitions -> Competition Card 12/19: Chitkara Valorant Championship (sno=8) -> Card Image 1/1 (single static image) |
| 135 | `./assets/comp9.png` | `extracted-site/assets/comp9.png` | 200 | 55.7 KB (57,079 B) | #/competitions -> Competition Card 10/19: Hack IT Sapiens (sno=10) -> Card Image 1/1 (single static image) |
| 136 | `./assets/dice_ebike.jpg` | `extracted-site/assets/dice_ebike.jpg` | 200 | 165.5 KB (169,489 B) | #/competitions -> Competition Card 5/19: DICE wins positions in Sustainable Eco Harvesting - Agro Expo Competition for Green Future (sno=15) -> Card Image 1/1 (single static image) |
| 137 | `./assets/dr_danveer_mandal_2.jpg` | `extracted-site/assets/dr_danveer_mandal_2.jpg` | 200 | 153.9 KB (157,584 B) | #/about -> Section 3: Our Esteemed Staff (4-Card Row) -> Staff Card 1/4 |
| 138 | `./assets/dr_pardeep_jindal.jpg` | `extracted-site/assets/dr_pardeep_jindal.jpg` | 200 | 12.9 KB (13,196 B) | #/about -> Section 3: Our Esteemed Staff (4-Card Row) -> Staff Card 2/4 |
| 139 | `./assets/events/2025-02-02-Arduino-NodeMCU-Using-Sensors.jpg` | `extracted-site/assets/events/2025-02-02-Arduino-NodeMCU-Using-Sensors.jpg` | 200 | 100.9 KB (103,356 B) | #/event (and #/ Section 3 Carousel) -> Event Card 12/20: Arduino/NodeMCU using Sensors (id=8, 2025-04-14) -> Card Image 1/1 (5s auto-rotate inside 15s 3-card carousel) |
| 140 | `./assets/events/2025-02-13-Drone-Workshop.jpg` | `extracted-site/assets/events/2025-02-13-Drone-Workshop.jpg` | 200 | 266.9 KB (273,288 B) | #/event (and #/ Section 3 Carousel) -> Event Card 13/20: Innovative Ideas Implementation Using Drone (id=7, 2025-02-13) -> Card Image 1/1 (5s auto-rotate inside 15s 3-card carousel) |
| 141 | `./assets/events/2025-03-08-RevExpo.jpg` | `extracted-site/assets/events/2025-03-08-RevExpo.jpg` | 200 | 197.2 KB (201,950 B) | #/national -> Entry 1/9: REV Expo 2025 -> Left column photo (even index) |
| 142 | `./assets/events/2025-04-07-Indo-African-Meet.jpg` | `extracted-site/assets/events/2025-04-07-Indo-African-Meet.jpg` | 200 | 177.6 KB (181,906 B) | #/event (and #/ Section 3 Carousel) -> Event Card 11/20: Indo-African Academia Industry Meet (id=9, 2025-04-07) -> Card Image 1/1 (5s auto-rotate inside 15s 3-card carousel) |
| 143 | `./assets/events/2025-04-14-Innovations-in-Computer-Vision-Techniques.jpg` | `extracted-site/assets/events/2025-04-14-Innovations-in-Computer-Vision-Techniques.jpg` | 200 | 373.7 KB (382,621 B) | #/event (and #/ Section 3 Carousel) -> Event Card 14/20: Innovation in Computer Vision Techniques (id=6, 2025-02-27) -> Card Image 1/1 (5s auto-rotate inside 15s 3-card carousel) |
| 144 | `./assets/events/2025-04-24-Vigyaan-Manthan-2025.jpg` | `extracted-site/assets/events/2025-04-24-Vigyaan-Manthan-2025.jpg` | 200 | 325.8 KB (333,621 B) | #/event (and #/ Section 3 Carousel) -> Event Card 10/20: Vigyaan Manthan 2025 (id=10, 2025-04-24) -> Card Image 1/1 (5s auto-rotate inside 15s 3-card carousel) |
| 145 | `./assets/events/CLOUD1.jpeg` | `extracted-site/assets/events/CLOUD1.jpeg` | 200 | 209.8 KB (214,812 B) | #/event (and #/ Section 3 Carousel) -> Event Card 1/20: Cloud Computing and Its Applications (id=20, 2026-03-28) -> Card Image 1/3 (5s auto-rotate inside 15s 3-card carousel) |
| 146 | `./assets/events/CLOUD2.jpeg` | `extracted-site/assets/events/CLOUD2.jpeg` | 200 | 208.2 KB (213,148 B) | #/event (and #/ Section 3 Carousel) -> Event Card 1/20: Cloud Computing and Its Applications (id=20, 2026-03-28) -> Card Image 2/3 (5s auto-rotate inside 15s 3-card carousel) |
| 147 | `./assets/events/CLOUD3.jpeg` | `extracted-site/assets/events/CLOUD3.jpeg` | 200 | 206.2 KB (211,103 B) | #/event (and #/ Section 3 Carousel) -> Event Card 1/20: Cloud Computing and Its Applications (id=20, 2026-03-28) -> Card Image 3/3 (5s auto-rotate inside 15s 3-card carousel) |
| 148 | `./assets/events/EXPERT_SESSION-0.jpeg` | `extracted-site/assets/events/EXPERT_SESSION-0.jpeg` | 200 | 348.2 KB (356,574 B) | #/event (and #/ Section 3 Carousel) -> Event Card 9/20: Expert Session By Dr.Rajneesh Talwar for Abstract writing (id=11, 2025-07-14) -> Card Image 1/3 (5s auto-rotate inside 15s 3-card carousel) |
| 149 | `./assets/events/EXPERT_SESSION-1.jpeg` | `extracted-site/assets/events/EXPERT_SESSION-1.jpeg` | 200 | 404.2 KB (413,872 B) | #/event (and #/ Section 3 Carousel) -> Event Card 9/20: Expert Session By Dr.Rajneesh Talwar for Abstract writing (id=11, 2025-07-14) -> Card Image 2/3 (5s auto-rotate inside 15s 3-card carousel) |
| 150 | `./assets/events/EXPERT_SESSION-2.jpeg` | `extracted-site/assets/events/EXPERT_SESSION-2.jpeg` | 200 | 474.8 KB (486,158 B) | #/event (and #/ Section 3 Carousel) -> Event Card 9/20: Expert Session By Dr.Rajneesh Talwar for Abstract writing (id=11, 2025-07-14) -> Card Image 3/3 (5s auto-rotate inside 15s 3-card carousel) |
| 151 | `./assets/events/SIH26-1.1.jpg` | `(not downloaded — 404/failed)` | 404 | 0 B | #/Hackathons -> Section 1/5: Smart India Hackathon (2026) -> Carousel Slide 1/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 152 | `./assets/events/SIH26-1.JPG` | `(not downloaded — 404/failed)` | 404 | 0 B | #/Hackathons -> Section 1/5: Smart India Hackathon (2026) -> Carousel Slide 2/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 153 | `./assets/events/SIH26-2.1.JPG` | `(not downloaded — 404/failed)` | 404 | 0 B | #/Hackathons -> Section 1/5: Smart India Hackathon (2026) -> Carousel Slide 3/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 154 | `./assets/events/SIH26-2.2.jpg` | `(not downloaded — 404/failed)` | 404 | 0 B | #/Hackathons -> Section 1/5: Smart India Hackathon (2026) -> Carousel Slide 4/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 155 | `./assets/events/SIH26-2.JPG` | `(not downloaded — 404/failed)` | 404 | 0 B | #/Hackathons -> Section 1/5: Smart India Hackathon (2026) -> Carousel Slide 5/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 156 | `./assets/events/SIH26-3.2.jpg` | `(not downloaded — 404/failed)` | 404 | 0 B | #/Hackathons -> Section 1/5: Smart India Hackathon (2026) -> Carousel Slide 6/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 157 | `./assets/events/SIH26-4.jpg` | `(not downloaded — 404/failed)` | 404 | 0 B | #/Hackathons -> Section 1/5: Smart India Hackathon (2026) -> Carousel Slide 7/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 158 | `./assets/events/SIH26-5.1.JPG` | `(not downloaded — 404/failed)` | 404 | 0 B | #/Hackathons -> Section 1/5: Smart India Hackathon (2026) -> Carousel Slide 8/8 (6s auto-rotate + dot buttons, h-[500px]) |
| 159 | `./assets/events/Shiksha (5).jpeg` | `extracted-site/assets/events/Shiksha (5).jpeg` | 200 | 232.3 KB (237,906 B) | #/event (and #/ Section 3 Carousel) -> Event Card 5/20: Shiksha Mahakumbh Abhiyan 2025 (id=16, 2025-11-02) -> Card Image 5/6 (5s auto-rotate inside 15s 3-card carousel) |
| 160 | `./assets/events/Shiksha (6).jpeg` | `extracted-site/assets/events/Shiksha (6).jpeg` | 200 | 145.6 KB (149,124 B) | #/event (and #/ Section 3 Carousel) -> Event Card 5/20: Shiksha Mahakumbh Abhiyan 2025 (id=16, 2025-11-02) -> Card Image 6/6 (5s auto-rotate inside 15s 3-card carousel) |
| 161 | `./assets/events/TECHINNOVATE-1.jpg` | `extracted-site/assets/events/TECHINNOVATE-1.jpg` | 200 | 230.4 KB (235,904 B) | #/event (and #/ Section 3 Carousel) -> Event Card 7/20: Techinnovate 2.0 (id=13, 2025-05-19) -> Card Image 1/10 (5s auto-rotate inside 15s 3-card carousel) |
| 162 | `./assets/events/TECHINNOVATE-10.jpeg` | `extracted-site/assets/events/TECHINNOVATE-10.jpeg` | 200 | 142.8 KB (146,245 B) | #/event (and #/ Section 3 Carousel) -> Event Card 7/20: Techinnovate 2.0 (id=13, 2025-05-19) -> Card Image 10/10 (5s auto-rotate inside 15s 3-card carousel) |
| 163 | `./assets/events/TECHINNOVATE-2.jpeg` | `extracted-site/assets/events/TECHINNOVATE-2.jpeg` | 200 | 449.9 KB (460,687 B) | #/event (and #/ Section 3 Carousel) -> Event Card 7/20: Techinnovate 2.0 (id=13, 2025-05-19) -> Card Image 2/10 (5s auto-rotate inside 15s 3-card carousel) |
| 164 | `./assets/events/TECHINNOVATE-3.jpeg` | `extracted-site/assets/events/TECHINNOVATE-3.jpeg` | 200 | 131.7 KB (134,857 B) | #/event (and #/ Section 3 Carousel) -> Event Card 7/20: Techinnovate 2.0 (id=13, 2025-05-19) -> Card Image 3/10 (5s auto-rotate inside 15s 3-card carousel) |
| 165 | `./assets/events/TECHINNOVATE-4.jpeg` | `extracted-site/assets/events/TECHINNOVATE-4.jpeg` | 200 | 170.6 KB (174,692 B) | #/event (and #/ Section 3 Carousel) -> Event Card 7/20: Techinnovate 2.0 (id=13, 2025-05-19) -> Card Image 4/10 (5s auto-rotate inside 15s 3-card carousel) |
| 166 | `./assets/events/TECHINNOVATE-5.jpeg` | `extracted-site/assets/events/TECHINNOVATE-5.jpeg` | 200 | 162.5 KB (166,352 B) | #/event (and #/ Section 3 Carousel) -> Event Card 7/20: Techinnovate 2.0 (id=13, 2025-05-19) -> Card Image 5/10 (5s auto-rotate inside 15s 3-card carousel) |
| 167 | `./assets/events/TECHINNOVATE-6.jpeg` | `extracted-site/assets/events/TECHINNOVATE-6.jpeg` | 200 | 170.9 KB (174,990 B) | #/event (and #/ Section 3 Carousel) -> Event Card 7/20: Techinnovate 2.0 (id=13, 2025-05-19) -> Card Image 6/10 (5s auto-rotate inside 15s 3-card carousel) |
| 168 | `./assets/events/TECHINNOVATE-7.jpeg` | `extracted-site/assets/events/TECHINNOVATE-7.jpeg` | 200 | 145.8 KB (149,321 B) | #/event (and #/ Section 3 Carousel) -> Event Card 7/20: Techinnovate 2.0 (id=13, 2025-05-19) -> Card Image 7/10 (5s auto-rotate inside 15s 3-card carousel) |
| 169 | `./assets/events/TECHINNOVATE-8.jpeg` | `extracted-site/assets/events/TECHINNOVATE-8.jpeg` | 200 | 131.6 KB (134,790 B) | #/event (and #/ Section 3 Carousel) -> Event Card 7/20: Techinnovate 2.0 (id=13, 2025-05-19) -> Card Image 8/10 (5s auto-rotate inside 15s 3-card carousel) |
| 170 | `./assets/events/TECHINNOVATE-9.jpeg` | `extracted-site/assets/events/TECHINNOVATE-9.jpeg` | 200 | 149.5 KB (153,115 B) | #/event (and #/ Section 3 Carousel) -> Event Card 7/20: Techinnovate 2.0 (id=13, 2025-05-19) -> Card Image 9/10 (5s auto-rotate inside 15s 3-card carousel) |
| 171 | `./assets/events/TECHNOVISION_4.0-1.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-1.jpeg` | 200 | 396.4 KB (405,871 B) | #/event (and #/ Section 3 Carousel) -> Event Card 8/20: Technovision 4.0 (id=12, 2025-05-31) -> Card Image 1/12 (5s auto-rotate inside 15s 3-card carousel) |
| 172 | `./assets/events/TECHNOVISION_4.0-10.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-10.jpeg` | 200 | 158.6 KB (162,413 B) | #/event (and #/ Section 3 Carousel) -> Event Card 8/20: Technovision 4.0 (id=12, 2025-05-31) -> Card Image 10/12 (5s auto-rotate inside 15s 3-card carousel) |
| 173 | `./assets/events/TECHNOVISION_4.0-11.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-11.jpeg` | 200 | 142.8 KB (146,242 B) | #/event (and #/ Section 3 Carousel) -> Event Card 8/20: Technovision 4.0 (id=12, 2025-05-31) -> Card Image 11/12 (5s auto-rotate inside 15s 3-card carousel) |
| 174 | `./assets/events/TECHNOVISION_4.0-12.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-12.jpeg` | 200 | 165.9 KB (169,901 B) | #/event (and #/ Section 3 Carousel) -> Event Card 8/20: Technovision 4.0 (id=12, 2025-05-31) -> Card Image 12/12 (5s auto-rotate inside 15s 3-card carousel) |
| 175 | `./assets/events/TECHNOVISION_4.0-2.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-2.jpeg` | 200 | 495.7 KB (507,639 B) | #/event (and #/ Section 3 Carousel) -> Event Card 8/20: Technovision 4.0 (id=12, 2025-05-31) -> Card Image 2/12 (5s auto-rotate inside 15s 3-card carousel) |
| 176 | `./assets/events/TECHNOVISION_4.0-3.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-3.jpeg` | 200 | 437.4 KB (447,897 B) | #/event (and #/ Section 3 Carousel) -> Event Card 8/20: Technovision 4.0 (id=12, 2025-05-31) -> Card Image 3/12 (5s auto-rotate inside 15s 3-card carousel) |
| 177 | `./assets/events/TECHNOVISION_4.0-4.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-4.jpeg` | 200 | 273.6 KB (280,121 B) | #/event (and #/ Section 3 Carousel) -> Event Card 8/20: Technovision 4.0 (id=12, 2025-05-31) -> Card Image 4/12 (5s auto-rotate inside 15s 3-card carousel) |
| 178 | `./assets/events/TECHNOVISION_4.0-5.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-5.jpeg` | 200 | 178.6 KB (182,841 B) | #/event (and #/ Section 3 Carousel) -> Event Card 8/20: Technovision 4.0 (id=12, 2025-05-31) -> Card Image 5/12 (5s auto-rotate inside 15s 3-card carousel) |
| 179 | `./assets/events/TECHNOVISION_4.0-6.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-6.jpeg` | 200 | 183.1 KB (187,534 B) | #/event (and #/ Section 3 Carousel) -> Event Card 8/20: Technovision 4.0 (id=12, 2025-05-31) -> Card Image 6/12 (5s auto-rotate inside 15s 3-card carousel) |
| 180 | `./assets/events/TECHNOVISION_4.0-7.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-7.jpeg` | 200 | 435.4 KB (445,857 B) | #/event (and #/ Section 3 Carousel) -> Event Card 8/20: Technovision 4.0 (id=12, 2025-05-31) -> Card Image 7/12 (5s auto-rotate inside 15s 3-card carousel) |
| 181 | `./assets/events/TECHNOVISION_4.0-8.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-8.jpeg` | 200 | 177.1 KB (181,345 B) | #/event (and #/ Section 3 Carousel) -> Event Card 8/20: Technovision 4.0 (id=12, 2025-05-31) -> Card Image 8/12 (5s auto-rotate inside 15s 3-card carousel) |
| 182 | `./assets/events/TECHNOVISION_4.0-9.jpeg` | `extracted-site/assets/events/TECHNOVISION_4.0-9.jpeg` | 200 | 481.9 KB (493,471 B) | #/event (and #/ Section 3 Carousel) -> Event Card 8/20: Technovision 4.0 (id=12, 2025-05-31) -> Card Image 9/12 (5s auto-rotate inside 15s 3-card carousel) |
| 183 | `./assets/events/ar1.jpeg` | `extracted-site/assets/events/ar1.jpeg` | 200 | 337.7 KB (345,810 B) | #/event (and #/ Section 3 Carousel) -> Event Card 4/20: Understanding Arduino for Innovations and IoT Applications (id=17, 2026-02-21) -> Card Image 1/9 (5s auto-rotate inside 15s 3-card carousel) |
| 184 | `./assets/events/ar2.jpeg` | `extracted-site/assets/events/ar2.jpeg` | 200 | 323.3 KB (331,045 B) | #/event (and #/ Section 3 Carousel) -> Event Card 4/20: Understanding Arduino for Innovations and IoT Applications (id=17, 2026-02-21) -> Card Image 2/9 (5s auto-rotate inside 15s 3-card carousel) |
| 185 | `./assets/events/ar3.jpeg` | `extracted-site/assets/events/ar3.jpeg` | 200 | 329.3 KB (337,206 B) | #/event (and #/ Section 3 Carousel) -> Event Card 4/20: Understanding Arduino for Innovations and IoT Applications (id=17, 2026-02-21) -> Card Image 3/9 (5s auto-rotate inside 15s 3-card carousel) |
| 186 | `./assets/events/ar4.jpeg` | `extracted-site/assets/events/ar4.jpeg` | 200 | 221.9 KB (227,190 B) | #/event (and #/ Section 3 Carousel) -> Event Card 4/20: Understanding Arduino for Innovations and IoT Applications (id=17, 2026-02-21) -> Card Image 4/9 (5s auto-rotate inside 15s 3-card carousel) |
| 187 | `./assets/events/ar5.jpeg` | `extracted-site/assets/events/ar5.jpeg` | 200 | 309.1 KB (316,488 B) | #/event (and #/ Section 3 Carousel) -> Event Card 4/20: Understanding Arduino for Innovations and IoT Applications (id=17, 2026-02-21) -> Card Image 5/9 (5s auto-rotate inside 15s 3-card carousel) |
| 188 | `./assets/events/ar6.jpeg` | `extracted-site/assets/events/ar6.jpeg` | 200 | 328.7 KB (336,570 B) | #/event (and #/ Section 3 Carousel) -> Event Card 4/20: Understanding Arduino for Innovations and IoT Applications (id=17, 2026-02-21) -> Card Image 6/9 (5s auto-rotate inside 15s 3-card carousel) |
| 189 | `./assets/events/ar7.jpeg` | `extracted-site/assets/events/ar7.jpeg` | 200 | 320.7 KB (328,351 B) | #/event (and #/ Section 3 Carousel) -> Event Card 4/20: Understanding Arduino for Innovations and IoT Applications (id=17, 2026-02-21) -> Card Image 7/9 (5s auto-rotate inside 15s 3-card carousel) |
| 190 | `./assets/events/ar8.jpeg` | `extracted-site/assets/events/ar8.jpeg` | 200 | 240.1 KB (245,883 B) | #/event (and #/ Section 3 Carousel) -> Event Card 4/20: Understanding Arduino for Innovations and IoT Applications (id=17, 2026-02-21) -> Card Image 8/9 (5s auto-rotate inside 15s 3-card carousel) |
| 191 | `./assets/events/ar9.jpeg` | `extracted-site/assets/events/ar9.jpeg` | 200 | 219.7 KB (224,976 B) | #/event (and #/ Section 3 Carousel) -> Event Card 4/20: Understanding Arduino for Innovations and IoT Applications (id=17, 2026-02-21) -> Card Image 9/9 (5s auto-rotate inside 15s 3-card carousel) |
| 192 | `./assets/events/dice_poster_(002).png` | `extracted-site/assets/events/dice_poster_(002).png` | 200 | 1.53 MB (1,603,968 B) | #/event (and #/ Section 3 Carousel) -> Event Card 20/20: Exploring Hackathons and Projects with DICE (id=14, 2025-08-30) -> Card Image 1/1 (5s auto-rotate inside 15s 3-card carousel) |
| 193 | `./assets/events/dice_poster_remaster.png` | `extracted-site/assets/events/dice_poster_remaster.png` | 200 | 2.28 MB (2,387,677 B) | #/event (and #/ Section 3 Carousel) -> Event Card 6/20: Exploring Hackathons and Projects with DICE (id=15, 2025-08-29) -> Card Image 1/1 (5s auto-rotate inside 15s 3-card carousel) |
| 194 | `./assets/events/mi1.jpeg` | `extracted-site/assets/events/mi1.jpeg` | 200 | 249.7 KB (255,686 B) | #/event (and #/ Section 3 Carousel) -> Event Card 3/20: Machina Inversa (id=18, 2026-02-13) -> Card Image 1/8 (5s auto-rotate inside 15s 3-card carousel) |
| 195 | `./assets/events/mi2.jpeg` | `extracted-site/assets/events/mi2.jpeg` | 200 | 379.5 KB (388,587 B) | #/event (and #/ Section 3 Carousel) -> Event Card 3/20: Machina Inversa (id=18, 2026-02-13) -> Card Image 2/8 (5s auto-rotate inside 15s 3-card carousel) |
| 196 | `./assets/events/mi3.jpeg` | `extracted-site/assets/events/mi3.jpeg` | 200 | 277.1 KB (283,756 B) | #/event (and #/ Section 3 Carousel) -> Event Card 3/20: Machina Inversa (id=18, 2026-02-13) -> Card Image 3/8 (5s auto-rotate inside 15s 3-card carousel) |
| 197 | `./assets/events/mi4.jpeg` | `extracted-site/assets/events/mi4.jpeg` | 200 | 257.8 KB (263,956 B) | #/event (and #/ Section 3 Carousel) -> Event Card 3/20: Machina Inversa (id=18, 2026-02-13) -> Card Image 4/8 (5s auto-rotate inside 15s 3-card carousel) |
| 198 | `./assets/events/mi5.jpeg` | `extracted-site/assets/events/mi5.jpeg` | 200 | 304.5 KB (311,777 B) | #/event (and #/ Section 3 Carousel) -> Event Card 3/20: Machina Inversa (id=18, 2026-02-13) -> Card Image 5/8 (5s auto-rotate inside 15s 3-card carousel) |
| 199 | `./assets/events/mi6.jpeg` | `extracted-site/assets/events/mi6.jpeg` | 200 | 292.4 KB (299,430 B) | #/event (and #/ Section 3 Carousel) -> Event Card 3/20: Machina Inversa (id=18, 2026-02-13) -> Card Image 6/8 (5s auto-rotate inside 15s 3-card carousel) |
| 200 | `./assets/events/mi7.jpeg` | `extracted-site/assets/events/mi7.jpeg` | 200 | 203.6 KB (208,489 B) | #/event (and #/ Section 3 Carousel) -> Event Card 3/20: Machina Inversa (id=18, 2026-02-13) -> Card Image 7/8 (5s auto-rotate inside 15s 3-card carousel) |
| 201 | `./assets/events/mi8.jpeg` | `extracted-site/assets/events/mi8.jpeg` | 200 | 310.1 KB (317,510 B) | #/event (and #/ Section 3 Carousel) -> Event Card 3/20: Machina Inversa (id=18, 2026-02-13) -> Card Image 8/8 (5s auto-rotate inside 15s 3-card carousel) |
| 202 | `./assets/events/shiksha (1).jpeg` | `extracted-site/assets/events/shiksha (1).jpeg` | 200 | 220.6 KB (225,850 B) | #/event (and #/ Section 3 Carousel) -> Event Card 5/20: Shiksha Mahakumbh Abhiyan 2025 (id=16, 2025-11-02) -> Card Image 1/6 (5s auto-rotate inside 15s 3-card carousel) |
| 203 | `./assets/events/shiksha (2).jpeg` | `extracted-site/assets/events/shiksha (2).jpeg` | 200 | 161.0 KB (164,896 B) | #/event (and #/ Section 3 Carousel) -> Event Card 5/20: Shiksha Mahakumbh Abhiyan 2025 (id=16, 2025-11-02) -> Card Image 2/6 (5s auto-rotate inside 15s 3-card carousel) |
| 204 | `./assets/events/shiksha (3).jpeg` | `extracted-site/assets/events/shiksha (3).jpeg` | 200 | 269.7 KB (276,188 B) | #/event (and #/ Section 3 Carousel) -> Event Card 5/20: Shiksha Mahakumbh Abhiyan 2025 (id=16, 2025-11-02) -> Card Image 3/6 (5s auto-rotate inside 15s 3-card carousel) |
| 205 | `./assets/events/shiksha (4).jpeg` | `extracted-site/assets/events/shiksha (4).jpeg` | 200 | 422.5 KB (432,609 B) | #/event (and #/ Section 3 Carousel) -> Event Card 5/20: Shiksha Mahakumbh Abhiyan 2025 (id=16, 2025-11-02) -> Card Image 4/6 (5s auto-rotate inside 15s 3-card carousel) |
| 206 | `./assets/events/voicewheelchair2.mp4` | `extracted-site/assets/events/voicewheelchair2.mp4` | 200 | 5.55 MB (5,815,236 B) | #/projects -> Project Card 9/9: Smart IoT enabled Wheel Chair (id=5) -> Slide 4/4 (4s auto-rotate + dot control + click-to-open lightbox) |
| 207 | `./assets/fdp11.jpeg` | `extracted-site/assets/fdp11.jpeg` | 200 | 217.4 KB (222,607 B) | #/FDP -> FDP Card 2/3: Emerging Interdisciplinary Technologies in Engineering 2.0 (2025-06-23 to 2025-06-27) -> Slideshow Frame 2/6 (3s auto-rotate, h-64) |
| 208 | `./assets/fdp12.jpeg` | `extracted-site/assets/fdp12.jpeg` | 200 | 210.1 KB (215,116 B) | #/FDP -> FDP Card 2/3: Emerging Interdisciplinary Technologies in Engineering 2.0 (2025-06-23 to 2025-06-27) -> Slideshow Frame 3/6 (3s auto-rotate, h-64) |
| 209 | `./assets/fdp13.jpeg` | `extracted-site/assets/fdp13.jpeg` | 200 | 189.5 KB (194,025 B) | #/FDP -> FDP Card 2/3: Emerging Interdisciplinary Technologies in Engineering 2.0 (2025-06-23 to 2025-06-27) -> Slideshow Frame 4/6 (3s auto-rotate, h-64) |
| 210 | `./assets/fdp14.jpeg` | `extracted-site/assets/fdp14.jpeg` | 200 | 246.6 KB (252,529 B) | #/FDP -> FDP Card 2/3: Emerging Interdisciplinary Technologies in Engineering 2.0 (2025-06-23 to 2025-06-27) -> Slideshow Frame 5/6 (3s auto-rotate, h-64) |
| 211 | `./assets/fdp15.jpeg` | `extracted-site/assets/fdp15.jpeg` | 200 | 223.5 KB (228,894 B) | #/FDP -> FDP Card 2/3: Emerging Interdisciplinary Technologies in Engineering 2.0 (2025-06-23 to 2025-06-27) -> Slideshow Frame 6/6 (3s auto-rotate, h-64) |
| 212 | `./assets/fundebike1.jpg` | `extracted-site/assets/fundebike1.jpg` | 200 | 146.6 KB (150,085 B) | #/Funding -> Row 1/4: E-Bike (₹200000, Completed) -> Media 1/3 |
| 213 | `./assets/fundebike2.jpg` | `extracted-site/assets/fundebike2.jpg` | 200 | 79.7 KB (81,630 B) | #/Funding -> Row 1/4: E-Bike (₹200000, Completed) -> Media 2/3 |
| 214 | `./assets/fundebike3.jpg` | `extracted-site/assets/fundebike3.jpg` | 200 | 238.9 KB (244,678 B) | #/Funding -> Row 1/4: E-Bike (₹200000, Completed) -> Media 3/3 |
| 215 | `./assets/funding2.jpg` | `extracted-site/assets/funding2.jpg` | 200 | 247.5 KB (253,488 B) | #/Funding -> Row 3/4: AI-Driven Precision Farming with IoT and GIS (₹650000, Ongoing) -> Media 1/1 |
| 216 | `./assets/funding3.jpeg` | `extracted-site/assets/funding3.jpeg` | 200 | 138.3 KB (141,655 B) | #/Funding -> Row 4/4: Affordable Remote/Voice Control Smart Wheelchair (₹150000, Ongoing) -> Media 1/1 |
| 217 | `./assets/ideathon_cold_storage_01.mp4` | `extracted-site/assets/ideathon_cold_storage_01.mp4` | 200 | 35.41 MB (37,133,881 B) | #/Funding -> Row 2/4: Cold Storage (₹150000, Completed) -> Media 1/1 |
| 218 | `./assets/iit_ropar_ai_smart_farming.jpg` | `extracted-site/assets/iit_ropar_ai_smart_farming.jpg` | 200 | 118.3 KB (121,167 B) | #/national -> Entry 3/9: Chitkara University Secures Prestigious Funding for AI-Smart Farming Project -> Left column photo (even index) |
| 219 | `./assets/iitj1.jpeg` | `extracted-site/assets/iitj1.jpeg` | 200 | 125.4 KB (128,398 B) | #/competitions -> Competition Card 2/19: Chitkara DICE Team participates at IIT Roorkee annual Techfest, Cognizance (sno=18) -> Card Image 1/5 (3s opacity fade slideshow) |
| 220 | `./assets/iitj2.jpeg` | `extracted-site/assets/iitj2.jpeg` | 200 | 268.5 KB (274,976 B) | #/competitions -> Competition Card 2/19: Chitkara DICE Team participates at IIT Roorkee annual Techfest, Cognizance (sno=18) -> Card Image 2/5 (3s opacity fade slideshow) |
| 221 | `./assets/iitj3.jpeg` | `extracted-site/assets/iitj3.jpeg` | 200 | 111.6 KB (114,263 B) | #/competitions -> Competition Card 2/19: Chitkara DICE Team participates at IIT Roorkee annual Techfest, Cognizance (sno=18) -> Card Image 3/5 (3s opacity fade slideshow) |
| 222 | `./assets/iitj4.jpeg` | `extracted-site/assets/iitj4.jpeg` | 200 | 120.0 KB (122,879 B) | #/competitions -> Competition Card 2/19: Chitkara DICE Team participates at IIT Roorkee annual Techfest, Cognizance (sno=18) -> Card Image 4/5 (3s opacity fade slideshow) |
| 223 | `./assets/iitj5.jpeg` | `extracted-site/assets/iitj5.jpeg` | 200 | 90.5 KB (92,627 B) | #/competitions -> Competition Card 2/19: Chitkara DICE Team participates at IIT Roorkee annual Techfest, Cognizance (sno=18) -> Card Image 5/5 (3s opacity fade slideshow) |
| 224 | `./assets/iitjodhpur3.jpeg` | `extracted-site/assets/iitjodhpur3.jpeg` | 200 | 6.74 MB (7,071,612 B) | #/competitions -> Competition Card 3/19: Chitkara (DICE) Shines at IIT Jodhpur (sno=17) -> Card Image 1/1 (single static image) |
| 225 | `./assets/lmniit1.jpg` | `extracted-site/assets/lmniit1.jpg` | 200 | 230.6 KB (236,107 B) | #/competitions -> Competition Card 4/19: DICE team wins First position in Plinth 2025, a SUST-AIN-A-THON held at LMNIIT Jaipur (sno=16) -> Card Image 1/3 (3s opacity fade slideshow) |
| 226 | `./assets/lmniit2.jpg` | `extracted-site/assets/lmniit2.jpg` | 200 | 226.0 KB (231,428 B) | #/competitions -> Competition Card 4/19: DICE team wins First position in Plinth 2025, a SUST-AIN-A-THON held at LMNIIT Jaipur (sno=16) -> Card Image 2/3 (3s opacity fade slideshow) |
| 227 | `./assets/lmniit3.jpg` | `extracted-site/assets/lmniit3.jpg` | 200 | 431.8 KB (442,123 B) | #/competitions -> Competition Card 4/19: DICE team wins First position in Plinth 2025, a SUST-AIN-A-THON held at LMNIIT Jaipur (sno=16) -> Card Image 3/3 (3s opacity fade slideshow) |
| 228 | `./assets/national_events/2025-02-22-machauto-expo.jpg` | `extracted-site/assets/national_events/2025-02-22-machauto-expo.jpg` | 200 | 232.5 KB (238,092 B) | #/national -> Entry 2/9: MachAuto Expo Visit -> Right column photo (odd index) |
| 229 | `./assets/national_events/2025-03-31-iit-mandi.jpg` | `extracted-site/assets/national_events/2025-03-31-iit-mandi.jpg` | 200 | 345.5 KB (353,836 B) | #/competitions -> Competition Card 6/19: DICE Team at IIT Mandi (sno=14) -> Card Image 1/1 (single static image) |
| 230 | `./assets/projects/Curtains.mp4` | `extracted-site/assets/projects/Curtains.mp4` | 200 | 3.68 MB (3,855,586 B) | #/projects -> Project Card 3/9: IoT enabled Curtains (id=4) -> Slide 2/2 (4s auto-rotate + dot control + click-to-open lightbox) |
| 231 | `./assets/projects/E-cycle-2.mp4` | `extracted-site/assets/projects/E-cycle-2.mp4` | 200 | 7.49 MB (7,856,571 B) | #/projects -> Project Card 7/9: E-Cycle (id=8) -> Slide 4/5 (4s auto-rotate + dot control + click-to-open lightbox) |
| 232 | `./assets/projects/E-cycle.mp4` | `extracted-site/assets/projects/E-cycle.mp4` | 200 | 1.27 MB (1,332,613 B) | #/projects -> Project Card 7/9: E-Cycle (id=8) -> Slide 3/5 (4s auto-rotate + dot control + click-to-open lightbox) |
| 233 | `./assets/projects/Electric-Kick-Scooter.mp4` | `extracted-site/assets/projects/Electric-Kick-Scooter.mp4` | 200 | 4.23 MB (4,437,254 B) | #/projects -> Project Card 8/9: Electric Kick Scooter (id=3) -> Slide 4/4 (4s auto-rotate + dot control + click-to-open lightbox) |
| 234 | `./assets/projects/Smart-Barricade-0.jpeg` | `extracted-site/assets/projects/Smart-Barricade-0.jpeg` | 200 | 92.1 KB (94,261 B) | #/projects -> Project Card 5/9: Smart Barricade (id=6) -> Slide 2/2 (4s auto-rotate + dot control + click-to-open lightbox) |
| 235 | `./assets/projects/e-bike-0.jpg` | `extracted-site/assets/projects/e-bike-0.jpg` | 200 | 210.6 KB (215,642 B) | #/projects -> Project Card 1/9: E-Bike (id=7) -> Slide 1/4 (4s auto-rotate + dot control + click-to-open lightbox) |
| 236 | `./assets/projects/e-bike-1.jpg` | `extracted-site/assets/projects/e-bike-1.jpg` | 200 | 192.8 KB (197,448 B) | #/projects -> Project Card 1/9: E-Bike (id=7) -> Slide 2/4 (4s auto-rotate + dot control + click-to-open lightbox) |
| 237 | `./assets/projects/e-bike-2.mp4` | `extracted-site/assets/projects/e-bike-2.mp4` | 200 | 3.34 MB (3,501,897 B) | #/projects -> Project Card 1/9: E-Bike (id=7) -> Slide 4/4 (4s auto-rotate + dot control + click-to-open lightbox) |
| 238 | `./assets/projects/e-bike-riding-0.mp4` | `extracted-site/assets/projects/e-bike-riding-0.mp4` | 200 | 3.11 MB (3,259,627 B) | #/projects -> Project Card 1/9: E-Bike (id=7) -> Slide 3/4 (4s auto-rotate + dot control + click-to-open lightbox) |
| 239 | `./assets/projects/e-cycle-0.jpg` | `extracted-site/assets/projects/e-cycle-0.jpg` | 200 | 18.44 MB (19,336,971 B) | #/projects -> Project Card 7/9: E-Cycle (id=8) -> Slide 1/5 (4s auto-rotate + dot control + click-to-open lightbox) |
| 240 | `./assets/projects/e-cycle-1.jpg` | `extracted-site/assets/projects/e-cycle-1.jpg` | 200 | 21.62 MB (22,670,167 B) | #/projects -> Project Card 7/9: E-Cycle (id=8) -> Slide 2/5 (4s auto-rotate + dot control + click-to-open lightbox) |
| 241 | `./assets/projects/e-cycle-3.mp4` | `extracted-site/assets/projects/e-cycle-3.mp4` | 200 | 22.48 MB (23,576,592 B) | #/projects -> Project Card 7/9: E-Cycle (id=8) -> Slide 5/5 (4s auto-rotate + dot control + click-to-open lightbox) |
| 242 | `./assets/projects/electric-matrix-notice-board.jpg` | `extracted-site/assets/projects/electric-matrix-notice-board.jpg` | 200 | 135.4 KB (138,626 B) | #/projects -> Project Card 4/9: Smart LED Matrix Notice Board (id=2) -> Slide 1/2 (4s auto-rotate + dot control + click-to-open lightbox) |
| 243 | `./assets/projects/electric-scooter-0.jpg` | `extracted-site/assets/projects/electric-scooter-0.jpg` | 200 | 199.4 KB (204,232 B) | #/projects -> Project Card 8/9: Electric Kick Scooter (id=3) -> Slide 1/4 (4s auto-rotate + dot control + click-to-open lightbox) |
| 244 | `./assets/projects/electric-scooter-1.jpg` | `extracted-site/assets/projects/electric-scooter-1.jpg` | 200 | 246.6 KB (252,497 B) | #/projects -> Project Card 8/9: Electric Kick Scooter (id=3) -> Slide 3/4 (4s auto-rotate + dot control + click-to-open lightbox) |
| 245 | `./assets/projects/electric-wheel-chair-riding-0.mp4` | `extracted-site/assets/projects/electric-wheel-chair-riding-0.mp4` | 200 | 1.19 MB (1,247,216 B) | #/projects -> Project Card 9/9: Smart IoT enabled Wheel Chair (id=5) -> Slide 2/4 (4s auto-rotate + dot control + click-to-open lightbox) |
| 246 | `./assets/projects/electric-wheel-chair-riding-1.mp4` | `extracted-site/assets/projects/electric-wheel-chair-riding-1.mp4` | 200 | 4.03 MB (4,226,960 B) | #/projects -> Project Card 9/9: Smart IoT enabled Wheel Chair (id=5) -> Slide 3/4 (4s auto-rotate + dot control + click-to-open lightbox) |
| 247 | `./assets/projects/electric-wheel-chair.jpg` | `extracted-site/assets/projects/electric-wheel-chair.jpg` | 200 | 247.2 KB (253,096 B) | #/projects -> Project Card 9/9: Smart IoT enabled Wheel Chair (id=5) -> Slide 1/4 (4s auto-rotate + dot control + click-to-open lightbox) |
| 248 | `./assets/projects/iot-curtains.jpg` | `extracted-site/assets/projects/iot-curtains.jpg` | 200 | 167.4 KB (171,446 B) | #/projects -> Project Card 3/9: IoT enabled Curtains (id=4) -> Slide 1/2 (4s auto-rotate + dot control + click-to-open lightbox) |
| 249 | `./assets/projects/kickscooter4group.jpg` | `(not downloaded — 404/failed)` | 404 | 0 B | #/projects -> Project Card 8/9: Electric Kick Scooter (id=3) -> Slide 2/4 (4s auto-rotate + dot control + click-to-open lightbox) |
| 250 | `./assets/projects/office-autonation.mp4` | `extracted-site/assets/projects/office-autonation.mp4` | 200 | 17.68 MB (18,543,621 B) | #/projects -> Project Card 6/9: Office Automation using IOT (id=9) -> Slide 1/1 (4s auto-rotate + dot control + click-to-open lightbox) |
| 251 | `./assets/projects/smart-barricade.mp4` | `extracted-site/assets/projects/smart-barricade.mp4` | 200 | 1.01 MB (1,054,585 B) | #/projects -> Project Card 5/9: Smart Barricade (id=6) -> Slide 1/2 (4s auto-rotate + dot control + click-to-open lightbox) |
| 252 | `./assets/projects/smart-led-sign.mp4` | `extracted-site/assets/projects/smart-led-sign.mp4` | 200 | 6.27 MB (6,573,700 B) | #/projects -> Project Card 4/9: Smart LED Matrix Notice Board (id=2) -> Slide 2/2 (4s auto-rotate + dot control + click-to-open lightbox) |
| 253 | `./assets/projects/solar-wheel-chair-riding-0.mp4` | `extracted-site/assets/projects/solar-wheel-chair-riding-0.mp4` | 200 | 1.15 MB (1,208,533 B) | #/projects -> Project Card 2/9: Solar Tricycle (id=6) -> Slide 3/3 (4s auto-rotate + dot control + click-to-open lightbox) |
| 254 | `./assets/projects/wheelchair-tricycle-0.jpg` | `extracted-site/assets/projects/wheelchair-tricycle-0.jpg` | 200 | 191.9 KB (196,499 B) | #/projects -> Project Card 2/9: Solar Tricycle (id=6) -> Slide 1/3 (4s auto-rotate + dot control + click-to-open lightbox) |
| 255 | `./assets/projects/wheelchair-tricycle-1.jpg` | `extracted-site/assets/projects/wheelchair-tricycle-1.jpg` | 200 | 152.6 KB (156,301 B) | #/projects -> Project Card 2/9: Solar Tricycle (id=6) -> Slide 2/3 (4s auto-rotate + dot control + click-to-open lightbox) |
| 256 | `./assets/slider/about2.jpg` | `extracted-site/assets/slider/about2.jpg` | 200 | 170.9 KB (175,052 B) | #/about -> Section 1: Hero Banner (h-[550px]) -> Slider Frame 2/2 |
| 257 | `./assets/staff1.png` | `extracted-site/assets/staff1.png` | 200 | 152.1 KB (155,737 B) | #/about -> Section 3: Our Esteemed Staff (Top Center) -> Founder / Dean Card |
| 258 | `./assets/staff3.png` | `extracted-site/assets/staff3.png` | 200 | 154.7 KB (158,456 B) | #/about -> Section 3: Our Esteemed Staff (4-Card Row) -> Staff Card 3/4 |
| 259 | `./assets/staff4.png` | `extracted-site/assets/staff4.png` | 200 | 182.9 KB (187,280 B) | #/about -> Section 3: Our Esteemed Staff (4-Card Row) -> Staff Card 4/4 |
| 260 | `/DICE-WEBSITE/assets/DiceVid2-BtvY-_BM.mp4` | `extracted-site/assets/DiceVid2-BtvY-_BM.mp4` | 200 | 37.36 MB (39,176,946 B) | #/ -> Section 5: Vertical DICE Pillars Video Showcase -> Center showcase video (flanked by vertical D-I-C-E pillars) |
| 261 | `/DICE-WEBSITE/assets/DiceVid3-DFfEgahO.mp4` | `extracted-site/assets/DiceVid3-DFfEgahO.mp4` | 200 | 3.48 MB (3,650,358 B) | #/event -> Section 3: Some glimpse of our past events -> Right column circular/pill video (rounded-full w-[320px] h-[520px]) |
| 262 | `/DICE-WEBSITE/assets/diceLogo-wKo7ckbU.png` | `extracted-site/assets/diceLogo-wKo7ckbU.png` | 200 | 60.1 KB (61,586 B) | Global Navbar (He) -> Fixed Top Header (all routes except #/register/:eventId) -> Top-left brand logo (width=170) ;; #/about -> Section 2: Who we are...? -> Right column logo ;; #/register/:eventId -> Top Center Logo (hidden registration route, no header/footer) -> Top brand logo |
| 263 | `/DICE-WEBSITE/assets/image2-BZEpu3se.jpeg` | `extracted-site/assets/image2-BZEpu3se.jpeg` | 200 | 101.2 KB (103,674 B) | #/ -> Section 4: What's for You...? -> Right column 3D VR illustration |
| 264 | `/DICE-WEBSITE/assets/image3-BFWtn3xe.png` | `extracted-site/assets/image3-BFWtn3xe.png` | 200 | 987.2 KB (1,010,857 B) | #/ -> Section 2: Intro / Engineering Adventures -> Left illustration |
| 265 | `/assets/hackathons/hackverse2024.mp4` | `(not downloaded — 404/failed)` | 404 | 0 B | #/Hackathons -> Section 3/5: Smart Cataloging Hackathon with Shopclues (2024) -> Carousel Slide 8/8 (autoPlay muted loop playsInline) |
| 266 | `/assets/hackathons/sih1.mp4` | `(not downloaded — 404/failed)` | 404 | 0 B | #/Hackathons -> Section 2/5: Smart India Hackathon (2025) -> Carousel Slide 9/10 (autoPlay muted loop playsInline) |
| 267 | `/assets/hackathons/sih2.mp4` | `(not downloaded — 404/failed)` | 404 | 0 B | #/Hackathons -> Section 2/5: Smart India Hackathon (2025) -> Carousel Slide 10/10 (autoPlay muted loop playsInline) |
| 268 | `https://www.chitkara.edu.in/wp-content/themes/chitkara/images/CU_logo-5.svg` | `extracted-site/external-assets/www.chitkara.edu.in_CU_logo-5.svg` | 200 | 15.2 KB (15,604 B) | #/ -> Section 1: Hero Bottom-Left Overlay -> Chitkara University Logo (width=60) |
| 269 | `"" (empty string)` | `(none)` | EMPTY_SRC | 0 B | #/competitions -> Competition Card 11/19: Energy Conservation Week -> Image 1/1 |