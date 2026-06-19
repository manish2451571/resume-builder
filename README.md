# 📄 Online Resume Builder

A live resume builder where you fill in your details and see the resume update in real time — built with pure HTML, CSS and JavaScript. No backend needed.

---

## 📁 Project Structure

```
ResumeBuilder/
├── Frontend/
│   ├── index.html      # Split-screen builder UI
│   ├── script.js       # Live preview logic
│   └── style.css       # Styling for builder + resume
└── README.md
```

---

## ⚙️ Tech Stack

| Layer    | Technology            |
|----------|-----------------------|
| Frontend | HTML, CSS, JavaScript |
| Backend  | None (pure frontend)  |
| Icons    | Font Awesome          |

---

## 🚀 How to Run

No server needed. Just open the file:

Right-click `Frontend/index.html` → **Open with Live Server**

Or double-click `index.html` to open directly in browser.

---

## 📊 Features

- ✅ Live preview — resume updates as you type
- ✅ Personal info (name, title, email, phone, location, LinkedIn)
- ✅ Professional summary
- ✅ Work experience (add multiple, remove any)
- ✅ Education (add multiple, remove any)
- ✅ Skills (comma separated → auto badge display)
- ✅ Print to PDF — click Print / Save PDF button
- ✅ Clean professional resume layout
- ✅ Responsive split-screen editor

---

## 🖨️ How to Save as PDF

1. Fill in your details
2. Click the **Print / Save PDF** button (top right)
3. In the print dialog → change destination to **Save as PDF**
4. Click Save

---

## ✏️ How to Customize

| What to change | Where |
|----------------|-------|
| Your name / title | Personal Info section |
| Work history | Experience section → Add Experience |
| Education | Education section → Add Education |
| Skills | Skills section → comma separated |
| Resume colors | Edit `style.css` → `.r-header` background and `.r-section-title` color |

---

## ⚠️ Common Issues

| Problem | Solution |
|---------|----------|
| Preview not updating | Make sure JavaScript is enabled in browser |
| PDF looks different | Use Chrome for best print-to-PDF results |
| Skills not showing | Separate skills with commas e.g. `Python, Java, React` |
