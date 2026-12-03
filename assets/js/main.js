const projectStatus = document.querySelector("#project-status");
const projectList = document.querySelector("#project-list");
const projectsUrl = "assets/data/projects.json";

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isHttpUrl(value) {
  if (!isNonEmptyString(value)) {
    return false;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function validateProjects(data) {
  if (!Array.isArray(data)) {
    throw new TypeError("Data proyek harus berupa array JSON.");
  }

  data.forEach((project, index) => {
    const itemNumber = index + 1;

    if (!project || typeof project !== "object" || Array.isArray(project)) {
      throw new TypeError(`Data proyek nomor ${itemNumber} bukan objek yang valid.`);
    }

    if (!isNonEmptyString(project.title)) {
      throw new TypeError(`Judul proyek nomor ${itemNumber} harus berupa teks.`);
    }

    if (!isNonEmptyString(project.description)) {
      throw new TypeError(`Deskripsi proyek nomor ${itemNumber} harus berupa teks.`);
    }

    if (!isNonEmptyString(project.role)) {
      throw new TypeError(`Peran pada proyek nomor ${itemNumber} harus berupa teks.`);
    }

    if (!Array.isArray(project.technologies) || !project.technologies.every(isNonEmptyString)) {
      throw new TypeError(`Teknologi proyek nomor ${itemNumber} harus berupa daftar teks.`);
    }

    const hasGitHub = project.github !== undefined;
    const hasDemo = project.demo !== undefined;

    if (
      (hasGitHub && project.github !== null && !isHttpUrl(project.github)) ||
      (hasDemo && project.demo !== null && !isHttpUrl(project.demo))
    ) {
      throw new TypeError(`URL proyek nomor ${itemNumber} harus menggunakan HTTP(S) yang valid.`);
    }
  });

  return data;
}

function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = "project-card";

  const title = document.createElement("h3");
  title.textContent = project.title;
  article.append(title);

  const role = document.createElement("p");
  role.className = "project-role";
  role.textContent = project.role;
  article.append(role);

  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = project.description;
  article.append(description);

  const technologyList = document.createElement("div");
  technologyList.className = "technology-list";

  if (project.technologies.length === 0) {
    technologyList.textContent = "Detail teknologi spesifik belum dicantumkan.";
    technologyList.classList.add("technology-unavailable");
  } else {
    technologyList.setAttribute("aria-label", "Teknologi yang digunakan");
    project.technologies.forEach((technology) => {
      const tag = document.createElement("span");
      tag.className = "technology-tag";
      tag.textContent = technology;
      technologyList.append(tag);
    });
  }
  article.append(technologyList);

  const links = document.createElement("div");
  links.className = "project-links";
  let hasProjectLink = false;

  [["github", "GitHub"], ["demo", "Lihat demo"]].forEach(([key, label]) => {
    if (project[key] === undefined || project[key] === null) {
      return;
    }

    hasProjectLink = true;
    const link = document.createElement("a");
    link.href = project[key];
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    links.append(link);
  });
  if (!hasProjectLink) {
    const unavailable = document.createElement("span");
    unavailable.className = "project-link-unavailable";
    unavailable.textContent = "Tautan proyek belum tersedia";
    links.append(unavailable);
  }
  article.append(links);

  return article;
}

async function loadProjects() {
  projectStatus.setAttribute("aria-busy", "true");
  projectStatus.dataset.state = "loading";
  projectStatus.textContent = "Memuat daftar proyek…";
  projectList.replaceChildren();

  try {
    const response = await fetch(projectsUrl);

    if (!response.ok) {
      throw new Error(`Permintaan data proyek gagal dengan status HTTP ${response.status}.`);
    }

    const projects = validateProjects(await response.json());

    if (projects.length === 0) {
      projectStatus.dataset.state = "empty";
      projectStatus.textContent =
        "Belum ada proyek yang ditambahkan. Lengkapi assets/data/projects.json sebelum situs dirilis.";
      return;
    }

    const fragment = document.createDocumentFragment();
    projects.forEach((project) => fragment.append(createProjectCard(project)));
    projectList.append(fragment);
    projectStatus.dataset.state = "success";
    projectStatus.textContent = `${projects.length} proyek berhasil dimuat.`;
  } catch (error) {
    console.error("Daftar proyek tidak dapat ditampilkan.", error);
    projectStatus.dataset.state = "error";
    projectStatus.textContent =
      "Daftar proyek belum dapat dimuat. Periksa koneksi dan format assets/data/projects.json.";
  } finally {
    projectStatus.setAttribute("aria-busy", "false");
  }
}

loadProjects();
