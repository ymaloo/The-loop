/* 
   THE LOOP WARDROBE - INTERACTIVE LOGIC
   Author: Antigravity AI
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // --- UTILS ---
    const select = (el) => document.querySelector(el);
    const selectAll = (el) => document.querySelectorAll(el);

    // --- CUSTOM CURSOR ---
    const cursor = select('#cursor');
    const follower = select('#cursor-follower');
    
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1
            });
            gsap.to(follower, {
                x: e.clientX - 15,
                y: e.clientY - 15,
                duration: 0.3
            });
        });

        // Hover effects for links and buttons
        selectAll('a, button, .pnav-btn, .faq-q, .age-slider').forEach(el => {
            el.addEventListener('mouseenter', () => {
                gsap.to(follower, { scale: 1.5, backgroundColor: 'rgba(45, 90, 39, 0.1)', duration: 0.3 });
                gsap.to(cursor, { scale: 0.5, duration: 0.3 });
            });
            el.addEventListener('mouseleave', () => {
                gsap.to(follower, { scale: 1, backgroundColor: 'transparent', duration: 0.3 });
                gsap.to(cursor, { scale: 1, duration: 0.3 });
            });
        });
    }

    // --- LOADER ---
    const loader = select('#loader');
    const loaderFill = select('.loader-fill');
    
    // Simulate loading progress
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress > 100) progress = 100;
        loaderFill.style.width = `${progress}%`;
        
        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                gsap.to(loader, { 
                    y: '-100%', 
                    duration: 1.2, 
                    ease: 'expo.inOut',
                    onComplete: () => {
                        loader.style.display = 'none';
                        initEntranceAnimations();
                    }
                });
            }, 500);
        }
    }, 200);

    // --- ENTRANCE ANIMATIONS ---
    function initEntranceAnimations() {
        if (typeof gsap !== 'undefined') {
            const tl = gsap.timeline();
            tl.from('.hero-img', { scale: 1.3, duration: 2, ease: 'power2.out' })
              .from('.hero-badge', { y: 20, opacity: 0, duration: 0.8 }, '-=1.5')
              .from('.hero-title', { y: 50, opacity: 0, duration: 1, ease: 'power3.out' }, '-=1.2')
              .from('.hero-sub', { y: 30, opacity: 0, duration: 0.8 }, '-=1')
              .from('.hero-btns', { y: 20, opacity: 0, duration: 0.8 }, '-=0.8')
              .from('.hero-stats .hstat', { y: 20, opacity: 0, duration: 0.6, stagger: 0.2 }, '-=0.5');
        }
    }

    // --- NAVBAR ---
    const navbar = select('#navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- MOBILE MENU ---
    const navToggle = select('#navToggle');
    const mobileOverlay = select('#mobileOverlay');
    const mobileLinks = selectAll('.mobile-link');

    navToggle.addEventListener('click', () => {
        mobileOverlay.classList.toggle('open');
        navToggle.classList.toggle('active');
        // Simple animation for hamburger
        const spans = navToggle.querySelectorAll('span');
        if (mobileOverlay.classList.contains('open')) {
            gsap.to(spans[0], { rotate: 45, y: 8, backgroundColor: '#FFFFFF' });
            gsap.to(spans[1], { opacity: 0 });
            gsap.to(spans[2], { rotate: -45, y: -8, backgroundColor: '#FFFFFF' });
            document.body.style.overflow = 'hidden';
        } else {
            gsap.to(spans[0], { rotate: 0, y: 0, backgroundColor: '#121413' });
            gsap.to(spans[1], { opacity: 1 });
            gsap.to(spans[2], { rotate: 0, y: 0, backgroundColor: '#121413' });
            document.body.style.overflow = 'auto';
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileOverlay.classList.remove('open');
            document.body.style.overflow = 'auto';
            // Reset hamburger
            const spans = navToggle.querySelectorAll('span');
            gsap.to(spans[0], { rotate: 0, y: 0, backgroundColor: '#121413' });
            gsap.to(spans[1], { opacity: 1 });
            gsap.to(spans[2], { rotate: 0, y: 0, backgroundColor: '#121413' });
        });
    });

    // --- REVEAL ON SCROLL ---
    const reveals = selectAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15 });

    reveals.forEach(rev => revealObserver.observe(rev));

    // --- PROCESS FLOW ---
    const pBtns = selectAll('.pnav-btn');
    const pCards = selectAll('.pdetail-card');

    pBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            // Update buttons
            pBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update cards with animation
            pCards.forEach(c => {
                if (c.classList.contains('active')) {
                    gsap.to(c, { opacity: 0, y: -20, duration: 0.3, onComplete: () => {
                        c.classList.remove('active');
                        const target = pCards[index];
                        target.classList.add('active');
                        gsap.fromTo(target, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 });
                    }});
                }
            });
        });
    });

    // --- STATE ---
    const selection = {
        age: 12,
        plan: 'Explorer Box',
        isAnnual: false,
        price: 59
    };

    // --- AGE SIMULATOR ---
    const ageRange = select('#ageRange');
    const ageLabel = select('#ageLabel');
    const rangeFill = select('#rangeFill');
    const simPlan = select('#simPlan');
    const simDesc = select('#simDesc');
    const simItems = select('#simItems');
    const simBadgeText = select('#simBadgeText');

    const configs = [
        { max: 18, plan: 'Baby Box', desc: 'Semanas de ternura y calor', items: '6 bodies · 4 polainas · 2 gorros · 2 calcetines' },
        { max: 36, plan: 'Explorer Box', desc: 'Libertad para descubrir el mundo', items: '4 pantalones · 5 camisetas · 2 sudaderas · 1 peto' },
        { max: 72, plan: 'Growth Pack', desc: 'Primeras grandes aventuras', items: '3 tejanos · 4 poleras · 3 jerséis · 2 chaquetas' }
    ];

    if (ageRange) {
        ageRange.addEventListener('input', (e) => {
            const val = parseInt(e.target.value);
            selection.age = val;
            
            // Update label
            if (val < 24) {
                ageLabel.textContent = `${val} meses`;
            } else {
                ageLabel.textContent = `${Math.floor(val / 12)} años`;
            }

            // Update fill
            const percent = (val / ageRange.max) * 100;
            rangeFill.style.width = `${percent}%`;

            // Find config
            const config = configs.find(c => val <= c.max) || configs[2];
            
            // Update text with quick fade
            gsap.to([simPlan, simDesc, simItems, simBadgeText], { opacity: 0, duration: 0.1, onComplete: () => {
                simPlan.textContent = config.plan;
                simDesc.textContent = config.desc;
                simItems.textContent = config.items;
                simBadgeText.textContent = config.plan;
                gsap.to([simPlan, simDesc, simItems, simBadgeText], { opacity: 1, duration: 0.3 });
            }});
        });
    }

    // --- PRICING TOGGLE ---
    const billingToggle = select('#billingToggle');
    const priceNums = selectAll('.price-num');
    const tMensual = select('#tMensual');
    const tAnual = select('#tAnual');

    if (billingToggle) {
        billingToggle.addEventListener('click', () => {
            billingToggle.classList.toggle('annual');
            selection.isAnnual = billingToggle.classList.contains('annual');
            
            tMensual.classList.toggle('active', !selection.isAnnual);
            tAnual.classList.toggle('active', selection.isAnnual);

            priceNums.forEach(num => {
                const target = selection.isAnnual ? num.dataset.yearly : num.dataset.monthly;
                gsap.to(num, {
                    innerText: target,
                    duration: 0.5,
                    snap: { innerText: 1 }
                });
            });
        });
    }

    // --- MAIL GENERATOR ---
    function sendOrderMail(planName, basePrice) {
        const finalPrice = selection.isAnnual ? Math.floor(basePrice * 0.8) : basePrice;
        const billingLabel = selection.isAnnual ? 'Anual (-20%)' : 'Mensual';
        const ageLabelText = selection.age < 24 ? `${selection.age} meses` : `${Math.floor(selection.age / 12)} años`;
        
        const subject = `Reserva de suscripción: ${planName} - The Loop Wardrobe`;
        const body = `¡Hola equipo de The Loop!

Me gustaría empezar mi suscripción con los siguientes detalles:

- Plan: ${planName}
- Facturación: ${billingLabel}
- Precio estimado: ${finalPrice}€/mes
- Edad de mi hijo/a: ${ageLabelText}

Quedo a la espera de que me contactéis para formalizar el registro y realizar el primer envío.

¡Un saludo!`;

        const mailtoUrl = `mailto:hola@theloop.es?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        
        showToast('¡Perfecto! Redactando tu reserva personalizada... 🌿');
        
        setTimeout(() => {
            window.location.href = mailtoUrl;
        }, 1500);
    }

    // --- BUTTON BINDING ---
    const planBtns = [
        { id: '#planBasicBtn', name: 'Baby Basic', price: 39 },
        { id: '#planExplorerBtn', name: 'Explorer Box', price: 59 },
        { id: '#planGrowthBtn', name: 'Growth Pack', price: 79 }
    ];

    planBtns.forEach(p => {
        const btn = select(p.id);
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                sendOrderMail(p.name, p.price);
            });
        }
    });

    // --- OTHER INTERACTION BINDINGS ---
    const navCtaBtn = select('#navCtaBtn');
    const ctaFinalBtn = select('#ctaFinalBtn');

    if (navCtaBtn) navCtaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: select('#planes').offsetTop - 100, behavior: 'smooth' });
    });

    if (ctaFinalBtn) ctaFinalBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: select('#planes').offsetTop - 100, behavior: 'smooth' });
    });

    // --- FAQ ACCORDION ---
    const faqQs = selectAll('.faq-q');
    
    faqQs.forEach(q => {
        q.addEventListener('click', () => {
            const item = q.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all
            selectAll('.faq-item').forEach(i => i.classList.remove('active'));
            
            // Open clicked if it wasn't open
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // --- SMOOTH SCROLL ---
    selectAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = select(targetId);
            if (target) {
                const offset = 100;
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = target.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- TOAST NOTIFICATIONS ---
    const toast = select('#toast');

    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }

    // --- LOGOS & SOCIAL LINKS ---
    const socialLinks = selectAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showToast('Nuestras redes sociales estarán activas pronto. ¡Síguenos en el cambio! 🌍');
        });
    });

});
