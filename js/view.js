/**
 * UndanganKita - View JavaScript
 * Handles the viewing of shared invitations
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS animation library
    AOS.init({
        duration: 800,
        once: true,
        easing: 'ease-in-out'
    });
    
    // Get invitation ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const invitationId = urlParams.get('id');
    
    if (invitationId) {
        // Load invitation data
        const invitationData = JSON.parse(localStorage.getItem(`invitation-${invitationId}`));
        
        if (invitationData) {
            // Set cover information
            if (invitationData.themeType === 'wedding') {
                document.getElementById('cover-type').textContent = 'Undangan Pernikahan';
                const groomName = invitationData.data['groom-name'] || 'Nama Pria';
                const brideName = invitationData.data['bride-name'] || 'Nama Wanita';
                document.getElementById('cover-name').textContent = `${groomName} & ${brideName}`;
            } else {
                document.getElementById('cover-type').textContent = 'Undangan Wisuda';
                document.getElementById('cover-name').textContent = invitationData.data['graduate-name'] || 'Nama Wisudawan';
            }
            
            // Load template
            const container = document.getElementById('invitation-container');
            
            if (invitationData.themeType === 'wedding') {
                container.innerHTML = weddingTemplates[invitationData.theme];
            } else {
                container.innerHTML = graduationTemplates[invitationData.theme];
            }
            
            // Fill in the data
            fillInvitationData(invitationData);
            
            // Initialize Swiper
            initSwiper();
            
            // Initialize falling petals for Sakura theme
            if (invitationData.theme === 'sakura-minimalis') {
                createPetals();
            }
        } else {
            // Invitation not found
            document.getElementById('invitation-container').innerHTML = `
                <div class="min-h-screen flex items-center justify-center">
                    <div class="text-center px-4">
                        <h1 class="text-3xl font-bold mb-4 text-gray-800">Undangan Tidak Ditemukan</h1>
                        <p class="text-gray-600 mb-6">Maaf, undangan yang Anda cari tidak tersedia.</p>
                        <a href="index.html" class="bg-rose-500 hover:bg-rose-600 text-white font-medium py-2 px-4 rounded transition">
                            Kembali ke Beranda
                        </a>
                    </div>
                </div>
            `;
            
            // Hide cover
            document.getElementById('cover-section').classList.add('hidden');
        }
    } else {
        // No invitation ID
        document.getElementById('invitation-container').innerHTML = `
            <div class="min-h-screen flex items-center justify-center">
                <div class="text-center px-4">
                    <h1 class="text-3xl font-bold mb-4 text-gray-800">Undangan Tidak Valid</h1>
                    <p class="text-gray-600 mb-6">Maaf, link undangan yang Anda buka tidak valid.</p>
                    <a href="index.html" class="bg-rose-500 hover:bg-rose-600 text-white font-medium py-2 px-4 rounded transition">
                        Kembali ke Beranda
                    </a>
                </div>
            </div>
        `;
        
        // Hide cover
        document.getElementById('cover-section').classList.add('hidden');
    }
    
    // Open invitation button
    document.getElementById('open-invitation').addEventListener('click', function() {
        document.getElementById('cover-section').classList.add('hidden');
    });
});

/**
 * Fill invitation data into the template
 */
