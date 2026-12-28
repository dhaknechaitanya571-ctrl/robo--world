
// =====================================================
// ROBO WORLD - INDIVIDUAL PROJECT PAGE
// =====================================================

const pageTranslations = {
  en: {
    home: "Home",
    parts: "Required Components",
    wiring: "Wiring",
    working: "Working Mechanism",
    code: "Arduino Code",
    level: "Difficulty",
    copy: "Copy Arduino Code",
    missing: "Project not found!"
  },
  mr: {
    home: "मुख्यपृष्ठ",
    parts: "लागणारे साहित्य",
    wiring: "वायरिंग",
    working: "काम करण्याची पद्धत",
    code: "Arduino कोड",
    level: "कठीणपणा",
    copy: "Arduino कोड कॉपी करा",
    missing: "प्रोजेक्ट सापडला नाही!"
  },
  hi: {
    home: "होम",
    parts: "जरूरी सामान",
    wiring: "वायरिंग",
    working: "काम करने का तरीका",
    code: "Arduino कोड",
    level: "कठिनाई",
    copy: "Arduino कोड कॉपी करें",
    missing: "प्रोजेक्ट नहीं मिला!"
  }
};

let pageLanguage = "en";

function escapeProjectHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderProjectPage() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));

  const project = projects.find(
    item => Number(item.id) === id
  );

  const container = document.getElementById("projectPage");

  if (!container) return;

  if (!project) {
    container.textContent = pageTranslations[pageLanguage].missing;
    return;
  }

  const t = pageTranslations[pageLanguage];

  const components = Array.isArray(project.components)
    ? project.components
    : [project.components || "Not provided"];

  const wiring = Array.isArray(project.wiring)
    ? project.wiring
    : [project.wiring || "Not provided"];

  document.title = project.name + " | ROBO WORLD";

  container.innerHTML = `
    <a href="index.html">${t.home}</a>

    <h1>${project.id}. ${escapeProjectHTML(project.name)}</h1>

    <p><b>${t.level}:</b>
      ${escapeProjectHTML(project.level || "Beginner")}
    </p>

    <h2>${t.parts}</h2>
    <ul>
      ${components.map(item =>
        `<li>${escapeProjectHTML(item)}</li>`
      ).join("")}
    </ul>

    <h2>${t.wiring}</h2>
    <ol>
      ${wiring.map(item =>
        `<li>${escapeProjectHTML(item)}</li>`
      ).join("")}
    </ol>

    <h2>${t.working}</h2>
    <p>${escapeProjectHTML(project.working)}</p>

    <h2>${t.code}</h2>
    <pre><code>${escapeProjectHTML(project.code)}</code></pre>

    <button id="copyProjectCode">${t.copy}</button>
  `;

  document.getElementById("copyProjectCode")
    .addEventListener("click", async function() {
      try {
        await navigator.clipboard.writeText(project.code);
        alert("Code copied!");
      } catch (error) {
        alert("Please select and copy the code.");
      }
    });
}

function setupProjectLanguage() {
  const header = document.querySelector(".topbar");
  if (!header) return;

  const select = document.createElement("select");
  select.id = "projectLanguage";

  select.innerHTML = `
    <option value="en">English</option>
    <option value="mr">मराठी</option>
    <option value="hi">हिन्दी</option>
  `;

  select.value = pageLanguage;

  select.addEventListener("change", function() {
    pageLanguage = this.value;
    renderProjectPage();
  });

  header.appendChild(select);
}

setupProjectLanguage();
renderProjectPage();
