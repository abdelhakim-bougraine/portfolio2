document.addEventListener('DOMContentLoaded', () => {
    // --- 1. الـ Toggle ديال المنيو ---
    const menuToggle = document.getElementById('menu-toggle');
    const navContent = document.getElementById('nav-content');
    const menuIcon = document.getElementById('menu-icon');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navContent.classList.toggle('hidden');
            navContent.classList.toggle('flex');
            
            if (navContent.classList.contains('hidden')) {
                menuIcon.classList.replace('fa-times', 'fa-bars');
            } else {
                menuIcon.classList.replace('fa-bars', 'fa-times');
            }
        });
    }

    // --- 2. صباغة الصفحة النشطة (Active Link) ---
    // كنجيبو سمية الملف اللي حنا فيه دابا
    const path = window.location.pathname;
    const page = path.split("/").pop() || "index.html"; // إلا كان خاوي كنعرفوه index

    const links = document.querySelectorAll('.nav-item-clean');

    links.forEach(link => {
        // إلا كان href ديال الرابط فيه سمية الصفحة الحالية
        if (link.getAttribute('href') === page) {
            link.classList.add('nav-active');
            // كنشعلو حتى الأيقونة اللي وسطو
            const icon = link.querySelector('i');
            if (icon) {
                icon.classList.remove('text-yellow-500/50');
                icon.classList.add('text-yellow-500');
            }
        } else {
            // كاع الروابط لخرين كيبقاو عاديين
            link.classList.remove('nav-active');
        }
    });
});