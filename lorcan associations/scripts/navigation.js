// Navigation template
const navigationHTML = `
<nav id="main-nav" class="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
            <a href="index.html" class="flex items-center space-x-3">
                <div class="w-10 h-10 gold-bg rounded-lg flex items-center justify-center">
                    <span class="text-xl font-bold text-gray-900">L</span>
                </div>
                <span id="nav-title" class="heading-font text-xl font-semibold">Lorcan Leader Boards</span>
            </a>
            <div class="hidden md:flex items-center space-x-8">
                <a href="index.html" class="nav-link text-white/90 hover:text-white">Home</a>
                <a href="associations.html" class="nav-link text-white/90 hover:text-white">Associations</a>
                <a href="contact.html" class="nav-link text-white/90 hover:text-white">Contact</a>
                <a href="join.html" class="gold-bg text-gray-900 px-5 py-2 rounded-full font-semibold hover:bg-yellow-400 transition-colors">Join Us</a>
            </div>
            <button onclick="toggleMobileMenu()" class="md:hidden text-white bg-transparent border-none cursor-pointer">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewbox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
        </div>
    </div>
    <!-- Mobile Menu -->
    <div id="mobile-menu" class="hidden md:hidden bg-black/90 backdrop-blur-md">
        <div class="px-4 py-4 space-y-3">
            <a href="index.html" onclick="toggleMobileMenu()" class="block w-full text-left text-white/90 hover:text-white py-2">Home</a>
            <a href="associations.html" onclick="toggleMobileMenu()" class="block w-full text-left text-white/90 hover:text-white py-2">Associations</a>
            <a href="contact.html" onclick="toggleMobileMenu()" class="block w-full text-left text-white/90 hover:text-white py-2">Contact</a>
            <a href="join.html" onclick="toggleMobileMenu()" class="block w-full gold-bg text-gray-900 px-5 py-2 rounded-full font-semibold text-center">Join Us</a>
        </div>
    </div>
</nav>`;

// Footer template
const footerHTML = `
<footer class="bg-black/30 border-t border-white/10 py-12 px-4">
    <div class="max-w-7xl mx-auto">
        <div class="grid md:grid-cols-4 gap-8 mb-8">
            <div>
                <div class="flex items-center space-x-3 mb-4">
                    <div class="w-10 h-10 gold-bg rounded-lg flex items-center justify-center">
                        <span class="text-xl font-bold text-gray-900">L</span>
                    </div>
                    <span class="heading-font text-xl font-semibold">Lorcan</span>
                </div>
                <p class="text-white/60 text-sm">Empowering healthcare leaders across Ethiopia and beyond.</p>
            </div>
            <div>
                <h4 class="font-semibold mb-4">Quick Links</h4>
                <ul class="space-y-2 text-white/60 text-sm">
                    <li><a href="index.html" class="hover:text-white transition-colors">Home</a></li>
                    <li><a href="associations.html" class="hover:text-white transition-colors">Associations</a></li>
                    <li><a href="contact.html" class="hover:text-white transition-colors">Contact</a></li>
                    <li><a href="join.html" class="hover:text-white transition-colors">Join Us</a></li>
                </ul>
            </div>
            <div>
                <h4 class="font-semibold mb-4">Associations</h4>
                <ul class="space-y-2 text-white/60 text-sm">
                    <li><a href="associations/ehpsa.html" class="hover:text-white transition-colors">EHPSA</a></li>
                    <li><a href="associations/emsa.html" class="hover:text-white transition-colors">EMSA</a></li>
                    <li><a href="associations/scora.html" class="hover:text-white transition-colors">SCORA</a></li>
                    <li><a href="associations/edsa.html" class="hover:text-white transition-colors">EDSA</a></li>
                    <li><a href="associations/lordental.html" class="hover:text-white transition-colors">LOR-DENTAL ASCENT</a></li>
                </ul>
            </div>
            <div>
                <h4 class="font-semibold mb-4">Connect</h4>
                <div class="flex gap-3">
                    <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">📘</a>
                    <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">📸</a>
                    <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">🐦</a>
                    <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">💼</a>
                </div>
            </div>
        </div>
        <div class="border-t border-white/10 pt-8 text-center text-white/50 text-sm">
            <p>© 2024 Lorcan Leader Boards. All rights reserved.</p>
        </div>
    </div>
</footer>`;

// Mobile menu toggle function
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu) {
        menu.classList.toggle('hidden');
    }
}

// Load navigation and footer when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Load navigation
    const navContainer = document.getElementById('navigation-container');
    if (navContainer) {
        navContainer.innerHTML = navigationHTML;
    }
    
    // Load footer
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        footerContainer.innerHTML = footerHTML;
    }
    
    // Update relative paths based on current directory
    updateRelativePaths();
});

// Function to update relative paths for nested pages
function updateRelativePaths() {
    const currentPath = window.location.pathname;
    const isInAssociationsFolder = currentPath.includes('/associations/');
    
    if (isInAssociationsFolder) {
        // Update navigation links for associations pages
        const navLinks = document.querySelectorAll('#main-nav a');
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && !href.startsWith('http') && !href.startsWith('/') && !href.startsWith('#')) {
                link.setAttribute('href', '../' + href);
            }
        });
        
        // Update footer links
        const footerLinks = document.querySelectorAll('footer a');
        footerLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && !href.startsWith('http') && !href.startsWith('/') && !href.startsWith('#')) {
                if (href.includes('associations/')) {
                    link.setAttribute('href', '../' + href);
                } else {
                    link.setAttribute('href', '../' + href);
                }
            }
        });
    }
}