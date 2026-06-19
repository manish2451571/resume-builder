let experiences   = [];
let educations    = [];
let projects      = [];
let certificates  = [];

// ── Add / Remove ──────────────────────────────────────────────
function addExp() {
  experiences.push({ id: Date.now(), company: '', role: '', period: '', desc: '' });
  renderExpForms();
}
function removeExp(id) {
  experiences = experiences.filter(e => e.id !== id);
  renderExpForms(); update();
}

function addEdu() {
  educations.push({ id: Date.now(), school: '', degree: '', period: '', grade: '' });
  renderEduForms();
}
function removeEdu(id) {
  educations = educations.filter(e => e.id !== id);
  renderEduForms(); update();
}

function addProj() {
  projects.push({ id: Date.now(), name: '', tech: '', link: '', desc: '' });
  renderProjForms();
}
function removeProj(id) {
  projects = projects.filter(p => p.id !== id);
  renderProjForms(); update();
}

function addCert() {
  certificates.push({ id: Date.now(), name: '', issuer: '', date: '' });
  renderCertForms();
}
function removeCert(id) {
  certificates = certificates.filter(c => c.id !== id);
  renderCertForms(); update();
}

// ── Render Forms ──────────────────────────────────────────────
function renderExpForms() {
  document.getElementById('exp-list').innerHTML = experiences.map(e => `
    <div class="exp-item">
      <button class="remove-btn" onclick="removeExp(${e.id})"><i class="fas fa-times"></i></button>
      <div class="form-row">
        <div class="form-group"><label>Company</label>
          <input value="${e.company}" oninput="experiences.find(x=>x.id==${e.id}).company=this.value;update()" placeholder="Company name"/></div>
        <div class="form-group"><label>Role</label>
          <input value="${e.role}" oninput="experiences.find(x=>x.id==${e.id}).role=this.value;update()" placeholder="Job title"/></div>
      </div>
      <div class="form-group"><label>Period</label>
        <input value="${e.period}" oninput="experiences.find(x=>x.id==${e.id}).period=this.value;update()" placeholder="Jan 2022 – Present"/></div>
      <div class="form-group"><label>Description</label>
        <textarea oninput="experiences.find(x=>x.id==${e.id}).desc=this.value;update()" placeholder="Key responsibilities...">${e.desc}</textarea></div>
    </div>
  `).join('');
}

function renderEduForms() {
  document.getElementById('edu-list').innerHTML = educations.map(e => `
    <div class="edu-item">
      <button class="remove-btn" onclick="removeEdu(${e.id})"><i class="fas fa-times"></i></button>
      <div class="form-row">
        <div class="form-group"><label>School / University</label>
          <input value="${e.school}" oninput="educations.find(x=>x.id==${e.id}).school=this.value;update()" placeholder="University name"/></div>
        <div class="form-group"><label>Degree</label>
          <input value="${e.degree}" oninput="educations.find(x=>x.id==${e.id}).degree=this.value;update()" placeholder="B.Sc. Computer Science"/></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Period</label>
          <input value="${e.period}" oninput="educations.find(x=>x.id==${e.id}).period=this.value;update()" placeholder="2018 – 2022"/></div>
        <div class="form-group"><label>Grade / GPA</label>
          <input value="${e.grade}" oninput="educations.find(x=>x.id==${e.id}).grade=this.value;update()" placeholder="3.8 GPA"/></div>
      </div>
    </div>
  `).join('');
}

function renderProjForms() {
  document.getElementById('proj-list').innerHTML = projects.map(p => `
    <div class="exp-item">
      <button class="remove-btn" onclick="removeProj(${p.id})"><i class="fas fa-times"></i></button>
      <div class="form-row">
        <div class="form-group"><label>Project Name</label>
          <input value="${p.name}" oninput="projects.find(x=>x.id==${p.id}).name=this.value;update()" placeholder="e.g. Job Portal"/></div>
        <div class="form-group"><label>Tech Stack</label>
          <input value="${p.tech}" oninput="projects.find(x=>x.id==${p.id}).tech=this.value;update()" placeholder="Python, Flask, React"/></div>
      </div>
      <div class="form-group"><label>GitHub / Live Link (optional)</label>
        <input value="${p.link}" oninput="projects.find(x=>x.id==${p.id}).link=this.value;update()" placeholder="github.com/user/project"/></div>
      <div class="form-group"><label>Description</label>
        <textarea oninput="projects.find(x=>x.id==${p.id}).desc=this.value;update()" placeholder="What the project does...">${p.desc}</textarea></div>
    </div>
  `).join('');
}

