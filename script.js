// =======================
// BROWNING ARCHIVE INTERACTIVE SCRIPT
// =======================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Browning School Archive initialized');

    // =======================
    // MOBILE MENU
    // =======================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Close mobile menu when clicking a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // =======================
    // NAVBAR SCROLL EFFECT
    // =======================
    const navbar = document.getElementById('main-nav');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // =======================
    // SMOOTH SCROLLING FOR ANCHOR LINKS
    // =======================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // =======================
    // TIMELINE ERA SWITCHING
    // =======================
    const timelineButtons = document.querySelectorAll('.timeline-era-btn');
    const timelineContents = document.querySelectorAll('.timeline-era-content');

    timelineButtons.forEach(button => {
        button.addEventListener('click', () => {
            const era = button.getAttribute('data-era');

            // Remove active class from all buttons
            timelineButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            button.classList.add('active');

            // Hide all content
            timelineContents.forEach(content => {
                content.classList.remove('active');
                content.classList.add('hidden');
            });

            // Show selected content
            const selectedContent = document.querySelector(`.timeline-era-content[data-era="${era}"]`);
            if (selectedContent) {
                setTimeout(() => {
                    selectedContent.classList.remove('hidden');
                    selectedContent.classList.add('active');
                }, 100);
            }
        });
    });

    // =======================
    // MODAL FUNCTIONALITY
    // =======================
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');

    // Global function to open modal (called from HTML onclick)
    window.openModal = (imgSrc, title, desc) => {
        modalImg.src = imgSrc;
        modalImg.alt = title;
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    };

    // Global function to close modal
    window.closeModal = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = 'auto';
    };

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    // Close modal when clicking overlay
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // =======================
    // EXHIBIT CARD INTERACTIONS
    // =======================
    const exhibitCards = document.querySelectorAll('.exhibit-card');

    exhibitCards.forEach(card => {
        card.addEventListener('click', () => {
            const exhibitId = card.getAttribute('data-exhibit');
            // For now, show an alert. In production, this would navigate to exhibit detail page
            alert(`Opening exhibit: ${exhibitId}\n\nThis would navigate to a detailed exhibit page with all documents, photos, and multimedia for this collection.`);
            // In production: window.location.href = `exhibit.html?id=${exhibitId}`;
        });
    });

    // =======================
    // VOICE CARD INTERACTIONS
    // =======================
    window.openVoice = (voiceId) => {
        alert(`Opening voice: ${voiceId}\n\nThis would display the full letter, diary entry, or document in a modal or dedicated page.`);
        // In production: navigate to full document viewer
    };

    window.openVideo = (videoId) => {
        alert(`Playing video: ${videoId}\n\nThis would open a video player modal with the archival footage.`);
        // In production: open video modal with embedded player
    };

    // Audio player buttons
    const audioPlayBtns = document.querySelectorAll('.audio-play-btn');
    audioPlayBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const icon = btn.querySelector('i');
            if (icon.classList.contains('fa-play')) {
                icon.classList.remove('fa-play');
                icon.classList.add('fa-pause');
                // In production: start audio playback
                simulateAudioPlayback(btn);
            } else {
                icon.classList.remove('fa-pause');
                icon.classList.add('fa-play');
                // In production: pause audio playback
            }
        });
    });

    function simulateAudioPlayback(btn) {
        const progressBar = btn.parentElement.querySelector('.audio-progress-bar');
        let width = 0;
        const interval = setInterval(() => {
            if (width >= 100) {
                clearInterval(interval);
                const icon = btn.querySelector('i');
                icon.classList.remove('fa-pause');
                icon.classList.add('fa-play');
            } else {
                width += 0.5;
                progressBar.style.width = width + '%';
            }
        }, 50);
    }

    // =======================
    // THEME CARD INTERACTIONS
    // =======================
    const themeCards = document.querySelectorAll('.theme-card');

    themeCards.forEach(card => {
        card.addEventListener('click', () => {
            const themeId = card.getAttribute('data-theme');
            alert(`Exploring theme: ${themeId}\n\nThis would display all documents, photos, and materials related to this theme across all time periods.`);
            // In production: window.location.href = `theme.html?id=${themeId}`;
        });
    });

    // =======================
    // SEARCH FUNCTIONALITY
    // =======================
    const searchInput = document.getElementById('search-input');
    const searchButton = document.querySelector('.search-button');
    const searchResults = document.getElementById('search-results');
    const quickSearchBtns = document.querySelectorAll('.quick-search-btn');

    function performSearch(query) {
        if (!query || query.trim() === '') {
            return;
        }

        console.log('Searching for:', query);

        // Hide empty state
        const emptyState = document.getElementById('search-empty');
        if (emptyState) {
            emptyState.style.display = 'none';
        }

        // Show sample result (in production, this would query the database/search index)
        const sampleCard = searchResults.querySelector('.search-result-card');
        if (sampleCard) {
            sampleCard.style.display = 'flex';

            // Update the result to reflect the search query
            const resultTitle = sampleCard.querySelector('h3');
            const resultText = sampleCard.querySelector('p');

            resultTitle.textContent = `Search Results for "${query}"`;
            resultText.innerHTML = `Found multiple documents containing <mark>${query}</mark>. This is a sample result showing how search would work with your OCR-processed archive...`;
        }

        // In production: fetch actual search results from backend
        // fetch(`/api/search?q=${encodeURIComponent(query)}`)
        //     .then(response => response.json())
        //     .then(data => displaySearchResults(data));
    }

    if (searchButton) {
        searchButton.addEventListener('click', () => {
            performSearch(searchInput.value);
        });
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(searchInput.value);
            }
        });
    }

    quickSearchBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const query = btn.textContent;
            searchInput.value = query;
            performSearch(query);

            // Scroll to search results
            searchResults.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // =======================
    // FADE-IN ANIMATIONS ON SCROLL
    // =======================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    // =======================
    // EXHIBIT DETAIL FUNCTION
    // =======================
    window.openExhibit = (exhibitId) => {
        alert(`Opening exhibit: ${exhibitId}\n\nThis would navigate to a detailed page with:\n- Full collection of documents\n- High-resolution images\n- Interactive timeline\n- Related materials\n- Curator notes`);
        // In production: window.location.href = `exhibit.html?id=${exhibitId}`;
    };

    // =======================
    // FILTER INTERACTIONS
    // =======================
    const filterSelects = document.querySelectorAll('.filter-select');

    filterSelects.forEach(select => {
        select.addEventListener('change', () => {
            const period = document.querySelector('.filter-select:nth-of-type(1)').value;
            const docType = document.querySelector('.filter-select:nth-of-type(2)').value;
            const theme = document.querySelector('.filter-select:nth-of-type(3)').value;

            console.log('Filters applied:', { period, docType, theme });

            // In production: update search results based on filters
            if (period || docType || theme) {
                alert(`Filters applied:\nPeriod: ${period || 'All'}\nDocument Type: ${docType || 'All'}\nTheme: ${theme || 'All'}\n\nIn production, this would refine your search results.`);
            }
        });
    });

    // =======================
    // DYNAMIC CONTENT LOADING (PLACEHOLDER)
    // =======================
    // In production, you could use this to dynamically load
    // additional timeline eras, exhibits, or search results

    function loadAdditionalTimelineEras() {
        // Placeholder for loading more timeline content
        // This would fetch from your database/CMS
    }

    function loadExhibitContent(exhibitId) {
        // Placeholder for loading exhibit details
        // This would fetch curated collections from your database
    }

    // =======================
    // ACCESSIBILITY ENHANCEMENTS
    // =======================
    // Add keyboard navigation for interactive elements
    document.querySelectorAll('.timeline-era-btn, .exhibit-card, .theme-card').forEach(el => {
        el.setAttribute('tabindex', '0');

        el.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                el.click();
            }
        });
    });

    // =======================
    // WELCOME MESSAGE
    // =======================
    console.log('%cWelcome to The Browning School Archive!', 'color: #B91C1C; font-size: 20px; font-weight: bold;');
    console.log('%cExploring 150+ years of history', 'color: #9CA3AF; font-size: 14px;');

    // =======================
    // INITIALIZATION COMPLETE
    // =======================
    console.log('All interactive features initialized successfully');
});

// =======================
// UTILITY FUNCTIONS
// =======================

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Format date helper
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Lazy loading images (for future implementation)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}
