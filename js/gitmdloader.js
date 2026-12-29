
const GITHUB_USERNAME = "Swajan-me";

const pollTime = 30000; 

const projects = {
    fyp: "https://raw.githubusercontent.com/Swajan-me/FYP/refs/heads/main/README.md"
    // other projects here, same as above..
};

async function loadGitHubProjects() {
    const container = document.getElementById("projectList");
    container.textContent = "Loading projects…";

    try {
        const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`);
        if (!response.ok) throw new Error("HTTP " + response.status);
        const repos = await response.json();
        container.textContent = "";

        repos.forEach((repo, i) => {
            const item = document.createElement("button");
            item.type = "button";
            item.className = "projectItem enter";
            item.style.setProperty("--i", i);
            const title = document.createElement("h3");
            title.textContent = repo.name;
            const text = document.createElement("p");
            text.textContent = repo.description ?? "Click for more information!";
            item.append(title, text);
            item.addEventListener("click", () => openReadme(
                `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${repo.name}/${repo.default_branch}/README.md`));
            container.appendChild(item);
        });
    } catch (error) {
        console.error("Error loading repos:", error);
        container.innerHTML = `<p>Couldn't load projects. <a href="https://github.com/${GITHUB_USERNAME}">See them on GitHub</a>.</p>`;
    }
}

let currentRequest = 0;

async function openReadme(url) {
    const request = ++currentRequest;
    const content = document.getElementById("projectMDContent");
    content.textContent = "Loading…";
    document.getElementById("projectMDPopup").style.display = "flex";
    document.documentElement.style.overflow = "hidden";
    try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("HTTP " + res.status);
        const md = await res.text();
        if (request === currentRequest) content.innerHTML = marked.parse(md);
    } catch (error) {
        if (request === currentRequest) content.textContent = "README not found.";
    }
}

function closeReadme() {
    currentRequest++;
    document.getElementById("projectMDPopup").style.display = "none";
    document.documentElement.style.overflow = "";
}

document.addEventListener("DOMContentLoaded", () => {
    const popup = document.getElementById("projectMDPopup");
    document.body.appendChild(popup); // outside animated wrappers, so it covers the whole screen
    document.querySelector(".closeMD").addEventListener("click", closeReadme);
    popup.addEventListener("click", e => { if (e.target === popup) closeReadme(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeReadme(); });
    loadGitHubProjects();
});