function renderCertForms() {
  document.getElementById('cert-list').innerHTML = certificates.map(c => `
    <div class="edu-item">
      <button class="remove-btn" onclick="removeCert(${c.id})"><i class="fas fa-times"></i></button>
      <div class="form-row">
        <div class="form-group"><label>Certificate Name</label>
          <input value="${c.name}" oninput="certificates.find(x=>x.id==${c.id}).name=this.value;update()" placeholder="e.g. AWS Certified Developer"/></div>
        <div class="form-group"><label>Issued By</label>
          <input value="${c.issuer}" oninput="certificates.find(x=>x.id==${c.id}).issuer=this.value;update()" placeholder="e.g. Amazon, Coursera"/></div>
      </div>
      <div class="form-group"><label>Date</label>
        <input value="${c.date}" oninput="certificates.find(x=>x.id==${c.id}).date=this.value;update()" placeholder="e.g. June 2024"/></div>
    </div>
  `).join('');
}

// ── Live preview update ───────────────────────────────────────
function update() {
  const name     = document.getElementById('p-name').value     || 'Your Name';
  const title    = document.getElementById('p-title').value    || 'Job Title';
  const email    = document.getElementById('p-email').value;
  const phone    = document.getElementById('p-phone').value;
  const location = document.getElementById('p-location').value;
  const link     = document.getElementById('p-link').value;
  const summary  = document.getElementById('p-summary').value;
  const skills   = document.getElementById('skills-input').value;

  document.getElementById('r-name').textContent  = name;
  document.getElementById('r-title').textContent = title;

  // Contact
  const contacts = [
    email    ? `<span>✉ ${email}</span>`    : '',
    phone    ? `<span>📞 ${phone}</span>`   : '',
    location ? `<span>📍 ${location}</span>`: '',
    link     ? `<span>🔗 ${link}</span>`    : ''
  ].filter(Boolean).join('');
  document.getElementById('r-contact').innerHTML = contacts;

  // Summary
  document.getElementById('r-summary-sec').innerHTML = summary ? `
    <div class="r-section">
      <div class="r-section-title">Professional Summary</div>
      <p class="r-summary">${summary}</p>
    </div>` : '';

  // Experience
  document.getElementById('r-exp-sec').innerHTML = experiences.length ? `
    <div class="r-section">
      <div class="r-section-title">Experience</div>
      ${experiences.map(e => `
        <div class="r-exp-item">
          <div class="r-item-header">
            <div class="r-item-title">${e.role || 'Role'}</div>
            <div class="r-item-date">${e.period}</div>
          </div>
          <div class="r-item-sub">${e.company}</div>
          <div class="r-item-desc">${e.desc}</div>
        </div>`).join('')}
    </div>` : '';

  // Education
  document.getElementById('r-edu-sec').innerHTML = educations.length ? `
    <div class="r-section">
      <div class="r-section-title">Education</div>
      ${educations.map(e => `
        <div class="r-edu-item">
          <div class="r-item-header">
            <div class="r-item-title">${e.degree || 'Degree'}</div>
            <div class="r-item-date">${e.period}</div>
          </div>
          <div class="r-item-sub">${e.school}${e.grade ? ' · ' + e.grade : ''}</div>
        </div>`).join('')}
    </div>` : '';

  // Skills
  const skillList = skills.split(',').map(s => s.trim()).filter(Boolean);
  document.getElementById('r-skills-sec').innerHTML = skillList.length ? `
    <div class="r-section">
      <div class="r-section-title">Skills</div>
      <div class="skills-wrap">
        ${skillList.map(s => `<span class="skill-tag">${s}</span>`).join('')}
      </div>
    </div>` : '';

  // Projects
  document.getElementById('r-proj-sec').innerHTML = projects.length ? `
    <div class="r-section">
      <div class="r-section-title">Projects</div>
      ${projects.map(p => `
        <div class="r-exp-item">
          <div class="r-item-header">
            <div class="r-item-title">${p.name || 'Project Name'}</div>
            ${p.link ? `<a class="r-proj-link" href="https://${p.link.replace(/^https?:\/\//,'')}" target="_blank">🔗 ${p.link}</a>` : ''}
          </div>
          ${p.tech ? `<div class="r-item-sub">${p.tech}</div>` : ''}
          ${p.desc ? `<div class="r-item-desc">${p.desc}</div>` : ''}
        </div>`).join('')}
    </div>` : '';

  // Certificates
  document.getElementById('r-cert-sec').innerHTML = certificates.length ? `
    <div class="r-section">
      <div class="r-section-title">Certificates</div>
      ${certificates.map(c => `
        <div class="r-cert-item">
          <div class="r-item-header">
            <div class="r-item-title">🏅 ${c.name || 'Certificate'}</div>
            ${c.date ? `<div class="r-item-date">${c.date}</div>` : ''}
          </div>
          ${c.issuer ? `<div class="r-item-sub">${c.issuer}</div>` : ''}
        </div>`).join('')}
    </div>` : '';
}

// ── Init ──────────────────────────────────────────────────────
addExp(); addEdu(); update();
