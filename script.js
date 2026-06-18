// Load projects from JSON
async function loadProjects() {
    try {
        const response = await fetch('data.json');
        const data = await response.json();
        
        const container = document.getElementById('project-list');
        container.innerHTML = '';
        
        data.projects.forEach(project => {
            const card = document.createElement('div');
            card.className = 'project-card';
            card.innerHTML = `
                <img src="${project.image}" alt="${project.title}">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <p><strong>Status:</strong> ${project.status}</p>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading projects:', error);
        document.getElementById('project-list').innerHTML = '<p>Failed to load projects.</p>';
    }
}

// Simple form handling
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you! Your message has been received. (Demo only)');
    this.reset();
});

function showProjects() {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
}

// Initialize
document.addEventListener('DOMContentLoaded', loadProjects);