function fillInvitationData(invitationData) {
    const data = invitationData.data;
    const themeType = invitationData.themeType;
    
    if (themeType === 'wedding') {
        // Text data
        if (data['groom-name']) {
            document.querySelector('[data-field="groom-name"]').textContent = data['groom-name'];
        }
        
        if (data['bride-name']) {
            document.querySelector('[data-field="bride-name"]').textContent = data['bride-name'];
        }
        
        if (data['groom-name'] && data['bride-name']) {
            const coupleNames = `${data['groom-name']} & ${data['bride-name']}`;
            document.querySelector('[data-field="couple-names"]').textContent = coupleNames;
            document.querySelector('[data-field="couple-names-footer"]').textContent = coupleNames;
        }
        
        if (data['groom-parent']) {
            document.querySelector('[data-field="groom-parent"]').textContent = data['groom-parent'];
        }
        
        if (data['bride-parent']) {
            document.querySelector('[data-field="bride-parent"]').textContent = data['bride-parent'];
        }
        
        if (data['wedding-greeting']) {
            document.querySelector('[data-field="wedding-greeting"]').textContent = data['wedding-greeting'];
        }
        
        if (data['wedding-date']) {
            const weddingDate = new Date(data['wedding-date']);
            const formattedWeddingDate = weddingDate.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
            document.querySelector('[data-field="wedding-date"]').textContent = formattedWeddingDate;
            document.querySelector('[data-field="wedding-date-formatted"]').textContent = formattedWeddingDate;
        }
        
        if (data['wedding-time']) {
            document.querySelector('[data-field="wedding-time"]').textContent = data['wedding-time'] + ' WIB';
        }
        
        if (data['wedding-location']) {
            document.querySelector('[data-field="wedding-location"]').textContent = data['wedding-location'];
        }
        
        if (data['wedding-maps']) {
            document.querySelector('[data-field="wedding-maps"]').src = data['wedding-maps'];
        }
        
        // Images
        if (data['groom-photo-data']) {
            document.querySelector('[data-field="groom-photo"]').src = data['groom-photo-data'];
        }
        
        if (data['bride-photo-data']) {
            document.querySelector('[data-field="bride-photo"]').src = data['bride-photo-data'];
        }
        
        // Gallery
        if (data['wedding-gallery-data']) {
            try {
                const galleryImages = JSON.parse(data['wedding-gallery-data']);
                const galleryContainer = document.querySelector('[data-field="gallery-container"]');
                
                // Clear container
                galleryContainer.innerHTML = '';
                
                // Add images to gallery
                galleryImages.forEach(imageData => {
                    const slide = document.createElement('div');
                    slide.className = 'swiper-slide';
                    const img = document.createElement('img');
                    img.src = imageData;
                    img.className = 'w-full h-full object-cover';
                    img.alt = 'Gallery';
                    slide.appendChild(img);
                    galleryContainer.appendChild(slide);
                });
            } catch (error) {
                console.error('Error loading gallery images:', error);
            }
        }
    } else {
        // Graduation data
        if (data['graduate-name']) {
            document.querySelector('[data-field="graduate-name"]').textContent = data['graduate-name'];
            document.querySelector('[data-field="graduate-name-detail"]').textContent = data['graduate-name'];
            document.querySelector('[data-field="graduate-name-footer"]').textContent = data['graduate-name'];
        }
        
        if (data['university']) {
            document.querySelector('[data-field="university"]').textContent = data['university'];
        }
        
        if (data['major']) {
            document.querySelector('[data-field="major"]').textContent = data['major'];
        }
        
        if (data['gpa']) {
            document.querySelector('[data-field="gpa"]').textContent = data['gpa'];
        }
        
        if (data['predicate']) {
            document.querySelector('[data-field="predicate"]').textContent = data['predicate'];
        }
        
        if (data['graduation-greeting']) {
            document.querySelector('[data-field="graduation-greeting"]').textContent = data['graduation-greeting'];
        }
        
        if (data['graduation-date']) {
            const graduationDate = new Date(data['graduation-date']);
            const formattedGraduationDate = graduationDate.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
            document.querySelector('[data-field="graduation-date"]').textContent = formattedGraduationDate;
            document.querySelector('[data-field="graduation-date-formatted"]').textContent = formattedGraduationDate;
        }
        
        if (data['graduation-time']) {
            document.querySelector('[data-field="graduation-time"]').textContent = data['graduation-time'] + ' WIB';
        }
        
        if (data['graduation-location']) {
            document.querySelector('[data-field="graduation-location"]').textContent = data['graduation-location'];
        }
        
        if (data['graduation-maps']) {
            document.querySelector('[data-field="graduation-maps"]').src = data['graduation-maps'];
        }
        
        // Images
        if (data['graduate-photo-data']) {
            document.querySelector('[data-field="graduate-photo"]').src = data['graduate-photo-data'];
        }
        
        // Gallery
        if (data['graduation-gallery-data']) {
            try {
                const galleryImages = JSON.parse(data['graduation-gallery-data']);
                const galleryContainer = document.querySelector('[data-field="gallery-container"]');
                
                // Clear container
                galleryContainer.innerHTML = '';
                
                // Add images to gallery
                galleryImages.forEach(imageData => {
                    const slide = document.createElement('div');
                    slide.className = 'swiper-slide';
                    const img = document.createElement('img');
                    img.src = imageData;
                    img.className = 'w-full h-full object-cover';
                    img.alt = 'Gallery';
                    slide.appendChild(img);
                    galleryContainer.appendChild(slide);
                });
            } catch (error) {
                console.error('Error loading gallery images:', error);
            }
        }
    }
}

/**
 * Initialize Swiper for gallery
 */
function initSwiper() {
    new Swiper('.gallery-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
}

/**
 * Create falling petals animation for Sakura theme
 */
function createPetals() {
    const container = document.getElementById('petals-container');
    if (!container) return;
    
    const petalCount = 30;
    
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Random size
        const size = Math.random() * 15 + 10;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        
        // Random position
        petal.style.left = `${Math.random() * 100}vw`;
        
        // Random animation duration and delay
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 10;
        petal.style.animationDuration = `${duration}s`;
        petal.style.animationDelay = `${delay}s`;
        
        container.appendChild(petal);
    }
}