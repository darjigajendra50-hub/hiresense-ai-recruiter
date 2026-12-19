// Tab Switching
function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  event.target.classList.add('active');
}

// Sample Resumes for instant Demo
function loadSampleResumes() {
  const sample = `Name: Aarav Sharma
Experience: 2 years
Skills: Python, JavaScript, HTML, CSS, SQL, Git, Flask
Summary: Built 3 full-stack web dashboards and automated reporting scripts using Python and SQL.
---
Name: Priya Verma
Experience: 1.5 years
Skills: HTML, CSS, JavaScript, React, Git
Summary: Strong frontend developer with experience building responsive UIs; learning backend and Python.
---
Name: Rohan Meena
Experience: 0 years
Skills: C, Python, SQL, HTML
Summary: B.Tech CS fresher with strong problem-solving skills on LeetCode and a college project in Python.
---
Name: Sneha Kulkarni
Experience: 3 years
Skills: Python, JavaScript, HTML, CSS, SQL, Git, Docker, REST API
Summary: Experienced software engineer who led a small team to deploy customer-facing web apps and APIs.
---
Name: Vikram Joshi
Experience: 1 year
Skills: Excel, PowerPoint, Digital Marketing, Communication
Summary: Marketing executive looking to switch into tech roles with basic computer knowledge.`;

  document.getElementById('resumesInput').value = sample;
}

// Multiple .txt file upload
function handleFileUpload(event) {
  const files = Array.from(event.target.files);
  if (!files.length) return;

  const promises = files.map(file => {
    return new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = e => resolve(`Name: ${file.name.replace('.txt', '')}\n${e.target.result}`);
      reader.readAsText(file);
    });
  });

  Promise.all(promises).then(contents => {
    document.getElementById('resumesInput').value = contents.join('\n---\n');
  });
}

// Extract years of experience from resume text
function extractExperience(text) {
  const match = text.match(/(\d+(?:\.\d+)?)\s*(?:years?|yrs?)/i);
  return match ? parseFloat(match[1]) : 0;
}

// Extract candidate name
function extractName(text, index) {
  const match = text.match(/name\s*:\s*(.+)/i);
  return match ? match[1].trim() : `Candidate #${index + 1}`;
}

// Core Feature: Analyze & Rank Resumes with Clear Reasoning
function analyzeResumes() {
  const jobTitle = document.getElementById('jobTitle').value.trim() || 'Target Role';
  const rawSkills = document.getElementById('jobSkills').value;
  const minExp = parseFloat(document.getElementById('minExp').value) || 0;
  const rawResumes = document.getElementById('resumesInput').value.trim();

  const requiredSkills = rawSkills
    .split(',')
    .map(s => s.trim().toLowerCase())
    .filter(Boolean);

  if (!rawResumes) {
    alert('Please paste resumes or click "Load Sample Batch (5)" first.');
    return;
  }

  if (!requiredSkills.length) {
    alert('Please enter at least one required skill.');
    return;
  }

  const blocks = rawResumes.split(/\n?---+\n?/).map(b => b.trim()).filter(Boolean);

  const scored = blocks.map((resume, idx) => {
    const lower = resume.toLowerCase();
    const name = extractName(resume, idx);
    const exp = extractExperience(resume);

    const matched = requiredSkills.filter(skill => lower.includes(skill));
    const missing = requiredSkills.filter(skill => !lower.includes(skill));

    // Weighted Score: 75% skills match + 25% experience match
    const skillScore = (matched.length / requiredSkills.length) * 75;
    const expScore = minExp === 0 ? 25 : Math.min(exp / minExp, 1) * 25;
    const totalScore = Math.round(skillScore + expScore);

    let verdict = 'Hold / Review';
    if (totalScore >= 80) verdict = 'Strong Shortlist';
    else if (totalScore >= 55) verdict = 'Consider for Interview';
    else verdict = 'Not a Strong Fit';

    const reasoningParts = [];
    reasoningParts.push(
      `Matches ${matched.length} of ${requiredSkills.length} required skills for ${jobTitle}.`
    );
    if (exp >= minExp) {
      reasoningParts.push(`Meets the experience requirement (${exp} yrs vs ${minExp} yrs minimum).`);
    } else {
      reasoningParts.push(`Slightly below target experience (${exp} yrs vs ${minExp} yrs minimum).`);
    }
    if (missing.length > 0) {
      reasoningParts.push(`Missing key skills to verify in interview: ${missing.join(', ')}.`);
    } else {
      reasoningParts.push('Covers every listed core skill—ready for direct technical screening.');
    }

    return {
      name,
      exp,
      matched,
      missing,
      totalScore,
      verdict,
      reasoning: reasoningParts.join(' ')
    };
  });

  // Sort highest score first
  scored.sort((a, b) => b.totalScore - a.totalScore);

  // Render Results
  const listEl = document.getElementById('resultsList');
  document.getElementById('candidateCount').textContent = `${scored.length} screened`;

  listEl.innerHTML = scored.map((c, rank) => {
    const scoreClass = c.totalScore >= 80 ? 'score-high' : c.totalScore >= 55 ? 'score-mid' : 'score-low';
    const topClass = rank === 0 && c.totalScore >= 70 ? 'top-pick' : '';

    return `
      <div class="candidate-card ${topClass}">
        <div class="candidate-top">
          <div>
            <span class="candidate-name">#${rank + 1} ${c.name}</span>
            <span style="font-size:12px; color:#6b7280; margin-left:6px;">(${c.exp} yrs exp)</span>
          </div>
          <span class="score-badge ${scoreClass}">${c.totalScore}% • ${c.verdict}</span>
        </div>

        <div class="tag-row">
          ${c.matched.map(s => `<span class="tag tag-match">✓ ${s}</span>`).join('')}
          ${c.missing.map(s => `<span class="tag tag-miss">✕ ${s}</span>`).join('')}
        </div>

        <div class="reasoning-box">
          <strong>AI Reasoning:</strong> ${c.reasoning}
        </div>
      </div>
    `;
  }).join('');
}

