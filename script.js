const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const openBtn = document.getElementById('open-menu');
const closeBtn = document.getElementById('close-menu');

const openSidebar = () => {
    sidebar.classList.add('active');
    overlay.classList.add('active');
    openBtn.setAttribute('aria-expanded', 'true');
};

const closeSidebar = () => {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    openBtn.setAttribute('aria-expanded', 'false');
};

openBtn.addEventListener('click', openSidebar);
closeBtn.addEventListener('click', closeSidebar);
overlay.addEventListener('click', closeSidebar); 
