document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.querySelector('i').classList.toggle('fa-bars');
            hamburger.querySelector('i').classList.toggle('fa-times');
        });
    }

    // Header scroll effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 2px 15px rgba(0,0,0,0.1)';
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.boxShadow = 'none';
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });

    // GSAP Animations Registration
    gsap.registerPlugin(ScrollTrigger);

    // Hero Section Initial Animation
    const tl = gsap.timeline();
    
    tl.to('.hero-title', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.2
    })
    .to('.hero-slogan', {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out"
    }, "-=0.4")
    .to('.hero-desc', {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power3.out"
    }, "-=0.4")
    .to('.hero-btn', {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "back.out(1.7)"
    }, "-=0.2");

    // Parallax effect for hero elements on mousemove
    document.addEventListener("mousemove", parallax);
    function parallax(e) {
        document.querySelectorAll("[data-speed]").forEach(layer => {
            const speed = layer.getAttribute("data-speed");
            const x = (window.innerWidth - e.pageX * speed) / 100;
            const y = (window.innerHeight - e.pageY * speed) / 100;
            layer.style.transform = `translateX(${x}px) translateY(${y}px)`;
        });
    }

    // Scroll Animations for elements with .gs_reveal class
    function animateFrom(elem, direction) {
        direction = direction || 1;
        var x = 0,
            y = direction * 100;
        
        if(elem.classList.contains("gs_reveal_fromLeft")) {
            x = -100;
            y = 0;
        } else if (elem.classList.contains("gs_reveal_fromRight")) {
            x = 100;
            y = 0;
        }
        
        elem.style.transform = `translate(${x}px, ${y}px)`;
        elem.style.opacity = "0";
        
        gsap.fromTo(elem, {x: x, y: y, autoAlpha: 0}, {
            duration: 1.25, 
            x: 0,
            y: 0, 
            autoAlpha: 1, 
            ease: "expo", 
            overwrite: "auto"
        });
    }

    function hide(elem) {
        gsap.set(elem, {autoAlpha: 0});
    }

    gsap.utils.toArray(".gs_reveal").forEach(function(elem) {
        hide(elem);
        
        ScrollTrigger.create({
            trigger: elem,
            onEnter: function() { animateFrom(elem) }, 
            onEnterBack: function() { animateFrom(elem, -1) },
            onLeave: function() { hide(elem) } 
        });
    });

    // ==========================================
    // Portfolio Filtering Logic
    // ==========================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    if (filterBtns.length > 0 && portfolioItems.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                portfolioItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.classList.remove('hide');
                        // Optional: Re-trigger GSAP animation if needed by resetting opacity/transform
                        gsap.fromTo(item, 
                            {opacity: 0, y: 20}, 
                            {opacity: 1, y: 0, duration: 0.5, ease: "power2.out", overwrite: "auto"}
                        );
                    } else {
                        item.classList.add('hide');
                    }
                });
                
                // Refresh ScrollTrigger to recalculate positions after filtering
                setTimeout(() => {
                    ScrollTrigger.refresh();
                }, 100);
            });
        });
    }

    // ==========================================
    // Star Rating Logic
    // ==========================================
    const stars = document.querySelectorAll('.rating-stars i');
    if (stars.length > 0) {
        stars.forEach(star => {
            star.addEventListener('click', function() {
                const value = this.getAttribute('data-value');
                // Remove selected from all
                stars.forEach(s => s.classList.remove('selected', 'fas'));
                stars.forEach(s => s.classList.add('far')); // outline star

                // Add selected up to clicked value
                stars.forEach(s => {
                    if (s.getAttribute('data-value') <= value) {
                        s.classList.remove('far');
                        s.classList.add('fas', 'selected'); // filled star
                    }
                });
            });
        });
    }

    // ==========================================
    // 3D Hover Effect for Review Cards
    // ==========================================
    const cards3d = document.querySelectorAll('.review-card-wrapper');
    
    if (cards3d.length > 0) {
        cards3d.forEach(wrapper => {
            const card = wrapper.querySelector('.3d-card');
            
            wrapper.addEventListener('mousemove', e => {
                const rect = wrapper.getBoundingClientRect();
                const x = e.clientX - rect.left; // x position within the element
                const y = e.clientY - rect.top;  // y position within the element
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -15; // Max rotation 15deg
                const rotateY = ((x - centerX) / centerX) * 15;
                
                card.classList.remove('reset');
                card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
            
            wrapper.addEventListener('mouseleave', () => {
                card.classList.add('reset');
                card.style.transform = 'rotateX(0deg) rotateY(0deg)';
            });
        });
    }

});
