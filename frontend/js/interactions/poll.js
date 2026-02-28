/* ═══════════════════════════════════════════
   VYBE — Poll Interactions
   Click-to-vote with visual feedback
   ═══════════════════════════════════════════ */

/**
 * Initializes poll voting functionality.
 * Each poll group allows single selection with fill bar animation.
 * Votes are sent to the backend API.
 */
export function initPoll() {
    const groups = document.querySelectorAll('.poll-group');

    groups.forEach(group => {
        const options = group.querySelectorAll('.poll-option');

        options.forEach(option => {
            option.addEventListener('click', () => {
                // Remove selected state from all siblings
                options.forEach(o => o.classList.remove('selected'));

                // Add selected state to clicked option
                option.classList.add('selected');

                // Mark group as voted to show all percentages
                group.classList.add('voted');

                // Animate the fill bar
                const fill = option.querySelector('.poll-fill');
                const percent = option.dataset.percent;
                if (fill) {
                    fill.style.width = percent + '%';
                }

                // Show fill bars on all options in this group
                options.forEach(o => {
                    const oFill = o.querySelector('.poll-fill');
                    const oPercent = o.dataset.percent;
                    if (oFill) {
                        oFill.style.width = oPercent + '%';
                    }
                });

                // Send vote to backend
                sendVote(
                    group.dataset.question,
                    option.dataset.value
                );
            });
        });
    });
}

/**
 * Sends a poll vote to the backend API.
 * Fires and forgets — doesn't block the UI.
 * @param {string} question - The question category identifier
 * @param {string} answer - The selected answer value
 */
async function sendVote(question, answer) {
    try {
        await fetch('/api/poll', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question, answer })
        });
    } catch (err) {
        // Silently fail — don't disrupt the user experience
        console.error('Vote save failed:', err);
    }
}
