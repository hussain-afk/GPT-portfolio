document.addEventListener('DOMContentLoaded', () => {
            // --- 1. CORE THEME LOGIC ---
            const body = document.body;
            const logo = document.getElementById('logo-name');
            const sunIcon = document.getElementById('sun-icon');
            const moonIcon = document.getElementById('moon-icon');
            

            const enableLightMode = () => {
                body.classList.add('light-theme');
                if (sunIcon) sunIcon.classList.remove('hidden');
                if (moonIcon) moonIcon.classList.add('hidden');
                if (logo) logo.style.color = "#0969da";
                if (themeToggle) themeToggle.style.color = "#0d1117f2";
                if (mobileBtn) mobileBtn.style.color = "#0d1117f2";
                localStorage.setItem('theme', 'light');
            };

            const disableLightMode = () => {
                body.classList.remove('light-theme');
                if (sunIcon) sunIcon.classList.add('hidden');
                if (moonIcon) moonIcon.classList.remove('hidden');
                if (logo) logo.style.color = "white";
                if (themeToggle) themeToggle.style.color = "white";
                if (mobileBtn) mobileBtn.style.color = "white";
                localStorage.setItem('theme', 'dark');
            };

            if (localStorage.getItem('theme') === 'light') enableLightMode();

            // Desktop Toggle
            document.getElementById('theme-toggle').onclick = () => {
                body.classList.contains('light-theme') ? disableLightMode() : enableLightMode();
            };
            // Mobile Toggle
            var themeToggle = document.getElementById('mobile-theme-toggle-btn');
            themeToggle.onclick = () => {
                body.classList.contains('light-theme') ? disableLightMode() : enableLightMode();
            };

            // --- 2. MOBILE MENU & HAMBURGER LOGIC ---
            const mobileBtn = document.getElementById('mobile-menu-button');
            const mobileMenu = document.getElementById('mobile-menu');
            const menuIconPath = document.getElementById('menu-icon-path');

            if (mobileBtn && mobileMenu) {
                mobileBtn.addEventListener('click', () => {
                    const isHidden = mobileMenu.classList.toggle('hidden');
                    // Animate Hamburger to "X"
                    menuIconPath.setAttribute('d', isHidden ? 'M4 6h16M4 12h16M4 18h16' : 'M6 18L18 6M6 6l12 12');
                });
            }

            // Close menu when clicking a link
            document.querySelectorAll('#mobile-menu a').forEach(link => {
                link.onclick = () => {
                    mobileMenu.classList.add('hidden');
                    menuIconPath.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
                };
            });

            // --- 3. RESUME DROPDOWN ---
            const resumeBtn = document.getElementById('resumeBtn');
            const resumeDropdown = document.getElementById('resumeDropdown');
            if (resumeBtn) {
                resumeBtn.onclick = (e) => {
                    e.stopPropagation();
                    resumeDropdown.classList.toggle('hidden');
                };
            }
            window.onclick = () => resumeDropdown?.classList.add('hidden');

            // --- 4. TYPING EFFECT ---
            const typingSpan = document.getElementById('typing-text');
            const roles = ["I craft visually appealing, responsive websites.", "I turn simple ideas into elegant designs."];
            if (typingSpan) {
                let rIdx = 0, cIdx = 0, deleting = false;
                function type() {
                    const role = roles[rIdx];
                    typingSpan.textContent = deleting ? role.substring(0, cIdx--) : role.substring(0, cIdx++);
                    let speed = deleting ? 50 : 100;
                    if (!deleting && cIdx === role.length + 1) { speed = 2000; deleting = true; }
                    else if (deleting && cIdx === 0) { deleting = false; rIdx = (rIdx + 1) % roles.length; }
                    setTimeout(type, speed);
                }
                type();
            }

            // --- 5. CURSOR & REVEAL ---
            const dot = document.createElement('div');
            const outline = document.createElement('div');
            dot.className = 'cursor-dot'; outline.className = 'cursor-outline';
            document.body.append(dot, outline);
            window.addEventListener('mousemove', (e) => {
                dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
                outline.animate({ transform: `translate(${e.clientX}px, ${e.clientY}px)` }, { duration: 500, fill: "forwards" });
            });

            const observer = new IntersectionObserver((es) => {
                es.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); });
            }, { threshold: 0.1 });
            document.querySelectorAll('section, .bg-\\[\\#161b22\\]').forEach(el => {
                el.classList.add('reveal');
                observer.observe(el);
            });
        });