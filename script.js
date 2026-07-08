const themeBtn = document.querySelector('#theme-toggle');
const msgInput = document.querySelector('#message');
const counter = document.querySelector('#char-counter');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

let isDark = false;

const projects = Array.from(projectCards).map(card => ({
    title: card.querySelector('.card-title').textContent,
    category: card.dataset.category
}));

console.table(projects);

function toggleTheme() {
    isDark = !isDark;
    document.body.classList.toggle('dark-mode', isDark);
    themeBtn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
}

function updateCounter() {
    const len = msgInput.value.length;
    counter.textContent = `${len}/1000`;
    console.log('Char count:', len);
}

function filterProjects(e) {
    // debugger; // Uncomment this line during the DevTools demonstration, then comment it again.
    const category = e.currentTarget.dataset.category;
    console.log('Filtering by:', category);

    filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn === e.currentTarget);
    });

    projectCards.forEach(card => {
        const show = category === 'all' || card.dataset.category === category;
        card.classList.toggle('d-none', !show);
    });

    const visibleProjects = projects.filter(project => category === 'all' || project.category === category);
    console.table(visibleProjects);
}

function setActiveNav(e) {
    navLinks.forEach(link => link.classList.remove('active'));
    e.currentTarget.classList.add('active');
    console.log('Active nav:', e.currentTarget.textContent);
}

function handleFormSubmit(e) {
    e.preventDefault();

    if (!contactForm.checkValidity()) {
        e.stopPropagation();
        formStatus.textContent = 'Please check the form fields.';
        formStatus.classList.remove('text-success');
        formStatus.classList.add('text-danger');
        console.log('Form validation: invalid');
    } else {
        formStatus.textContent = 'Message is ready to send.';
        formStatus.classList.remove('text-danger');
        formStatus.classList.add('text-success');
        console.log('Form validation: valid');
    }

    contactForm.classList.add('was-validated');
}

themeBtn.addEventListener('click', () => {
    toggleTheme();
    console.log('Theme toggled:', isDark);
});

msgInput.addEventListener('input', updateCounter);

filterBtns.forEach(btn => {
    btn.addEventListener('click', filterProjects);
});

navLinks.forEach(link => {
    link.addEventListener('click', setActiveNav);
});

contactForm.addEventListener('submit', handleFormSubmit);
