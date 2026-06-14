/* ═══════════════════════════════════════════
   VYBE — Virtual Try-On Modal Controller
   Handles all interactive try-on logic
   ═══════════════════════════════════════════ */

export function initTryOn() {
    const modal = document.getElementById('tryon-modal');
    const openButtons = document.querySelectorAll('.tryon-trigger');
    const closeButton = document.getElementById('tryon-close');
    const categoryButtons = document.querySelectorAll('.tryon__category-btn');
    const tryonCards = document.querySelectorAll('.tryon-card');
    const actionBtn = document.getElementById('tryon-action-btn');
    const scannerLine = document.getElementById('tryon-scanner');
    const modelImg = document.getElementById('tryon-model-img');

    // UI elements in the bottom action card
    const actionCardName = document.getElementById('tryon-action-name');
    const actionCardBrand = document.getElementById('tryon-action-brand');
    const actionCardLink = document.getElementById('tryon-action-link');

    if (!modal) return;

    // Define model avatar states
    const DEFAULT_MODEL = 'assets/images/hero/hero-bg03.png'; // neutral base model
    const STYLED_MODEL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1Jw7nkjEYmElyHMHdlACdNMocYV-zMbxs4qsUkjcuhZAjovvfOFEpwMpAjPvWxCOCZ_CwBQn3isJ1liPhJW3vcfeJmrPEW4KqtMNY3Fwyh0y7A0qAOn--jV2dtDsOMurL_Yg-ovDF9d7dmmChRnudOPfL5CcjMAQqhkIX33HwX5v4oKr3fJ6f6H0lTPK7OX5mLXKGy_8z3FtlTbydtjTn8Z4z-VTOMqSgJjTwdkzvXJJRYCzly--niYR1zSZmRt1VTz2B3vznqPA'; // model styled with cream blouse/trousers/mules

    let activeOutfitImage = STYLED_MODEL;

    // Open Modal
    openButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';

            // GSAP stagger animation for wardrobe cards
            if (window.gsap) {
                window.gsap.fromTo('.tryon__panel', 
                    { x: '100%' }, 
                    { x: 0, duration: 0.6, ease: 'power3.out' }
                );

                window.gsap.fromTo('.tryon-card', 
                    { opacity: 0, y: 30 }, 
                    { opacity: 1, y: 0, stagger: 0.04, duration: 0.6, ease: 'power2.out', delay: 0.2 }
                );
            }
        });
    });

    // Close Modal
    const closeModal = () => {
        if (window.gsap) {
            window.gsap.to('.tryon__panel', {
                x: '100%',
                duration: 0.5,
                ease: 'power3.in',
                onComplete: () => {
                    modal.classList.remove('active');
                    document.body.style.overflow = '';
                    // Reset model and scanner
                    modelImg.src = DEFAULT_MODEL;
                    modelImg.style.filter = '';
                    scannerLine.classList.remove('scanning');
                }
            });
        } else {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            modelImg.src = DEFAULT_MODEL;
            scannerLine.classList.remove('scanning');
        }
    };

    if (closeButton) {
        closeButton.addEventListener('click', closeModal);
    }

    // Modal click-outside (close when clicking backdrop, only if clicking the container directly)
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('tryon__container')) {
            closeModal();
        }
    });

    // Category Tabs Filtering
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active tab class
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            // Stagger animation on cards during filter
            const visibleCards = [];
            const hiddenCards = [];

            tryonCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'block';
                    visibleCards.push(card);
                } else {
                    card.style.display = 'none';
                    hiddenCards.push(card);
                }
            });

            if (window.gsap && visibleCards.length > 0) {
                window.gsap.fromTo(visibleCards, 
                    { opacity: 0, scale: 0.95 }, 
                    { opacity: 1, scale: 1, stagger: 0.04, duration: 0.4, ease: 'power2.out' }
                );
            }
        });
    });

    // Wardrobe Item Selection
    tryonCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove previous selections
            tryonCards.forEach(c => c.classList.remove('selected'));
            
            // Add selection to clicked card
            card.classList.add('selected');

            // Extract item details
            const name = card.getAttribute('data-name');
            const brand = card.getAttribute('data-brand');
            const price = card.getAttribute('data-price');
            const shopUrl = card.getAttribute('data-shop-url');
            const tryonImg = card.getAttribute('data-tryon-img');

            // Update bottom details card
            if (actionCardName) actionCardName.textContent = name;
            if (actionCardBrand) actionCardBrand.textContent = `${brand} · ${price}`;
            if (actionCardLink) {
                actionCardLink.setAttribute('href', shopUrl || '#');
                actionCardLink.style.display = 'inline-block';
            }

            // Save the styled model image for this item
            if (tryonImg) {
                activeOutfitImage = tryonImg;
            } else {
                activeOutfitImage = STYLED_MODEL;
            }
        });
    });

    // Trigger AI Try-On (Simulated Scanning)
    if (actionBtn) {
        actionBtn.addEventListener('click', () => {
            const selected = document.querySelector('.tryon-card.selected');
            if (!selected) {
                const originalText = actionBtn.textContent;
                actionBtn.textContent = 'Select item first';
                setTimeout(() => { actionBtn.textContent = originalText; }, 2000);
                return;
            }

            // Start scanning effects
            scannerLine.classList.add('scanning');
            modelImg.style.filter = 'blur(4px) brightness(0.9) contrast(1.1)';
            actionBtn.disabled = true;
            actionBtn.textContent = 'Analyzing Fit...';

            // Simulated processing delay
            setTimeout(() => {
                // Change avatar source to styled image
                modelImg.src = activeOutfitImage;
                
                // Clear scanning classes and filters
                scannerLine.classList.remove('scanning');
                modelImg.style.filter = '';
                
                actionBtn.disabled = false;
                actionBtn.textContent = 'Try On Confirmed';
                
                // Subtle scale effect on avatar update
                if (window.gsap) {
                    window.gsap.fromTo(modelImg, 
                        { scale: 1.05 }, 
                        { scale: 1, duration: 0.8, ease: 'power2.out' }
                    );
                }
            }, 1500);
        });
    }
}
