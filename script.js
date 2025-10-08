
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(44, 62, 80, 0.95)';
    } else {
        header.style.backgroundColor = '#2c3e50';
    }
});


function makeReservation() {
    // Open reservation modal instead of prompt flow
    const modal = document.getElementById('reservation-modal');
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'false');
    // focus first input
    setTimeout(() => document.getElementById('res-name')?.focus(), 50);
}


function initSmoothScrolling() {
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}


function initMenuInteractions() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const itemName = this.querySelector('h3').textContent;
            const itemPrice = this.querySelector('.price').textContent;
            const itemDescription = this.querySelector('p').textContent;
            
            alert(`${itemName}\n${itemPrice}\n\n${itemDescription}`);
        });
        
    
        item.setAttribute('tabindex', '0');
        item.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                this.click();
            }
        });
    });
}


function initReservationButton() {
    const reservationBtn = document.createElement('button');
    reservationBtn.textContent = 'Make a Reservation';
    reservationBtn.className = 'btn';
    reservationBtn.style.marginTop = '20px';
    reservationBtn.type = 'button';
    reservationBtn.addEventListener('click', makeReservation);

    document.querySelector('.contact-details')?.appendChild(reservationBtn);
}


function handleContactForm() {
    // Basic client-side contact form handling
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const payload = Object.fromEntries(data.entries());
        console.log('Contact form submitted', payload);
        alert('Thank you for your message! We will get back to you soon.');
        form.reset();
    });
}

function updateFooterYear() {
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}


document.addEventListener('DOMContentLoaded', function() {
    console.log('Bella Vista Restaurant website loaded successfully!');
    
    
    initSmoothScrolling();
    initMenuInteractions();
    initReservationButton();
    updateFooterYear();
    handleContactForm();
    initModal();
    initMobileNav();
    
   
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});


window.addEventListener('load', function() {
    console.log('All page resources finished loading!');
    

    document.querySelectorAll('img').forEach(img => {
        img.classList.add('loaded');
    });
});


// Modal functions
function initModal() {
    const modal = document.getElementById('reservation-modal');
    if (!modal) return;

    const closeBtn = modal.querySelector('.modal-close');
    const form = document.getElementById('reservation-form');

    function close() {
        modal.setAttribute('aria-hidden', 'true');
    }

    closeBtn?.addEventListener('click', close);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) close();
    });

    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        console.log('Reservation request', data);
        alert('Thanks! Your reservation request has been sent. We will contact you to confirm.');
        form.reset();
        close();
    });
}

// Mobile nav
function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('primary-navigation');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        nav.setAttribute('aria-hidden', String(expanded));
    });
}