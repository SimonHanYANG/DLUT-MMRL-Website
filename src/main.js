// Language toggle functionality
let currentLanguage = 'zh';

function toggleLanguage() {
    currentLanguage = currentLanguage === 'zh' ? 'en' : 'zh';
    const langButton = document.querySelector('.btn-language');
    
    if (currentLanguage === 'en') {
        langButton.textContent = '中文 ▸';
        translatePage('en');
    } else {
        langButton.textContent = 'English ▸';
        translatePage('zh');
    }
}

function translatePage(lang) {
    const elements = document.querySelectorAll('[data-zh][data-en]');
    elements.forEach(element => {
        if (element.tagName === 'INPUT') {
            element.placeholder = element.getAttribute(`data-${lang}-placeholder`);
        } else {
            element.textContent = element.getAttribute(`data-${lang}`);
        }
    });
}

// Mobile menu toggle
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Team members slider functionality
let currentSlide = 0;
let totalMembers = 0;
let membersPerView = 3;

function initMembersSlider() {
    const membersSlider = document.querySelector('.members-slider');
    if (!membersSlider) return;
    
    totalMembers = membersSlider.children.length;
    updateSliderButtons();
}

function slideMembers(direction) {
    const membersSlider = document.querySelector('.members-slider');
    if (!membersSlider) return;
    
    const maxSlide = Math.max(0, totalMembers - membersPerView);
    
    currentSlide += direction;
    currentSlide = Math.max(0, Math.min(currentSlide, maxSlide));
    
    const translateX = -(currentSlide * (100 / membersPerView));
    membersSlider.style.transform = `translateX(${translateX}%)`;
    
    updateSliderButtons();
}

function updateSliderButtons() {
    const prevBtn = document.getElementById('prevMember');
    const nextBtn = document.getElementById('nextMember');
    
    if (prevBtn && nextBtn) {
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide >= totalMembers - membersPerView;
    }
}

// Update members per view on resize
function updateMembersPerView() {
    if (window.innerWidth <= 992) {
        membersPerView = 1;
    } else {
        membersPerView = 3;
    }
    currentSlide = 0;
    const membersSlider = document.querySelector('.members-slider');
    if (membersSlider) {
        membersSlider.style.transform = 'translateX(0)';
    }
    updateSliderButtons();
}

document.addEventListener('DOMContentLoaded', function() {
    // Initialize carousels
    const heroCarousel = document.querySelector('#heroCarousel');
    if (heroCarousel) {
        new bootstrap.Carousel(heroCarousel, {
            interval: 5000,
            ride: 'carousel'
        });
    }

    // Initialize members slider
    initMembersSlider();
    updateMembersPerView();

    // Search functionality
    const searchBtn = document.querySelector('.btn-search');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchInput = document.querySelector('.search-box input');
            if (searchInput && searchInput.value.trim() !== '') {
                alert((currentLanguage === 'zh' ? '搜索: ' : 'Search: ') + searchInput.value);
            }
        });
    }

    // Search on enter key
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                if (this.value.trim() !== '') {
                    alert((currentLanguage === 'zh' ? '搜索: ' : 'Search: ') + this.value);
                }
            }
        });
    }

    // Mobile dropdown functionality
    const dropdowns = document.querySelectorAll('.nav-item.dropdown');
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('a');
        if (toggle && window.innerWidth <= 992) {
            toggle.addEventListener('click', function(e) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            });
        }
    });
});

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 992) {
        document.getElementById('navMenu').classList.remove('active');
        document.querySelectorAll('.nav-item.dropdown').forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    }
    updateMembersPerView();
});