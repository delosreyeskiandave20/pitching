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
}

function viewActivity(path) {
    document.querySelector('.projects').style.display = 'none';
    document.getElementById('activitySection').style.display = 'block';
    document.getElementById('activityFrame').src = path;
}

function goBack() {
    document.querySelector('.projects').style.display = 'block';
    document.getElementById('activitySection').style.display = 'none';
    document.getElementById('activityFrame').src = '';
}

document.addEventListener("DOMContentLoaded", function() {
    renderProjects(projects);
    document.getElementById('backButton').addEventListener('click', goBack);
});

let lastScrollTop = 0;
window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    let activitySection = document.getElementById('activitySection');
    if (activitySection.style.display !== 'none') {
        if (scrollTop > lastScrollTop) {
            // scrolling down, hide activity
            activitySection.style.display = 'none';
            document.querySelector('.projects').style.display = 'block';
            document.getElementById('activityFrame').src = '';
        }
    }
    lastScrollTop = scrollTop;
});