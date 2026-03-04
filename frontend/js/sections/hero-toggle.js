/**
 * Hero Gender Toggle
 * Handles background switching for the hero section
 */

export function initHeroToggle() {
    const toggleContainer = document.getElementById('gender-toggle');
    const heroBg = document.getElementById('hero-bg');

    if (!toggleContainer || !heroBg) return;

    const btns = toggleContainer.querySelectorAll('.toggle-btn');
    const backgrounds = {
        male: 'assets/images/hero/hero-bg03.png',
        female: 'assets/images/hero/hero-bg02.png'
    };

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            const gender = btn.dataset.gender;

            // Update buttons
            btns.forEach(b => b.classList.remove('toggle-btn--active'));
            btn.classList.add('toggle-btn--active');

            // Update background
            if (backgrounds[gender]) {
                heroBg.style.backgroundImage = `url('${backgrounds[gender]}')`;
            }
        });
    });
}
