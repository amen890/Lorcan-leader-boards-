// Default configuration
const defaultConfig = {
    site_title: 'Lorcan Leader Boards',
    hero_tagline: 'Empowering Future Healthcare Leaders Across Africa',
    contact_email: 'info@lorcan.org'
};

let config = { ...defaultConfig };

// Contact form handler
function handleContactSubmit(event) {
    event.preventDefault();
    const contactForm = document.getElementById('contact-form');
    const successMessage = document.getElementById('contact-success');
    
    if (contactForm && successMessage) {
        contactForm.reset();
        successMessage.classList.remove('hidden');
        setTimeout(() => {
            successMessage.classList.add('hidden');
        }, 5000);
    }
}

// Membership form handler
function handleMembershipSubmit(event) {
    event.preventDefault();
    const membershipForm = document.getElementById('membership-form');
    const successMessage = document.getElementById('membership-success');
    
    if (membershipForm && successMessage) {
        membershipForm.reset();
        successMessage.classList.remove('hidden');
        setTimeout(() => {
            successMessage.classList.add('hidden');
        }, 5000);
    }
}

// Update UI based on config
async function onConfigChange(cfg) {
    config = { ...defaultConfig, ...cfg };
    
    // Update site title
    const navTitle = document.getElementById('nav-title');
    if (navTitle) navTitle.textContent = config.site_title || defaultConfig.site_title;
    
    // Update hero tagline
    const heroTagline = document.getElementById('hero-tagline');
    if (heroTagline) heroTagline.textContent = config.hero_tagline || defaultConfig.hero_tagline;
    
    // Update contact email
    const displayEmail = document.getElementById('display-email');
    if (displayEmail) displayEmail.textContent = config.contact_email || defaultConfig.contact_email;
}

// Initialize Element SDK
if (window.elementSdk) {
    window.elementSdk.init({
        defaultConfig,
        onConfigChange,
        mapToCapabilities: (cfg) => ({
            recolorables: [],
            borderables: [],
            fontEditable: undefined,
            fontSizeable: undefined
        }),
        mapToEditPanelValues: (cfg) => new Map([
            ['site_title', cfg.site_title || defaultConfig.site_title],
            ['hero_tagline', cfg.hero_tagline || defaultConfig.hero_tagline],
            ['contact_email', cfg.contact_email || defaultConfig.contact_email]
        ])
    });
}

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const fadeInElements = document.querySelectorAll('.fade-in');
        fadeInElements.forEach(el => {
            el.style.opacity = '1';
        });
    }, 100);
});