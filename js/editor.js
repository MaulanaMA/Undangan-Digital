/**
 * UndanganKita - Editor JavaScript
 * Handles the interactive editor functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS animation library
    AOS.init({
        duration: 800,
        once: true,
        easing: 'ease-in-out'
    });
    
    // Get selected theme from localStorage
    const selectedTheme = localStorage.getItem('selectedTheme') || 'ivory-elegance';
    const themeType = getThemeType(selectedTheme);
    
    // Load the appropriate template
    loadTemplate(selectedTheme, themeType);
    
    // Show the appropriate form based on theme type
    if (themeType === 'wedding') {
        document.getElementById('wedding-form').classList.remove('hidden');
        document.getElementById('graduation-form').classList.add('hidden');
    } else {
        document.getElementById('wedding-form').classList.add('hidden');
        document.getElementById('graduation-form').classList.remove('hidden');
    }
    
    // Initialize Swiper for gallery
    initSwiper();
    
    // Initialize falling petals for Sakura theme
    if (selectedTheme === 'sakura-minimalis') {
        createPetals();
    }
    
    // Event Listeners
    document.getElementById('edit-button').addEventListener('click', toggleSidebar);
    document.getElementById('close-sidebar').addEventListener('click', toggleSidebar);
    
    // Form input event listeners for wedding
    if (themeType === 'wedding') {
        setupWeddingFormListeners();
    } else {
        setupGraduationFormListeners();
    }
    
    // Action buttons
    document.getElementById('preview-btn').addEventListener('click', toggleSidebar);
    document.getElementById('qrcode-btn').addEventListener('click', showQRCode);
    document.getElementById('copy-link-btn').addEventListener('click', copyInvitationLink);
    document.getElementById('reset-btn').addEventListener('click', resetForm);
    
    // QR Code modal
    document.getElementById('close-modal').addEventListener('click', closeQRCodeModal);
    document.getElementById('download-qrcode').addEventListener('click', downloadQRCode);
    
    // Load saved data if exists
    loadSavedData(themeType);
});

/**
 * Determine if the theme is for wedding or graduation
 */
function getThemeType(theme) {
    const weddingThemes = ['ivory-elegance', 'eucalyptus-modern', 'sakura-minimalis', 'batik-tradisional'];
    return weddingThemes.includes(theme) ? 'wedding' : 'graduation';
}

/**
 * Load the template based on selected theme
 */
function loadTemplate(theme, themeType) {
    const container = document.getElementById('invitation-container');
    
    if (themeType === 'wedding') {
        container.innerHTML = weddingTemplates[theme];
    } else {
        container.innerHTML = graduationTemplates[theme];
    }
}

/**
 * Toggle sidebar visibility
 */
