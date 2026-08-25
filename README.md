# Premium Personal Portfolio Website

A high-performance, lightweight, and modern personal portfolio website built using standard semantic **HTML5**, custom responsive **CSS3**, and interactive **JavaScript (ES6)**.

---

## 🚀 Getting Started

Since this is a vanilla HTML, CSS, and JS website, **no installation or build compilation is required**. You can double-click `index.html` to open the site directly in any browser.

However, to run it locally with working routes and assets served correctly, we recommend using a simple local development server.

### Run Locally (Choose One)

#### Option A: Python (Built-in)
If you have Python installed, run this command in your terminal:
```bash
python -m http.server 8000
```
Then visit: `http://localhost:8000`

#### Option B: Node.js (serve)
If you have Node.js installed, run:
```bash
npx serve .
```
Then visit: `http://localhost:3000` (or the port output in your terminal)

---

## 🎨 Visual Themes & Aesthetics

- **Dark / Light Mode**: Automatically detects system preferences and defaults to light or dark mode accordingly. You can toggle manually via the Sun/Moon button in the header. Choice is persisted in `localStorage`.
- **Typing Animation**: An animated typewriter cycles through roles in the Hero section.
- **Dynamic Counters**: Animates numerical metrics (projects solved, LeetCode, etc.) when scrolled into view.
- **Skill Progress Fillers**: Dynamically fills progress bars and animates percentages when visible.
- **Project Filter**: Clients can filter project cards dynamically (All, Java, AI/ML, Web).
- **Print Friendly**: The entire page is optimized for printing. Triggering `Print` (`Cmd + P` or the print button) formats the Resume section into a clean physical resume document and hides all interactive website layouts.

---

## 📧 EmailJS Setup (Contact Form)

The contact form is pre-configured to send messages using EmailJS. To configure your personal keys:

1. Create a free account at [EmailJS](https://www.emailjs.com/).
2. Add a new **Email Service** (e.g. Gmail) and copy your **Service ID**.
3. Create an **Email Template** with these variable placeholders:
   - `{{from_name}}`
   - `{{reply_to}}`
   - `{{phone_number}}`
   - `{{subject}}`
   - `{{message}}`
4. Copy your **Template ID** and **Public Key** (from Account settings).
5. Open [index.html](file:///Users/chellunagendra/Documents/1/index.html) and search for:
   ```javascript
   emailjs.init({
     publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
   });
   ```
   Replace `"YOUR_EMAILJS_PUBLIC_KEY"` with your real EmailJS Public Key.
6. Open [script.js](file:///Users/chellunagendra/Documents/1/script.js) and search for:
   ```javascript
   const serviceId = "YOUR_EMAILJS_SERVICE_ID";
   const templateId = "YOUR_EMAILJS_TEMPLATE_ID";
   ```
   Replace these placeholder strings with your actual EmailJS Service and Template IDs.

*Note: If public keys are left as placeholders, the website will automatically run in simulation mode and trigger successful submission notification alerts to demonstrate the visual form behaviors.*

---

## 📁 Repository Structure

```
/
├── assets/
│   ├── profile.png             # Professional studio avatar cutout
│   ├── project1.png            # Java CRM mockup screenshot
│   ├── project2.png            # Streamlit dashboard mockup screenshot
│   ├── project3.png            # Portfolio web mockup screenshot
│   ├── project4.png            # ML REST API mockup chart
│   ├── certificate.png         # Credentials template preview image
│   └── resume.pdf              # Downloadable resume document mockup
├── index.html                  # Main semantic structure, markup, and modals
├── style.css                   # Custom stylesheets, themes, and keyframe animations
├── script.js                   # JavaScript theme managers, observers, and validation
└── README.md                   # This instruction manual
```

---

## 📦 Deploying to Production

You can deploy this static project instantly for free to Vercel, Netlify, or GitHub Pages.

### Vercel / Netlify
1. Initialize a Git repository and commit the files.
2. Push your code to GitHub/GitLab.
3. Import the repository into Netlify or Vercel.
4. Set the **Build Command** to empty (or leave blank) and **Publish Directory** to `.` (root).
5. Click deploy!
 