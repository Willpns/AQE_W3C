document.addEventListener('DOMContentLoaded', () => {
    
    const options = document.querySelectorAll('.option');
    if(options.length > 0) {
        const activateOption = function() {
            options.forEach(option => {
                option.classList.remove('active');
                option.setAttribute('aria-expanded', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-expanded', 'true');
        };
        options.forEach(option => {
            option.addEventListener('click', activateOption);
            option.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activateOption.call(this); }
            });
        });
    }

    const panels = document.querySelectorAll('.panel');
    if(panels.length > 0) {
        panels.forEach(panel => {
            panel.addEventListener('click', () => {
                panels.forEach(p => p.classList.remove('active'));
                panel.classList.add('active');
            });
        });
    }

    const track = document.querySelector('.carousel-track');
    if (track) {
        const slides = Array.from(track.children);
        const nextBtn = document.querySelector('.carousel-btn.next');
        const prevBtn = document.querySelector('.carousel-btn.prev');
        const pauseBtn = document.querySelector('.carousel-btn.pause');
        let currentIndex = 0;
        let isPlaying = true;
        let interval;

        const updateSlide = (index) => {
            track.style.transform = `translateX(-${index * 100}%)`;
            currentIndex = index;
        };

        const nextSlide = () => {
            const nextIndex = (currentIndex + 1) % slides.length;
            updateSlide(nextIndex);
        };

        const prevSlide = () => {
            const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateSlide(prevIndex);
        };

        const togglePlay = () => {
            isPlaying = !isPlaying;
            if (isPlaying) {
                interval = setInterval(nextSlide, 3000);
                pauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
                pauseBtn.setAttribute('aria-label', 'Pause');
            } else {
                clearInterval(interval);
                pauseBtn.innerHTML = '<i class="fas fa-play"></i>';
                pauseBtn.setAttribute('aria-label', 'Play');
            }
        };

        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);
        pauseBtn.addEventListener('click', togglePlay);
        
        interval = setInterval(nextSlide, 3000);

        track.parentNode.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') nextSlide();
            if (e.key === 'ArrowLeft') prevSlide();
        });
    }

    const form = document.getElementById('form-contact');
    if(form) {
        const modal = document.getElementById('modal-confirmation');
        const closeModalBtn = document.getElementById('close-modal');
        const modalOverlay = document.querySelector('.modal-overlay');
        
        const patterns = {
            nom: /^[a-zA-ZÀ-ÿ\s'-]{2,}$/, 
            prenom: /^[a-zA-ZÀ-ÿ\s'-]{2,}$/,
            email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
            tel: /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/ 
        };

        const messages = {
            nom: "Format invalide (lettres uniquement).",
            prenom: "Format invalide (lettres uniquement).",
            email: "Format email invalide.",
            tel: "Format attendu : 06 12 34 56 78."
        };

        function validateField(input) {
            const fieldName = input.name;
            if (input.type === 'date') {
                if (!input.value) {
                    showError(input, "Date requise."); return false;
                }
                clearError(input); return true;
            }
            if (input.type === 'radio') {
                const group = document.getElementsByName(input.name);
                let checked = false;
                group.forEach(r => { if(r.checked) checked = true; });
                if(!checked) {
                    return false; 
                }
                return true;
            }

            if (!patterns[fieldName]) return true; 
            
            const isValid = patterns[fieldName].test(input.value.trim());
            if (isValid) {
                clearError(input);
                return true;
            } else {
                showError(input, messages[fieldName]);
                return false;
            }
        }

        function showError(input, msg) {
            input.classList.add('invalid');
            input.setAttribute('aria-invalid', 'true');
            const errorSpan = document.getElementById(`err-${input.name}`);
            if(errorSpan) { errorSpan.textContent = msg; errorSpan.classList.add('visible'); }
        }

        function clearError(input) {
            input.classList.remove('invalid');
            input.setAttribute('aria-invalid', 'false');
            const errorSpan = document.getElementById(`err-${input.name}`);
            if(errorSpan) { errorSpan.textContent = ""; errorSpan.classList.remove('visible'); }
        }

        const inputs = form.querySelectorAll('input:not([type="radio"]), textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => { if(input.value.length > 0) validateField(input); });
            input.addEventListener('input', () => clearError(input));
        });

        function openModal() {
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            document.body.classList.add('no-scroll');
            const title = document.getElementById('modal-title');
            if(title) title.focus();
        }

        function closeModal() {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('no-scroll');
            form.querySelector('input').focus();
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isFormValid = true;
            
            inputs.forEach(input => {
                if (!validateField(input)) isFormValid = false;
            });

            const radios = document.getElementsByName('horaire');
            let radioValid = false;
            radios.forEach(r => { if(r.checked) radioValid = true; });
            if(!radioValid) {
                document.getElementById('err-horaire').textContent = "Veuillez choisir un créneau.";
                document.getElementById('err-horaire').classList.add('visible');
                isFormValid = false;
            }

            if (isFormValid) {
                openModal();
                form.reset();
            }
        });

        if(closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
        if(modalOverlay) modalOverlay.addEventListener('click', closeModal);
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
        });
    }
});