function toggleSidebar() {
    const sidebar = document.getElementById('editor-sidebar');
    sidebar.classList.toggle('open');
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

/**
 * Setup event listeners for wedding form inputs
 */
function setupWeddingFormListeners() {
    // Text inputs
    document.getElementById('groom-name').addEventListener('input', updateField);
    document.getElementById('bride-name').addEventListener('input', updateField);
    document.getElementById('groom-parent').addEventListener('input', updateField);
    document.getElementById('bride-parent').addEventListener('input', updateField);
    document.getElementById('wedding-greeting').addEventListener('input', updateField);
    document.getElementById('wedding-date').addEventListener('input', updateField);
    document.getElementById('wedding-time').addEventListener('input', updateField);
    document.getElementById('wedding-location').addEventListener('input', updateField);
    document.getElementById('wedding-maps').addEventListener('input', updateMaps);
    
    // File inputs
    document.getElementById('groom-photo').addEventListener('change', handleImageUpload);
    document.getElementById('bride-photo').addEventListener('change', handleImageUpload);
    document.getElementById('wedding-gallery').addEventListener('change', handleGalleryUpload);
}

/**
 * Setup event listeners for graduation form inputs
 */
function setupGraduationFormListeners() {
    // Text inputs
    document.getElementById('graduate-name').addEventListener('input', updateField);
    document.getElementById('university').addEventListener('input', updateField);
    document.getElementById('major').addEventListener('input', updateField);
    document.getElementById('gpa').addEventListener('input', updateField);
    document.getElementById('predicate').addEventListener('input', updateField);
    document.getElementById('graduation-greeting').addEventListener('input', updateField);
    document.getElementById('graduation-date').addEventListener('input', updateField);
    document.getElementById('graduation-time').addEventListener('input', updateField);
    document.getElementById('graduation-location').addEventListener('input', updateField);
    document.getElementById('graduation-maps').addEventListener('input', updateMaps);
    
    // File inputs
    document.getElementById('graduate-photo').addEventListener('change', handleImageUpload);
    document.getElementById('graduation-gallery').addEventListener('change', handleGalleryUpload);
}

/**
 * Update field in the invitation preview
 */
function updateField(e) {
    const fieldId = e.target.id;
    const value = e.target.value;
    
    // Save to localStorage
    localStorage.setItem(fieldId, value);
    
    // Update the preview
    switch (fieldId) {
        case 'groom-name':
            document.querySelector('[data-field="groom-name"]').textContent = value;
            updateCoupleNames();
            break;
        case 'bride-name':
            document.querySelector('[data-field="bride-name"]').textContent = value;
            updateCoupleNames();
            break;
        case 'groom-parent':
            document.querySelector('[data-field="groom-parent"]').textContent = value;
            break;
        case 'bride-parent':
            document.querySelector('[data-field="bride-parent"]').textContent = value;
            break;
        case 'wedding-greeting':
            document.querySelector('[data-field="wedding-greeting"]').textContent = value;
            break;
        case 'wedding-date':
            const weddingDate = new Date(value);
            const formattedWeddingDate = weddingDate.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
            document.querySelector('[data-field="wedding-date"]').textContent = formattedWeddingDate;
            document.querySelector('[data-field="wedding-date-formatted"]').textContent = formattedWeddingDate;
            break;
        case 'wedding-time':
            document.querySelector('[data-field="wedding-time"]').textContent = value + ' WIB';
            break;
        case 'wedding-location':
            document.querySelector('[data-field="wedding-location"]').textContent = value;
            break;
        case 'graduate-name':
            document.querySelector('[data-field="graduate-name"]').textContent = value;
            document.querySelector('[data-field="graduate-name-detail"]').textContent = value;
            document.querySelector('[data-field="graduate-name-footer"]').textContent = value;
            break;
        case 'university':
            document.querySelector('[data-field="university"]').textContent = value;
            break;
        case 'major':
            document.querySelector('[data-field="major"]').textContent = value;
            break;
        case 'gpa':
            document.querySelector('[data-field="gpa"]').textContent = value;
            break;
        case 'predicate':
            document.querySelector('[data-field="predicate"]').textContent = value;
            break;
        case 'graduation-greeting':
            document.querySelector('[data-field="graduation-greeting"]').textContent = value;
            break;
        case 'graduation-date':
            const graduationDate = new Date(value);
            const formattedGraduationDate = graduationDate.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
            document.querySelector('[data-field="graduation-date"]').textContent = formattedGraduationDate;
            document.querySelector('[data-field="graduation-date-formatted"]').textContent = formattedGraduationDate;
            break;
        case 'graduation-time':
            document.querySelector('[data-field="graduation-time"]').textContent = value + ' WIB';
            break;
        case 'graduation-location':
            document.querySelector('[data-field="graduation-location"]').textContent = value;
            break;
    }
}

/**
 * Update couple names in header and footer
 */
function updateCoupleNames() {
    const groomName = document.getElementById('groom-name').value || 'Nama Pria';
    const brideName = document.getElementById('bride-name').value || 'Nama Wanita';
    const coupleNames = `${groomName} & ${brideName}`;
    
    document.querySelector('[data-field="couple-names"]').textContent = coupleNames;
    document.querySelector('[data-field="couple-names-footer"]').textContent = coupleNames;
}

/**
 * Update Google Maps iframe
 */
function updateMaps(e) {
    const fieldId = e.target.id;
    const value = e.target.value;
    
    // Save to localStorage
    localStorage.setItem(fieldId, value);
    
    // Update the preview
    if (fieldId === 'wedding-maps') {
        document.querySelector('[data-field="wedding-maps"]').src = value;
    } else if (fieldId === 'graduation-maps') {
        document.querySelector('[data-field="graduation-maps"]').src = value;
    }
}

/**
 * Handle image upload for profile photos
 */
function handleImageUpload(e) {
    const fieldId = e.target.id;
    const file = e.target.files[0];
    
    if (file) {
        // Validate file type
        const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
        if (!validTypes.includes(file.type)) {
            alert('Format file tidak valid. Silakan upload file dengan format PNG, JPG, atau JPEG.');
            return;
        }
        
        const reader = new FileReader();
        
        reader.onload = function(event) {
            const imageData = event.target.result;
            
            // Save to localStorage
            localStorage.setItem(fieldId + '-data', imageData);
            
            // Update preview
            if (fieldId === 'groom-photo') {
                document.querySelector('[data-field="groom-photo"]').src = imageData;
                document.getElementById('groom-photo-preview').src = imageData;
            } else if (fieldId === 'bride-photo') {
                document.querySelector('[data-field="bride-photo"]').src = imageData;
                document.getElementById('bride-photo-preview').src = imageData;
            } else if (fieldId === 'graduate-photo') {
                document.querySelector('[data-field="graduate-photo"]').src = imageData;
                document.getElementById('graduate-photo-preview').src = imageData;
            }
        };
        
        reader.readAsDataURL(file);
    }
}

/**
 * Handle gallery images upload
 */
function handleGalleryUpload(e) {
    const fieldId = e.target.id;
    const files = e.target.files;
    const maxFiles = 5;
    
    if (files.length > 0) {
        // Clear gallery container
        const galleryContainer = document.querySelector('[data-field="gallery-container"]');
        galleryContainer.innerHTML = '';
        
        // Clear preview container
        const previewContainer = fieldId === 'wedding-gallery' ? 
            document.getElementById('gallery-preview') : 
            document.getElementById('graduation-gallery-preview');
        
        previewContainer.innerHTML = '';
        
        // Store gallery images
        const galleryImages = [];
        const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
        let invalidFiles = 0;
        
        // Process each file (limit to maxFiles)
        for (let i = 0; i < Math.min(files.length, maxFiles); i++) {
            const file = files[i];
            
            // Validate file type
            if (!validTypes.includes(file.type)) {
                invalidFiles++;
                continue;
            }
            
            const reader = new FileReader();
            
            reader.onload = function(event) {
                const imageData = event.target.result;
                galleryImages.push(imageData);
                
                // Add to gallery preview
                const slide = document.createElement('div');
                slide.className = 'swiper-slide';
                const img = document.createElement('img');
                img.src = imageData;
                img.className = 'w-full h-full object-cover';
                img.alt = 'Gallery';
                slide.appendChild(img);
                galleryContainer.appendChild(slide);
                
                // Add to editor preview
                const previewItem = document.createElement('div');
                previewItem.className = 'bg-gray-200 rounded h-24';
                const previewImg = document.createElement('img');
                previewImg.src = imageData;
                previewImg.className = 'w-full h-full object-cover rounded';
                previewItem.appendChild(previewImg);
                previewContainer.appendChild(previewItem);
                
                // Save to localStorage when all images are processed
                if (galleryImages.length === Math.min(files.length, maxFiles) - invalidFiles) {
                    localStorage.setItem(fieldId + '-data', JSON.stringify(galleryImages));
                    
                    // Reinitialize Swiper
                    initSwiper();
                }
            };
            
            reader.readAsDataURL(file);
        }
        
        // Show warning if there are invalid files
        if (invalidFiles > 0) {
            alert(`${invalidFiles} file tidak dapat diupload karena format tidak valid. Hanya file PNG, JPG, dan JPEG yang diperbolehkan.`);
        }
        
        // Add upload button at the end if less than maxFiles
        if (files.length - invalidFiles < maxFiles) {
            const uploadBtn = document.createElement('div');
            uploadBtn.className = 'bg-gray-200 rounded flex items-center justify-center h-24';
            uploadBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
            `;
            previewContainer.appendChild(uploadBtn);
        }
    }
}

/**
 * Show QR Code modal
 */
function showQRCode() {
    const modal = document.getElementById('qrcode-modal');
    const container = document.getElementById('qrcode-container');
    
    // Clear previous QR code
    container.innerHTML = '';
    
    // Generate invitation link
    const selectedTheme = localStorage.getItem('selectedTheme') || 'ivory-elegance';
    const themeType = getThemeType(selectedTheme);
    
    // Create a unique ID for this invitation
    const invitationId = Date.now().toString(36);
    
    // Save current invitation data with ID
    const invitationData = {
        theme: selectedTheme,
        themeType: themeType,
        data: getAllFormData(themeType)
    };
    
    localStorage.setItem(`invitation-${invitationId}`, JSON.stringify(invitationData));
    
    // Create invitation link
    const invitationLink = `${window.location.origin}/view.html?id=${invitationId}`;
    
    // Generate QR code
    QRCode.toCanvas(container, invitationLink, { width: 200 }, function(error) {
        if (error) console.error(error);
    });
    
    // Store link for copy function
    localStorage.setItem('current-invitation-link', invitationLink);
    
    // Show modal
    modal.classList.add('open');
}

/**
 * Close QR Code modal
 */
function closeQRCodeModal() {
    const modal = document.getElementById('qrcode-modal');
    modal.classList.remove('open');
}

/**
 * Copy invitation link to clipboard
 */
function copyInvitationLink() {
    const link = localStorage.getItem('current-invitation-link');
    
    if (!link) {
        // Generate link first
        showQRCode();
        setTimeout(copyInvitationLink, 500);
        return;
    }
    
    // Create temporary input element
    const tempInput = document.createElement('input');
    tempInput.value = link;
    document.body.appendChild(tempInput);
    
    // Select and copy
    tempInput.select();
    document.execCommand('copy');
    
    // Remove temporary element
    document.body.removeChild(tempInput);
    
    // Show feedback
    alert('Link undangan berhasil disalin!');
}

/**
 * Download QR Code as image
 */
function downloadQRCode() {
    const canvas = document.querySelector('#qrcode-container canvas');
    
    if (canvas) {
        const link = document.createElement('a');
        link.download = 'undangan-qrcode.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    }
}

/**
 * Reset form and clear saved data
 */
function resetForm() {
    if (confirm('Apakah Anda yakin ingin mengatur ulang semua data?')) {
        const selectedTheme = localStorage.getItem('selectedTheme');
        const themeType = getThemeType(selectedTheme);
        
        // Clear form inputs
        if (themeType === 'wedding') {
            document.getElementById('groom-name').value = '';
            document.getElementById('bride-name').value = '';
            document.getElementById('groom-parent').value = '';
            document.getElementById('bride-parent').value = '';
            document.getElementById('wedding-greeting').value = '';
            document.getElementById('wedding-date').value = '';
            document.getElementById('wedding-time').value = '';
            document.getElementById('wedding-location').value = '';
            document.getElementById('wedding-maps').value = '';
            
            // Reset image previews
            document.getElementById('groom-photo-preview').src = 'https://via.placeholder.com/150?text=Upload+Foto';
            document.getElementById('bride-photo-preview').src = 'https://via.placeholder.com/150?text=Upload+Foto';
            document.getElementById('gallery-preview').innerHTML = `
                <div class="bg-gray-200 rounded flex items-center justify-center h-24">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                </div>
            `;
        } else {
            document.getElementById('graduate-name').value = '';
            document.getElementById('university').value = '';
            document.getElementById('major').value = '';
            document.getElementById('gpa').value = '';
            document.getElementById('predicate').value = '';
            document.getElementById('graduation-greeting').value = '';
            document.getElementById('graduation-date').value = '';
            document.getElementById('graduation-time').value = '';
            document.getElementById('graduation-location').value = '';
            document.getElementById('graduation-maps').value = '';
            
            // Reset image previews
            document.getElementById('graduate-photo-preview').src = 'https://via.placeholder.com/150?text=Upload+Foto';
            document.getElementById('graduation-gallery-preview').innerHTML = `
                <div class="bg-gray-200 rounded flex items-center justify-center h-24">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                </div>
            `;
        }
        
        // Clear localStorage data except theme selection
        const keysToKeep = ['selectedTheme'];
        Object.keys(localStorage).forEach(key => {
            if (!keysToKeep.includes(key)) {
                localStorage.removeItem(key);
            }
        });
        
        // Reload template
        loadTemplate(selectedTheme, themeType);
        
        // Reinitialize Swiper
        initSwiper();
        
        // Reinitialize falling petals for Sakura theme
        if (selectedTheme === 'sakura-minimalis') {
            createPetals();
        }
    }
}

/**
 * Load saved data from localStorage
 */
function loadSavedData(themeType) {
    if (themeType === 'wedding') {
        // Text inputs
        if (localStorage.getItem('groom-name')) {
            document.getElementById('groom-name').value = localStorage.getItem('groom-name');
            document.querySelector('[data-field="groom-name"]').textContent = localStorage.getItem('groom-name');
        }
        
        if (localStorage.getItem('bride-name')) {
            document.getElementById('bride-name').value = localStorage.getItem('bride-name');
            document.querySelector('[data-field="bride-name"]').textContent = localStorage.getItem('bride-name');
        }
        
        if (localStorage.getItem('groom-name') && localStorage.getItem('bride-name')) {
            const coupleNames = `${localStorage.getItem('groom-name')} & ${localStorage.getItem('bride-name')}`;
            document.querySelector('[data-field="couple-names"]').textContent = coupleNames;
            document.querySelector('[data-field="couple-names-footer"]').textContent = coupleNames;
        }
        
        if (localStorage.getItem('groom-parent')) {
            document.getElementById('groom-parent').value = localStorage.getItem('groom-parent');
            document.querySelector('[data-field="groom-parent"]').textContent = localStorage.getItem('groom-parent');
        }
        
        if (localStorage.getItem('bride-parent')) {
            document.getElementById('bride-parent').value = localStorage.getItem('bride-parent');
            document.querySelector('[data-field="bride-parent"]').textContent = localStorage.getItem('bride-parent');
        }
        
        if (localStorage.getItem('wedding-greeting')) {
            document.getElementById('wedding-greeting').value = localStorage.getItem('wedding-greeting');
            document.querySelector('[data-field="wedding-greeting"]').textContent = localStorage.getItem('wedding-greeting');
        }
        
        if (localStorage.getItem('wedding-date')) {
            document.getElementById('wedding-date').value = localStorage.getItem('wedding-date');
            const weddingDate = new Date(localStorage.getItem('wedding-date'));
            const formattedWeddingDate = weddingDate.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
            document.querySelector('[data-field="wedding-date"]').textContent = formattedWeddingDate;
            document.querySelector('[data-field="wedding-date-formatted"]').textContent = formattedWeddingDate;
        }
        
        if (localStorage.getItem('wedding-time')) {
            document.getElementById('wedding-time').value = localStorage.getItem('wedding-time');
            document.querySelector('[data-field="wedding-time"]').textContent = localStorage.getItem('wedding-time') + ' WIB';
        }
        
        if (localStorage.getItem('wedding-location')) {
            document.getElementById('wedding-location').value = localStorage.getItem('wedding-location');
            document.querySelector('[data-field="wedding-location"]').textContent = localStorage.getItem('wedding-location');
        }
        
        if (localStorage.getItem('wedding-maps')) {
            document.getElementById('wedding-maps').value = localStorage.getItem('wedding-maps');
            document.querySelector('[data-field="wedding-maps"]').src = localStorage.getItem('wedding-maps');
        }
        
        // Images
        if (localStorage.getItem('groom-photo-data')) {
            document.querySelector('[data-field="groom-photo"]').src = localStorage.getItem('groom-photo-data');
            document.getElementById('groom-photo-preview').src = localStorage.getItem('groom-photo-data');
        }
        
        if (localStorage.getItem('bride-photo-data')) {
            document.querySelector('[data-field="bride-photo"]').src = localStorage.getItem('bride-photo-data');
            document.getElementById('bride-photo-preview').src = localStorage.getItem('bride-photo-data');
        }
        
        // Gallery
        if (localStorage.getItem('wedding-gallery-data')) {
            try {
                const galleryImages = JSON.parse(localStorage.getItem('wedding-gallery-data'));
                const galleryContainer = document.querySelector('[data-field="gallery-container"]');
                const previewContainer = document.getElementById('gallery-preview');
                
                // Clear containers
                galleryContainer.innerHTML = '';
                previewContainer.innerHTML = '';
                
                // Add images to gallery and preview
                galleryImages.forEach(imageData => {
                    // Add to gallery
                    const slide = document.createElement('div');
                    slide.className = 'swiper-slide';
                    const img = document.createElement('img');
                    img.src = imageData;
                    img.className = 'w-full h-full object-cover';
                    img.alt = 'Gallery';
                    slide.appendChild(img);
                    galleryContainer.appendChild(slide);
                    
                    // Add to preview
                    const previewItem = document.createElement('div');
                    previewItem.className = 'bg-gray-200 rounded h-24';
                    const previewImg = document.createElement('img');
                    previewImg.src = imageData;
                    previewImg.className = 'w-full h-full object-cover rounded';
                    previewItem.appendChild(previewImg);
                    previewContainer.appendChild(previewItem);
                });
                
                // Add upload button if less than 5 images
                if (galleryImages.length < 5) {
                    const uploadBtn = document.createElement('div');
                    uploadBtn.className = 'bg-gray-200 rounded flex items-center justify-center h-24';
                    uploadBtn.innerHTML = `
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                    `;
                    previewContainer.appendChild(uploadBtn);
                }
                
                // Reinitialize Swiper
                initSwiper();
            } catch (error) {
                console.error('Error loading gallery images:', error);
            }
        }
    } else {
        // Graduation form
        if (localStorage.getItem('graduate-name')) {
            document.getElementById('graduate-name').value = localStorage.getItem('graduate-name');
            document.querySelector('[data-field="graduate-name"]').textContent = localStorage.getItem('graduate-name');
            document.querySelector('[data-field="graduate-name-detail"]').textContent = localStorage.getItem('graduate-name');
            document.querySelector('[data-field="graduate-name-footer"]').textContent = localStorage.getItem('graduate-name');
        }
        
        if (localStorage.getItem('university')) {
            document.getElementById('university').value = localStorage.getItem('university');
            document.querySelector('[data-field="university"]').textContent = localStorage.getItem('university');
        }
        
        if (localStorage.getItem('major')) {
            document.getElementById('major').value = localStorage.getItem('major');
            document.querySelector('[data-field="major"]').textContent = localStorage.getItem('major');
        }
        
        if (localStorage.getItem('gpa')) {
            document.getElementById('gpa').value = localStorage.getItem('gpa');
            document.querySelector('[data-field="gpa"]').textContent = localStorage.getItem('gpa');
        }
        
        if (localStorage.getItem('predicate')) {
            document.getElementById('predicate').value = localStorage.getItem('predicate');
            document.querySelector('[data-field="predicate"]').textContent = localStorage.getItem('predicate');
        }
        
        if (localStorage.getItem('graduation-greeting')) {
            document.getElementById('graduation-greeting').value = localStorage.getItem('graduation-greeting');
            document.querySelector('[data-field="graduation-greeting"]').textContent = localStorage.getItem('graduation-greeting');
        }
        
        if (localStorage.getItem('graduation-date')) {
            document.getElementById('graduation-date').value = localStorage.getItem('graduation-date');
            const graduationDate = new Date(localStorage.getItem('graduation-date'));
            const formattedGraduationDate = graduationDate.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
            document.querySelector('[data-field="graduation-date"]').textContent = formattedGraduationDate;
            document.querySelector('[data-field="graduation-date-formatted"]').textContent = formattedGraduationDate;
        }
        
        if (localStorage.getItem('graduation-time')) {
            document.getElementById('graduation-time').value = localStorage.getItem('graduation-time');
            document.querySelector('[data-field="graduation-time"]').textContent = localStorage.getItem('graduation-time') + ' WIB';
        }
        
        if (localStorage.getItem('graduation-location')) {
            document.getElementById('graduation-location').value = localStorage.getItem('graduation-location');
            document.querySelector('[data-field="graduation-location"]').textContent = localStorage.getItem('graduation-location');
        }
        
        if (localStorage.getItem('graduation-maps')) {
            document.getElementById('graduation-maps').value = localStorage.getItem('graduation-maps');
            document.querySelector('[data-field="graduation-maps"]').src = localStorage.getItem('graduation-maps');
        }
        
        // Images
        if (localStorage.getItem('graduate-photo-data')) {
            document.querySelector('[data-field="graduate-photo"]').src = localStorage.getItem('graduate-photo-data');
            document.getElementById('graduate-photo-preview').src = localStorage.getItem('graduate-photo-data');
        }
        
        // Gallery
        if (localStorage.getItem('graduation-gallery-data')) {
            try {
                const galleryImages = JSON.parse(localStorage.getItem('graduation-gallery-data'));
                const galleryContainer = document.querySelector('[data-field="gallery-container"]');
                const previewContainer = document.getElementById('graduation-gallery-preview');
                
                // Clear containers
                galleryContainer.innerHTML = '';
                previewContainer.innerHTML = '';
                
                // Add images to gallery and preview
                galleryImages.forEach(imageData => {
                    // Add to gallery
                    const slide = document.createElement('div');
                    slide.className = 'swiper-slide';
                    const img = document.createElement('img');
                    img.src = imageData;
                    img.className = 'w-full h-full object-cover';
                    img.alt = 'Gallery';
                    slide.appendChild(img);
                    galleryContainer.appendChild(slide);
                    
                    // Add to preview
                    const previewItem = document.createElement('div');
                    previewItem.className = 'bg-gray-200 rounded h-24';
                    const previewImg = document.createElement('img');
                    previewImg.src = imageData;
                    previewImg.className = 'w-full h-full object-cover rounded';
                    previewItem.appendChild(previewImg);
                    previewContainer.appendChild(previewItem);
                });
                
                // Add upload button if less than 5 images
                if (galleryImages.length < 5) {
                    const uploadBtn = document.createElement('div');
                    uploadBtn.className = 'bg-gray-200 rounded flex items-center justify-center h-24';
                    uploadBtn.innerHTML = `
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                    `;
                    previewContainer.appendChild(uploadBtn);
                }
                
                // Reinitialize Swiper
                initSwiper();
            } catch (error) {
                console.error('Error loading gallery images:', error);
            }
        }
    }
}

/**
 * Get all form data for saving
 */
function getAllFormData(themeType) {
    const data = {};
    
    if (themeType === 'wedding') {
        // Text inputs
        data['groom-name'] = document.getElementById('groom-name').value;
        data['bride-name'] = document.getElementById('bride-name').value;
        data['groom-parent'] = document.getElementById('groom-parent').value;
        data['bride-parent'] = document.getElementById('bride-parent').value;
        data['wedding-greeting'] = document.getElementById('wedding-greeting').value;
        data['wedding-date'] = document.getElementById('wedding-date').value;
        data['wedding-time'] = document.getElementById('wedding-time').value;
        data['wedding-location'] = document.getElementById('wedding-location').value;
        data['wedding-maps'] = document.getElementById('wedding-maps').value;
        
        // Images
        data['groom-photo-data'] = localStorage.getItem('groom-photo-data');
        data['bride-photo-data'] = localStorage.getItem('bride-photo-data');
        data['wedding-gallery-data'] = localStorage.getItem('wedding-gallery-data');
    } else {
        // Graduation form
        data['graduate-name'] = document.getElementById('graduate-name').value;
        data['university'] = document.getElementById('university').value;
        data['major'] = document.getElementById('major').value;
        data['gpa'] = document.getElementById('gpa').value;
        data['predicate'] = document.getElementById('predicate').value;
        data['graduation-greeting'] = document.getElementById('graduation-greeting').value;
        data['graduation-date'] = document.getElementById('graduation-date').value;
        data['graduation-time'] = document.getElementById('graduation-time').value;
        data['graduation-location'] = document.getElementById('graduation-location').value;
        data['graduation-maps'] = document.getElementById('graduation-maps').value;
        
        // Images
        data['graduate-photo-data'] = localStorage.getItem('graduate-photo-data');
        data['graduation-gallery-data'] = localStorage.getItem('graduation-gallery-data');
    }
    
    return data;
}