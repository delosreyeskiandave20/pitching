function createProjectCard(project) {
    return `
        <div class="project-card">
            <img src="${project.image}" alt="${project.title}">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <button class="btn" onclick="viewActivity('${project.path}')">View Activity</button>
        </div>
    `;
}

function renderProjects(projectList) {
    const container = document.getElementById("projectContainer");
    container.innerHTML = "";

    projectList.slice(0, 4).forEach(project => {
        container.innerHTML += createProjectCard(project);
    });
}s
 