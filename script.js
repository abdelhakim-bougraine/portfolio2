// 1. التحكم في المنيو ديال الموبايل (Side Menu)
const menuBtn = document.getElementById('menuBtn');
const closeBtn = document.getElementById('closeBtn');
const sideMenu = document.getElementById('sideMenu');
const menuContent = document.getElementById('menuContent');
const menuOverlay = document.getElementById('menuOverlay');

function toggleMenu() {
    const isOpen = !sideMenu.classList.contains('invisible');
    
    if (isOpen) {
        // إغلاق المنيو
        menuContent.style.transform = 'translateX(100%)';
        menuOverlay.style.opacity = '0';
        setTimeout(() => {
            sideMenu.classList.add('invisible');
            sideMenu.classList.add('pointer-events-none');
        }, 500);
    } else {
        // فتح المنيو
        sideMenu.classList.remove('invisible');
        sideMenu.classList.remove('pointer-events-none');
        setTimeout(() => {
            menuContent.style.transform = 'translateX(0)';
            menuOverlay.style.opacity = '1';
        }, 10);
    }
}

// إضافة المستمعين للأحداث (Event Listeners)
if (menuBtn) menuBtn.addEventListener('click', toggleMenu);
if (closeBtn) closeBtn.addEventListener('click', toggleMenu);
if (menuOverlay) menuOverlay.addEventListener('click', toggleMenu);

// 2. تغيير ستايل الـ Navbar ملي كتهبط لتحت (Sticky Effect)
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('bg-[#020617]/95', 'shadow-2xl', 'py-3');
        nav.classList.remove('bg-[#020617]/80', 'py-4');
    } else {
        nav.classList.add('bg-[#020617]/80', 'py-4');
        nav.classList.remove('bg-[#020617]/95', 'shadow-2xl', 'py-3');
    }
});

// 3. أنيميشن خفيفة ملي كيبانو العناصر (Reveal Animation)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// تطبيق الأنيميشن على كاع الكروت اللي فيهم كلاس wave-effect
document.querySelectorAll('.wave-effect').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});
// تغيير شفافية النافبار ملي كنهبطو
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 30) {
        nav.classList.add('bg-[#020617]/98', 'shadow-2xl', 'py-2');
    } else {
        nav.classList.remove('bg-[#020617]/98', 'shadow-2xl', 'py-2');
    }
});

// أنيميشن خفيفة ملي كتدخل للصفحة
document.querySelectorAll('.nav-link').forEach((link, index) => {
    link.style.opacity = '0';
    link.style.transform = 'translateY(-10px)';
    setTimeout(() => {
        link.style.transition = 'all 0.5s ease forwards';
        link.style.opacity = '1';
        link.style.transform = 'translateY(0)';
    }, 100 * index);
});