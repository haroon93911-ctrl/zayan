document.addEventListener('DOMContentLoaded', () => {
    
    // Confetti Fireworks Celebration
    setTimeout(() => {
        if (typeof confetti === 'function') {
            var end = Date.now() + 3000;
            var colors = ['#ff9a9e', '#fecfef', '#ffffff', '#ffd3b6'];
            (function frame() {
                confetti({
                    particleCount: 8, angle: 60, spread: 55, origin: { x: 0 }, colors: colors
                });
                confetti({
                    particleCount: 8, angle: 120, spread: 55, origin: { x: 1 }, colors: colors
                });
                if (Date.now() < end) requestAnimationFrame(frame);
            }());
        }
    }, 800);

    // Setup Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Audio Toggle Logic
    const musicBtn = document.getElementById('music-btn');
    const audio = document.getElementById('bg-music');
    const playIcon = document.getElementById('music-icon-play');
    const pauseIcon = document.getElementById('music-icon-pause');
    
    // Set low volume
    audio.volume = 0.3;

    musicBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().then(() => {
                playIcon.classList.add('hidden');
                pauseIcon.classList.remove('hidden');
            }).catch(e => console.log('Audio playback failed', e));
        } else {
            audio.pause();
            playIcon.classList.remove('hidden');
            pauseIcon.classList.add('hidden');
        }
    });

    // Countdown Timer Logic
    // Target: Sunday, 29th March 2026 10:00 AM
    const targetDate = new Date('March 29, 2026 10:00:00').getTime();
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            document.getElementById('countdown').innerHTML = "<h3>Event Started!</h3>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.innerText = days.toString().padStart(2, '0');
        hoursEl.innerText = hours.toString().padStart(2, '0');
        minutesEl.innerText = minutes.toString().padStart(2, '0');
        secondsEl.innerText = seconds.toString().padStart(2, '0');
    }

    // Initial call
    updateCountdown();
    // Update every second
    setInterval(updateCountdown, 1000);

    // Add to Calendar Logic
    const addCalendarBtn = document.getElementById('add-calendar-btn');
    
    addCalendarBtn.addEventListener('click', () => {
        const startDate = "20260329T043000Z"; // 10:00 AM IST -> 04:30 AM UTC
        const endDate = "20260329T093000Z";   // 03:00 PM IST (assumed length)
        
        const eventData = [
            "BEGIN:VCALENDAR",
            "VERSION:2.0",
            "BEGIN:VEVENT",
            "DTSTART:" + startDate,
            "DTEND:" + endDate,
            "SUMMARY:Cradle Ceremony of Mohammed Zayan",
            "DESCRIPTION:You are invited to the Cradle Ceremony of Mohammed Zayan (Grandson of Md. Riyasuddin/Son of Md. Moin Pasha).\\n\\nContact: 9398837737",
            "LOCATION:Sai Gardens, Beside old collector office, Nagarkurnool - 509209",
            "END:VEVENT",
            "END:VCALENDAR"
        ].join("\n");

        const blob = new Blob([eventData], { type: 'text/calendar;charset=utf-8' });
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.setAttribute('download', 'cradle_ceremony_zayan.ics');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
});
