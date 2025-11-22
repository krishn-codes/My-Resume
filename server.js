const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static CSS files
app.use(express.static(path.join(__dirname, 'public')));

function loadResume() {
    return JSON.parse(fs.readFileSync('resume.json', 'utf8'));
}

// Navbar Helper
function navHTML(page) {
    return `
    <nav>
      <a href="/"${page==='home'?' class="active"':''}>Home</a>
      <a href="/education"${page==='edu'?' class="active"':''}>Education</a>
      <a href="/experience"${page==='exp'?' class="active"':''}>Experience</a>
    </nav>`;
}

// ---------- HOME (ABOUT) ----------
app.get('/', (req, res) => {
    const r = loadResume();
    res.send(`
<!DOCTYPE html>
<html>
<head>
    <title>${r.name} - Resume</title>
    <link rel="stylesheet" href="/style.css">
    <link href="https://fonts.googleapis.com/css?family=Montserrat:700,500,400|Roboto:400,700&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
</head>
<body>
<div class="resume-container">
    <div class="header">
        <h1>${r.name}</h1>
        <p>${r.title}</p>
        <div class="badges">
            ${r.skills.map(skill => `<span class="badge">${skill}</span>`).join(' ')}
        </div>
        <div class="contact-row">
            <span><i class="material-icons">mail_outline</i>${r.contact.email}</span>
            <span><i class="material-icons">phone</i>${r.contact.phone}</span>
        </div>
    </div>
    ${navHTML('home')}
    <div class="section">
        <h2>About</h2>
        <p>${r.about}</p>
    </div>
</div>
</body>
</html>
    `);
});

// ---------- EDUCATION ----------
app.get('/education', (req, res) => {
    const r = loadResume();
    res.send(`
<!DOCTYPE html>
<html>
<head>
    <title>${r.name} - Education</title>
    <link rel="stylesheet" href="/style.css">
    <link href="https://fonts.googleapis.com/css?family=Montserrat:700,500,400|Roboto:400,700&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
</head>
<body>
<div class="resume-container">
    <div class="header">
        <h1>${r.name}</h1>
        <p>${r.title}</p>
        <div class="badges">
            ${r.skills.map(skill => `<span class="badge">${skill}</span>`).join(' ')}
        </div>
        <div class="contact-row">
            <span><i class="material-icons">mail_outline</i>${r.contact.email}</span>
            <span><i class="material-icons">phone</i>${r.contact.phone}</span>
        </div>
    </div>
    ${navHTML('edu')}
    <div class="section">
        <h2>Education</h2>
        <ul>
        ${r.education.map(ed => `<li><strong>${ed.degree}</strong> (${ed.year})<br>${ed.institute}</li>`).join('')}
        </ul>
    </div>
</div>
</body>
</html>
    `);
});

// ---------- EXPERIENCE ----------
app.get('/experience', (req, res) => {
    const r = loadResume();
    res.send(`
<!DOCTYPE html>
<html>
<head>
    <title>${r.name} - Experience</title>
    <link rel="stylesheet" href="/style.css">
    <link href="https://fonts.googleapis.com/css?family=Montserrat:700,500,400|Roboto:400,700&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
</head>
<body>
<div class="resume-container">
    <div class="header">
        <h1>${r.name}</h1>
        <p>${r.title}</p>
        <div class="badges">
            ${r.skills.map(skill => `<span class="badge">${skill}</span>`).join(' ')}
        </div>
        <div class="contact-row">
            <span><i class="material-icons">mail_outline</i>${r.contact.email}</span>
            <span><i class="material-icons">phone</i>${r.contact.phone}</span>
        </div>
    </div>
    ${navHTML('exp')}
    <div class="section">
        <h2>Experience</h2>
        <ul>
        ${r.experience.map(ex => `<li><strong>${ex.role}</strong> at ${ex.company} [${ex.duration}]<br>${ex.description}</li>`).join('')}
        </ul>
    </div>
</div>
</body>
</html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