// Additional Feature: JD -> Ready-to-Publish Job Post & Platform Recommendations
function generateJobPost() {
  const role = document.getElementById('jdRole').value.trim() || 'Software Developer';
  const location = document.getElementById('jdLocation').value.trim() || 'Remote / India';
  const rawJD = document.getElementById('jdRaw').value.trim();

  if (!rawJD) {
    alert('Please paste a rough Job Description first.');
    return;
  }

  const isInternOrJunior = /intern|fresher|junior|0-2|0-1|college/i.test(role + ' ' + rawJD);
  const isTech = /python|java|javascript|html|css|sql|react|developer|engineer|data|ai/i.test(role + ' ' + rawJD);

  const postText = `🚀 We're Hiring: ${role}
📍 Location: ${location}

About the Role:
${rawJD}

What We're Looking For:
• Strong foundational problem-solving mindset and willingness to learn.
• Hands-on project experience aligned with the skills mentioned above.
• Clear communication and ability to collaborate with a fast-moving team.

Why Join Us:
• Real-world product impact from day one.
• Mentorship, growth opportunities, and a supportive engineering culture.

📩 Apply now with your updated resume and GitHub / project links!
#Hiring #Jobs #${role.replace(/[^a-zA-Z0-9]/g, '')} #CareerOpportunity`;

  const platforms = [];
  if (isInternOrJunior) {
    platforms.push({
      name: 'Unstop & Internshala',
      reason: 'Best reach for freshers, B.Tech students, and junior/intern roles in India.'
    });
  }
  platforms.push({
    name: 'LinkedIn Jobs',
    reason: 'Ideal for showcasing company culture and reaching active & passive professionals.'
  });
  if (isTech) {
    platforms.push({
      name: 'Wellfound (formerly AngelList) / GitHub Jobs',
      reason: 'High-quality tech builders and startup-ready developers.'
    });
  }
  platforms.push({
    name: 'Naukri.com',
    reason: 'Large applicant volume across Indian cities for quick hiring pipelines.'
  });

  const out = document.getElementById('jobPostOutput');
  out.className = '';
  out.innerHTML = `
    <div class="job-post-box">${postText}</div>
    <h3 style="font-size:15px; margin-bottom:10px; color:#111827;">Recommended Platforms to Post On</h3>
    ${platforms.map(p => `
      <div class="platform-card">
        <strong>${p.name}</strong> — ${p.reason}
      </div>
    `).join('')}
  `;
}