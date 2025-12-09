/**
 * UndanganKita - Templates
 * Contains HTML templates for different invitation themes
 */

// Wedding Templates
const weddingTemplates = {
    // Ivory Elegance Theme
    'ivory-elegance': `
        <div class="min-h-screen bg-ivory">
            <!-- Header Section -->
            <section class="py-20 text-center relative overflow-hidden" data-aos="fade-in">
                <div class="absolute inset-0 z-0">
                    <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80" alt="Background" class="w-full h-full object-cover opacity-20">
                </div>
                <div class="container mx-auto px-4 relative z-10">
                    <h2 class="text-xl font-medium text-rosegold mb-4 font-playfair" data-field="invitation-type">Undangan Pernikahan</h2>
                    <h1 class="text-4xl md:text-6xl font-bold mb-6 font-playfair" data-field="couple-names">Nama Pria & Nama Wanita</h1>
                    <p class="text-lg text-gray-700 max-w-2xl mx-auto font-poppins" data-field="wedding-date">Sabtu, 1 Januari 2023</p>
                </div>
            </section>
            
            <!-- Couple Section -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4">
                    <div class="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
                        <!-- Groom -->
                        <div class="text-center" data-aos="fade-right">
                            <div class="w-48 h-48 rounded-full overflow-hidden mx-auto mb-4 border-4 border-rosegold">
                                <img data-field="groom-photo" src="https://via.placeholder.com/200" alt="Groom" class="w-full h-full object-cover">
                            </div>
                            <h3 class="text-2xl font-bold mb-2 font-playfair" data-field="groom-name">Nama Mempelai Pria</h3>
                            <p class="text-gray-600 font-poppins" data-field="groom-parent">Putra dari Bpk... & Ibu...</p>
                        </div>
                        
                        <!-- Divider -->
                        <div class="text-rosegold text-5xl font-playfair">&</div>
                        
                        <!-- Bride -->
                        <div class="text-center" data-aos="fade-left">
                            <div class="w-48 h-48 rounded-full overflow-hidden mx-auto mb-4 border-4 border-rosegold">
                                <img data-field="bride-photo" src="https://via.placeholder.com/200" alt="Bride" class="w-full h-full object-cover">
                            </div>
                            <h3 class="text-2xl font-bold mb-2 font-playfair" data-field="bride-name">Nama Mempelai Wanita</h3>
                            <p class="text-gray-600 font-poppins" data-field="bride-parent">Putri dari Bpk... & Ibu...</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Greeting Section -->
            <section class="py-16 bg-ivory">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center" data-aos="fade-up">
                        <p class="text-lg text-gray-700 font-poppins leading-relaxed" data-field="wedding-greeting">
                            Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami...
                        </p>
                    </div>
                </div>
            </section>
            
            <!-- Event Details -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center mb-12" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-playfair text-rosegold">Detail Acara</h2>
                    </div>
                    
                    <div class="bg-ivory rounded-lg p-8 shadow-lg text-center" data-aos="fade-up">
                        <div class="mb-6">
                            <h3 class="text-xl font-bold mb-2 font-playfair">Akad Nikah & Resepsi</h3>
                            <p class="text-gray-700 font-poppins" data-field="wedding-date-formatted">Sabtu, 1 Januari 2023</p>
                            <p class="text-gray-700 font-poppins" data-field="wedding-time">10:00 WIB</p>
                        </div>
                        
                        <div class="mb-6">
                            <h3 class="text-xl font-bold mb-2 font-playfair">Lokasi</h3>
                            <p class="text-gray-700 font-poppins" data-field="wedding-location">Alamat lengkap lokasi acara</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Maps Section -->
            <section class="py-16 bg-ivory">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center mb-8" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-playfair text-rosegold">Lokasi Acara</h2>
                    </div>
                    
                    <div class="rounded-lg overflow-hidden shadow-lg" data-aos="zoom-in">
                        <div class="aspect-w-16 aspect-h-9">
                            <iframe data-field="wedding-maps" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2904144587335!2d106.82118231476884!3d-6.227283395493402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3f0d5f2e8f7%3A0x7f2c22da3f8a5d61!2sMonumen%20Nasional!5e0!3m2!1sid!2sid!4v1625147889700!5m2!1sid!2sid" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Gallery Section -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4">
                    <div class="text-center mb-12" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-playfair text-rosegold">Galeri Foto</h2>
                    </div>
                    
                    <div class="swiper gallery-swiper" data-aos="fade-up">
                        <div class="swiper-wrapper" data-field="gallery-container">
                            <!-- Gallery images will be inserted here -->
                            <div class="swiper-slide">
                                <img src="https://via.placeholder.com/800x600" alt="Gallery" class="w-full h-full object-cover">
                            </div>
                        </div>
                        <div class="swiper-pagination"></div>
                        <div class="swiper-button-next"></div>
                        <div class="swiper-button-prev"></div>
                    </div>
                </div>
            </section>
            
            <!-- Footer -->
            <footer class="py-8 bg-ivory text-center">
                <div class="container mx-auto px-4">
                    <p class="text-gray-700 font-poppins">Terima kasih atas doa dan restu</p>
                    <h2 class="text-2xl font-bold mt-2 font-playfair text-rosegold" data-field="couple-names-footer">Nama Pria & Nama Wanita</h2>
                </div>
            </footer>
        </div>
    `,
    
    // Eucalyptus Modern Theme
    'eucalyptus-modern': `
        <div class="min-h-screen bg-white">
            <!-- Header Section -->
            <section class="py-20 text-center bg-navy text-white relative overflow-hidden" data-aos="fade-in">
                <div class="absolute inset-0 z-0 opacity-20">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
                        <pattern id="pattern-circles" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse">
                            <circle id="pattern-circle" cx="10" cy="10" r="1.6257413380501518" fill="#44A08D"></circle>
                        </pattern>
                        <rect id="rect" x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)"></rect>
                    </svg>
                </div>
                <div class="container mx-auto px-4 relative z-10">
                    <h2 class="text-xl font-medium text-eucalyptus mb-4 font-inter" data-field="invitation-type">Undangan Pernikahan</h2>
                    <h1 class="text-4xl md:text-6xl font-bold mb-6 font-lora" data-field="couple-names">Nama Pria & Nama Wanita</h1>
                    <p class="text-lg text-gray-200 max-w-2xl mx-auto font-inter" data-field="wedding-date">Sabtu, 1 Januari 2023</p>
                </div>
            </section>
            
            <!-- Couple Section -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4">
                    <div class="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
                        <!-- Groom -->
                        <div class="text-center" data-aos="slide-up">
                            <div class="w-48 h-48 rounded-full overflow-hidden mx-auto mb-4 border-4 border-eucalyptus">
                                <img data-field="groom-photo" src="https://via.placeholder.com/200" alt="Groom" class="w-full h-full object-cover">
                            </div>
                            <h3 class="text-2xl font-bold mb-2 font-lora" data-field="groom-name">Nama Mempelai Pria</h3>
                            <p class="text-gray-600 font-inter" data-field="groom-parent">Putra dari Bpk... & Ibu...</p>
                        </div>
                        
                        <!-- Divider -->
                        <div class="text-eucalyptus text-5xl font-lora italic">&</div>
                        
                        <!-- Bride -->
                        <div class="text-center" data-aos="slide-up" data-aos-delay="100">
                            <div class="w-48 h-48 rounded-full overflow-hidden mx-auto mb-4 border-4 border-eucalyptus">
                                <img data-field="bride-photo" src="https://via.placeholder.com/200" alt="Bride" class="w-full h-full object-cover">
                            </div>
                            <h3 class="text-2xl font-bold mb-2 font-lora" data-field="bride-name">Nama Mempelai Wanita</h3>
                            <p class="text-gray-600 font-inter" data-field="bride-parent">Putri dari Bpk... & Ibu...</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Greeting Section -->
            <section class="py-16 bg-gray-50">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center" data-aos="fade-up">
                        <p class="text-lg text-gray-700 font-inter leading-relaxed" data-field="wedding-greeting">
                            Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami...
                        </p>
                    </div>
                </div>
            </section>
            
            <!-- Event Details -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center mb-12" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-lora text-navy">Detail Acara</h2>
                    </div>
                    
                    <div class="bg-gray-50 rounded-lg p-8 shadow-lg text-center" data-aos="fade-up">
                        <div class="mb-6">
                            <h3 class="text-xl font-bold mb-2 font-lora">Akad Nikah & Resepsi</h3>
                            <p class="text-gray-700 font-inter" data-field="wedding-date-formatted">Sabtu, 1 Januari 2023</p>
                            <p class="text-gray-700 font-inter" data-field="wedding-time">10:00 WIB</p>
                        </div>
                        
                        <div class="mb-6">
                            <h3 class="text-xl font-bold mb-2 font-lora">Lokasi</h3>
                            <p class="text-gray-700 font-inter" data-field="wedding-location">Alamat lengkap lokasi acara</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Maps Section -->
            <section class="py-16 bg-gray-50">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center mb-8" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-lora text-navy">Lokasi Acara</h2>
                    </div>
                    
                    <div class="rounded-lg overflow-hidden shadow-lg" data-aos="zoom-in">
                        <div class="aspect-w-16 aspect-h-9">
                            <iframe data-field="wedding-maps" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2904144587335!2d106.82118231476884!3d-6.227283395493402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3f0d5f2e8f7%3A0x7f2c22da3f8a5d61!2sMonumen%20Nasional!5e0!3m2!1sid!2sid!4v1625147889700!5m2!1sid!2sid" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Gallery Section -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4">
                    <div class="text-center mb-12" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-lora text-navy">Galeri Foto</h2>
                    </div>
                    
                    <div class="swiper gallery-swiper" data-aos="fade-up">
                        <div class="swiper-wrapper" data-field="gallery-container">
                            <!-- Gallery images will be inserted here -->
                            <div class="swiper-slide">
                                <img src="https://via.placeholder.com/800x600" alt="Gallery" class="w-full h-full object-cover">
                            </div>
                        </div>
                        <div class="swiper-pagination"></div>
                        <div class="swiper-button-next"></div>
                        <div class="swiper-button-prev"></div>
                    </div>
                </div>
            </section>
            
            <!-- Footer -->
            <footer class="py-8 bg-navy text-center text-white">
                <div class="container mx-auto px-4">
                    <p class="text-gray-300 font-inter">Terima kasih atas doa dan restu</p>
                    <h2 class="text-2xl font-bold mt-2 font-lora text-eucalyptus" data-field="couple-names-footer">Nama Pria & Nama Wanita</h2>
                </div>
            </footer>
        </div>
    `,
    
    // Sakura Minimalis Theme
    'sakura-minimalis': `
        <div class="min-h-screen bg-white relative">
            <!-- Falling Petals Animation -->
            <div id="petals-container" class="fixed inset-0 pointer-events-none z-10"></div>
            
            <!-- Header Section -->
            <section class="py-20 text-center bg-sakura bg-opacity-20 relative overflow-hidden" data-aos="fade-in">
                <div class="container mx-auto px-4 relative z-10">
                    <h2 class="text-xl font-medium text-sakura mb-4 font-noto" data-field="invitation-type">Undangan Pernikahan</h2>
                    <h1 class="text-4xl md:text-6xl font-bold mb-6 font-noto" data-field="couple-names">Nama Pria & Nama Wanita</h1>
                    <p class="text-lg text-gray-700 max-w-2xl mx-auto font-noto" data-field="wedding-date">Sabtu, 1 Januari 2023</p>
                </div>
            </section>
            
            <!-- Couple Section -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4">
                    <div class="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
                        <!-- Groom -->
                        <div class="text-center" data-aos="fade-up">
                            <div class="w-48 h-48 rounded-full overflow-hidden mx-auto mb-4 border-4 border-sakura border-opacity-50">
                                <img data-field="groom-photo" src="https://via.placeholder.com/200" alt="Groom" class="w-full h-full object-cover">
                            </div>
                            <h3 class="text-2xl font-bold mb-2 font-noto" data-field="groom-name">Nama Mempelai Pria</h3>
                            <p class="text-gray-600 font-noto" data-field="groom-parent">Putra dari Bpk... & Ibu...</p>
                        </div>
                        
                        <!-- Divider -->
                        <div class="text-sakura text-5xl font-noto">&</div>
                        
                        <!-- Bride -->
                        <div class="text-center" data-aos="fade-up" data-aos-delay="100">
                            <div class="w-48 h-48 rounded-full overflow-hidden mx-auto mb-4 border-4 border-sakura border-opacity-50">
                                <img data-field="bride-photo" src="https://via.placeholder.com/200" alt="Bride" class="w-full h-full object-cover">
                            </div>
                            <h3 class="text-2xl font-bold mb-2 font-noto" data-field="bride-name">Nama Mempelai Wanita</h3>
                            <p class="text-gray-600 font-noto" data-field="bride-parent">Putri dari Bpk... & Ibu...</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Greeting Section -->
            <section class="py-16 bg-gray-50">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center" data-aos="fade-up">
                        <p class="text-lg text-gray-700 font-noto leading-relaxed" data-field="wedding-greeting">
                            Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami...
                        </p>
                    </div>
                </div>
            </section>
            
            <!-- Event Details -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center mb-12" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-noto text-gray-800">Detail Acara</h2>
                    </div>
                    
                    <div class="bg-sakura bg-opacity-10 rounded-lg p-8 shadow-lg text-center" data-aos="fade-up">
                        <div class="mb-6">
                            <h3 class="text-xl font-bold mb-2 font-noto">Akad Nikah & Resepsi</h3>
                            <p class="text-gray-700 font-noto" data-field="wedding-date-formatted">Sabtu, 1 Januari 2023</p>
                            <p class="text-gray-700 font-noto" data-field="wedding-time">10:00 WIB</p>
                        </div>
                        
                        <div class="mb-6">
                            <h3 class="text-xl font-bold mb-2 font-noto">Lokasi</h3>
                            <p class="text-gray-700 font-noto" data-field="wedding-location">Alamat lengkap lokasi acara</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Maps Section -->
            <section class="py-16 bg-gray-50">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center mb-8" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-noto text-gray-800">Lokasi Acara</h2>
                    </div>
                    
                    <div class="rounded-lg overflow-hidden shadow-lg" data-aos="zoom-in">
                        <div class="aspect-w-16 aspect-h-9">
                            <iframe data-field="wedding-maps" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2904144587335!2d106.82118231476884!3d-6.227283395493402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3f0d5f2e8f7%3A0x7f2c22da3f8a5d61!2sMonumen%20Nasional!5e0!3m2!1sid!2sid!4v1625147889700!5m2!1sid!2sid" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Gallery Section -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4">
                    <div class="text-center mb-12" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-noto text-gray-800">Galeri Foto</h2>
                    </div>
                    
                    <div class="swiper gallery-swiper" data-aos="fade-up">
                        <div class="swiper-wrapper" data-field="gallery-container">
                            <!-- Gallery images will be inserted here -->
                            <div class="swiper-slide">
                                <img src="https://via.placeholder.com/800x600" alt="Gallery" class="w-full h-full object-cover">
                            </div>
                        </div>
                        <div class="swiper-pagination"></div>
                        <div class="swiper-button-next"></div>
                        <div class="swiper-button-prev"></div>
                    </div>
                </div>
            </section>
            
            <!-- Footer -->
            <footer class="py-8 bg-sakura bg-opacity-20 text-center">
                <div class="container mx-auto px-4">
                    <p class="text-gray-700 font-noto">Terima kasih atas doa dan restu</p>
                    <h2 class="text-2xl font-bold mt-2 font-noto text-sakura" data-field="couple-names-footer">Nama Pria & Nama Wanita</h2>
                </div>
            </footer>
        </div>
    `,
    
    // Batik Tradisional Theme
    'batik-tradisional': `
        <div class="min-h-screen bg-white">
            <!-- Header Section -->
            <section class="py-20 text-center bg-batik bg-opacity-10 relative overflow-hidden" data-aos="fade-in">
                <div class="absolute inset-0 z-0 opacity-10" style="background-image: url('https://www.transparenttextures.com/patterns/batik.png');"></div>
                <div class="container mx-auto px-4 relative z-10">
                    <h2 class="text-xl font-medium text-batik mb-4 font-poppins" data-field="invitation-type">Undangan Pernikahan</h2>
                    <h1 class="text-4xl md:text-6xl font-bold mb-6 font-poppins" data-field="couple-names">Nama Pria & Nama Wanita</h1>
                    <p class="text-lg text-gray-700 max-w-2xl mx-auto font-poppins" data-field="wedding-date">Sabtu, 1 Januari 2023</p>
                </div>
            </section>
            
            <!-- Couple Section -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4">
                    <div class="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
                        <!-- Groom -->
                        <div class="text-center" data-aos="fade-right">
                            <div class="w-48 h-48 rounded-full overflow-hidden mx-auto mb-4 border-4 border-batik">
                                <img data-field="groom-photo" src="https://via.placeholder.com/200" alt="Groom" class="w-full h-full object-cover">
                            </div>
                            <h3 class="text-2xl font-bold mb-2 font-poppins" data-field="groom-name">Nama Mempelai Pria</h3>
                            <p class="text-gray-600 font-poppins" data-field="groom-parent">Putra dari Bpk... & Ibu...</p>
                        </div>
                        
                        <!-- Divider -->
                        <div class="text-batik text-5xl font-poppins">&</div>
                        
                        <!-- Bride -->
                        <div class="text-center" data-aos="fade-left">
                            <div class="w-48 h-48 rounded-full overflow-hidden mx-auto mb-4 border-4 border-batik">
                                <img data-field="bride-photo" src="https://via.placeholder.com/200" alt="Bride" class="w-full h-full object-cover">
                            </div>
                            <h3 class="text-2xl font-bold mb-2 font-poppins" data-field="bride-name">Nama Mempelai Wanita</h3>
                            <p class="text-gray-600 font-poppins" data-field="bride-parent">Putri dari Bpk... & Ibu...</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Greeting Section -->
            <section class="py-16 bg-batik bg-opacity-5">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center" data-aos="fade-up">
                        <p class="text-lg text-gray-700 font-poppins leading-relaxed" data-field="wedding-greeting">
                            Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami...
                        </p>
                    </div>
                </div>
            </section>
            
            <!-- Event Details -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center mb-12" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-poppins text-batik">Detail Acara</h2>
                    </div>
                    
                    <div class="bg-batik bg-opacity-5 rounded-lg p-8 shadow-lg text-center" data-aos="fade-up">
                        <div class="mb-6">
                            <h3 class="text-xl font-bold mb-2 font-poppins">Akad Nikah & Resepsi</h3>
                            <p class="text-gray-700 font-poppins" data-field="wedding-date-formatted">Sabtu, 1 Januari 2023</p>
                            <p class="text-gray-700 font-poppins" data-field="wedding-time">10:00 WIB</p>
                        </div>
                        
                        <div class="mb-6">
                            <h3 class="text-xl font-bold mb-2 font-poppins">Lokasi</h3>
                            <p class="text-gray-700 font-poppins" data-field="wedding-location">Alamat lengkap lokasi acara</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Maps Section -->
            <section class="py-16 bg-batik bg-opacity-5">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center mb-8" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-poppins text-batik">Lokasi Acara</h2>
                    </div>
                    
                    <div class="rounded-lg overflow-hidden shadow-lg" data-aos="zoom-in">
                        <div class="aspect-w-16 aspect-h-9">
                            <iframe data-field="wedding-maps" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2904144587335!2d106.82118231476884!3d-6.227283395493402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3f0d5f2e8f7%3A0x7f2c22da3f8a5d61!2sMonumen%20Nasional!5e0!3m2!1sid!2sid!4v1625147889700!5m2!1sid!2sid" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Gallery Section -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4">
                    <div class="text-center mb-12" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-poppins text-batik">Galeri Foto</h2>
                    </div>
                    
                    <div class="swiper gallery-swiper" data-aos="fade-up">
                        <div class="swiper-wrapper" data-field="gallery-container">
                            <!-- Gallery images will be inserted here -->
                            <div class="swiper-slide">
                                <img src="https://via.placeholder.com/800x600" alt="Gallery" class="w-full h-full object-cover">
                            </div>
                        </div>
                        <div class="swiper-pagination"></div>
                        <div class="swiper-button-next"></div>
                        <div class="swiper-button-prev"></div>
                    </div>
                </div>
            </section>
            
            <!-- Footer -->
            <footer class="py-8 bg-batik bg-opacity-10 text-center">
                <div class="container mx-auto px-4">
                    <p class="text-gray-700 font-poppins">Terima kasih atas doa dan restu</p>
                    <h2 class="text-2xl font-bold mt-2 font-poppins text-batik" data-field="couple-names-footer">Nama Pria & Nama Wanita</h2>
                </div>
            </footer>
        </div>
    `
};

// Graduation Templates
const graduationTemplates = {
    // Prestige Theme
    'prestige': `
        <div class="min-h-screen bg-white">
            <!-- Header Section -->
            <section class="py-20 text-center bg-maroon text-white relative overflow-hidden" data-aos="fade-in">
                <div class="absolute inset-0 z-0 opacity-20">
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
                        <pattern id="pattern-circles" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse">
                            <circle id="pattern-circle" cx="10" cy="10" r="1.6257413380501518" fill="#D4AF37"></circle>
                        </pattern>
                        <rect id="rect" x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)"></rect>
                    </svg>
                </div>
                <div class="container mx-auto px-4 relative z-10">
                    <h2 class="text-xl font-medium text-gold mb-4 font-playfair" data-field="invitation-type">Undangan Wisuda</h2>
                    <h1 class="text-4xl md:text-6xl font-bold mb-6 font-playfair" data-field="graduate-name">Nama Wisudawan</h1>
                    <p class="text-lg text-gray-200 max-w-2xl mx-auto font-poppins" data-field="graduation-date">Sabtu, 1 Januari 2023</p>
                </div>
            </section>
            
            <!-- Graduate Section -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4">
                    <div class="flex flex-col items-center justify-center">
                        <!-- Graduate Photo -->
                        <div class="text-center mb-8" data-aos="fade-up">
                            <div class="w-48 h-48 rounded-full overflow-hidden mx-auto mb-4 border-4 border-gold">
                                <img data-field="graduate-photo" src="https://via.placeholder.com/200" alt="Graduate" class="w-full h-full object-cover">
                            </div>
                        </div>
                        
                        <!-- Graduate Details -->
                        <div class="text-center max-w-2xl" data-aos="fade-up" data-aos-delay="100">
                            <h3 class="text-2xl font-bold mb-2 font-playfair" data-field="graduate-name-detail">Nama Wisudawan</h3>
                            <p class="text-gray-600 font-poppins mb-2" data-field="university">Universitas Indonesia</p>
                            <p class="text-gray-600 font-poppins mb-2" data-field="major">Fakultas Ilmu Komputer</p>
                            <p class="text-gray-600 font-poppins mb-4">
                                <span data-field="gpa">3.95</span> - 
                                <span class="text-maroon font-semibold" data-field="predicate">Cum Laude</span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Greeting Section -->
            <section class="py-16 bg-gray-50">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center" data-aos="fade-up">
                        <p class="text-lg text-gray-700 font-poppins leading-relaxed" data-field="graduation-greeting">
                            Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, saya mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda saya...
                        </p>
                    </div>
                </div>
            </section>
            
            <!-- Event Details -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center mb-12" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-playfair text-maroon">Detail Acara</h2>
                    </div>
                    
                    <div class="bg-gray-50 rounded-lg p-8 shadow-lg text-center" data-aos="fade-up">
                        <div class="mb-6">
                            <h3 class="text-xl font-bold mb-2 font-playfair">Wisuda</h3>
                            <p class="text-gray-700 font-poppins" data-field="graduation-date-formatted">Sabtu, 1 Januari 2023</p>
                            <p class="text-gray-700 font-poppins" data-field="graduation-time">10:00 WIB</p>
                        </div>
                        
                        <div class="mb-6">
                            <h3 class="text-xl font-bold mb-2 font-playfair">Lokasi</h3>
                            <p class="text-gray-700 font-poppins" data-field="graduation-location">Alamat lengkap lokasi acara</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Maps Section -->
            <section class="py-16 bg-gray-50">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center mb-8" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-playfair text-maroon">Lokasi Acara</h2>
                    </div>
                    
                    <div class="rounded-lg overflow-hidden shadow-lg" data-aos="zoom-in">
                        <div class="aspect-w-16 aspect-h-9">
                            <iframe data-field="graduation-maps" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2904144587335!2d106.82118231476884!3d-6.227283395493402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3f0d5f2e8f7%3A0x7f2c22da3f8a5d61!2sMonumen%20Nasional!5e0!3m2!1sid!2sid!4v1625147889700!5m2!1sid!2sid" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Gallery Section -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4">
                    <div class="text-center mb-12" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-playfair text-maroon">Galeri Foto</h2>
                    </div>
                    
                    <div class="swiper gallery-swiper" data-aos="fade-up">
                        <div class="swiper-wrapper" data-field="gallery-container">
                            <!-- Gallery images will be inserted here -->
                            <div class="swiper-slide">
                                <img src="https://via.placeholder.com/800x600" alt="Gallery" class="w-full h-full object-cover">
                            </div>
                        </div>
                        <div class="swiper-pagination"></div>
                        <div class="swiper-button-next"></div>
                        <div class="swiper-button-prev"></div>
                    </div>
                </div>
            </section>
            
            <!-- Footer -->
            <footer class="py-8 bg-maroon text-center text-white">
                <div class="container mx-auto px-4">
                    <p class="text-gray-300 font-poppins">Terima kasih atas doa dan dukungan</p>
                    <h2 class="text-2xl font-bold mt-2 font-playfair text-gold" data-field="graduate-name-footer">Nama Wisudawan</h2>
                </div>
            </footer>
        </div>
    `,
    
    // Formal Theme
    'formal': `
        <div class="min-h-screen bg-white">
            <!-- Header Section -->
            <section class="py-20 text-center bg-navy text-white relative overflow-hidden" data-aos="fade-in">
                <div class="container mx-auto px-4 relative z-10">
                    <h2 class="text-xl font-medium text-gray-300 mb-4 font-nunito" data-field="invitation-type">Undangan Wisuda</h2>
                    <h1 class="text-4xl md:text-6xl font-bold mb-6 font-lora" data-field="graduate-name">Nama Wisudawan</h1>
                    <p class="text-lg text-gray-300 max-w-2xl mx-auto font-nunito" data-field="graduation-date">Sabtu, 1 Januari 2023</p>
                </div>
            </section>
            
            <!-- Graduate Section -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4">
                    <div class="flex flex-col items-center justify-center">
                        <!-- Graduate Photo -->
                        <div class="text-center mb-8" data-aos="slide-up">
                            <div class="w-48 h-48 rounded-full overflow-hidden mx-auto mb-4 border-4 border-navy">
                                <img data-field="graduate-photo" src="https://via.placeholder.com/200" alt="Graduate" class="w-full h-full object-cover">
                            </div>
                        </div>
                        
                        <!-- Graduate Details -->
                        <div class="text-center max-w-2xl" data-aos="slide-up" data-aos-delay="100">
                            <h3 class="text-2xl font-bold mb-2 font-lora" data-field="graduate-name-detail">Nama Wisudawan</h3>
                            <p class="text-gray-600 font-nunito mb-2" data-field="university">Universitas Indonesia</p>
                            <p class="text-gray-600 font-nunito mb-2" data-field="major">Fakultas Ilmu Komputer</p>
                            <p class="text-gray-600 font-nunito mb-4">
                                <span data-field="gpa">3.95</span> - 
                                <span class="text-navy font-semibold" data-field="predicate">Cum Laude</span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Greeting Section -->
            <section class="py-16 bg-gray-50">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center" data-aos="fade-up">
                        <p class="text-lg text-gray-700 font-nunito leading-relaxed" data-field="graduation-greeting">
                            Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, saya mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda saya...
                        </p>
                    </div>
                </div>
            </section>
            
            <!-- Event Details -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center mb-12" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-lora text-navy">Detail Acara</h2>
                    </div>
                    
                    <div class="bg-gray-50 rounded-lg p-8 shadow-lg text-center" data-aos="fade-up">
                        <div class="mb-6">
                            <h3 class="text-xl font-bold mb-2 font-lora">Wisuda</h3>
                            <p class="text-gray-700 font-nunito" data-field="graduation-date-formatted">Sabtu, 1 Januari 2023</p>
                            <p class="text-gray-700 font-nunito" data-field="graduation-time">10:00 WIB</p>
                        </div>
                        
                        <div class="mb-6">
                            <h3 class="text-xl font-bold mb-2 font-lora">Lokasi</h3>
                            <p class="text-gray-700 font-nunito" data-field="graduation-location">Alamat lengkap lokasi acara</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Maps Section -->
            <section class="py-16 bg-gray-50">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center mb-8" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-lora text-navy">Lokasi Acara</h2>
                    </div>
                    
                    <div class="rounded-lg overflow-hidden shadow-lg" data-aos="zoom-in">
                        <div class="aspect-w-16 aspect-h-9">
                            <iframe data-field="graduation-maps" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2904144587335!2d106.82118231476884!3d-6.227283395493402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3f0d5f2e8f7%3A0x7f2c22da3f8a5d61!2sMonumen%20Nasional!5e0!3m2!1sid!2sid!4v1625147889700!5m2!1sid!2sid" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Gallery Section -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4">
                    <div class="text-center mb-12" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-lora text-navy">Galeri Foto</h2>
                    </div>
                    
                    <div class="swiper gallery-swiper" data-aos="fade-up">
                        <div class="swiper-wrapper" data-field="gallery-container">
                            <!-- Gallery images will be inserted here -->
                            <div class="swiper-slide">
                                <img src="https://via.placeholder.com/800x600" alt="Gallery" class="w-full h-full object-cover">
                            </div>
                        </div>
                        <div class="swiper-pagination"></div>
                        <div class="swiper-button-next"></div>
                        <div class="swiper-button-prev"></div>
                    </div>
                </div>
            </section>
            
            <!-- Footer -->
            <footer class="py-8 bg-navy text-center text-white">
                <div class="container mx-auto px-4">
                    <p class="text-gray-300 font-nunito">Terima kasih atas doa dan dukungan</p>
                    <h2 class="text-2xl font-bold mt-2 font-lora text-white" data-field="graduate-name-footer">Nama Wisudawan</h2>
                </div>
            </footer>
        </div>
    `,
    
    // Minimal Theme
    'minimal': `
        <div class="min-h-screen bg-white">
            <!-- Header Section -->
            <section class="py-20 text-center bg-gray-100 relative overflow-hidden" data-aos="fade-in">
                <div class="container mx-auto px-4 relative z-10">
                    <h2 class="text-xl font-medium text-gray-500 mb-4 font-inter" data-field="invitation-type">Undangan Wisuda</h2>
                    <h1 class="text-4xl md:text-6xl font-bold mb-6 font-raleway" data-field="graduate-name">Nama Wisudawan</h1>
                    <p class="text-lg text-gray-600 max-w-2xl mx-auto font-inter" data-field="graduation-date">Sabtu, 1 Januari 2023</p>
                </div>
            </section>
            
            <!-- Graduate Section -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4">
                    <div class="flex flex-col items-center justify-center">
                        <!-- Graduate Photo -->
                        <div class="text-center mb-8" data-aos="fade">
                            <div class="w-48 h-48 rounded-full overflow-hidden mx-auto mb-4 border-4 border-gray-200">
                                <img data-field="graduate-photo" src="https://via.placeholder.com/200" alt="Graduate" class="w-full h-full object-cover">
                            </div>
                        </div>
                        
                        <!-- Graduate Details -->
                        <div class="text-center max-w-2xl" data-aos="fade" data-aos-delay="100">
                            <h3 class="text-2xl font-bold mb-2 font-raleway" data-field="graduate-name-detail">Nama Wisudawan</h3>
                            <p class="text-gray-600 font-inter mb-2" data-field="university">Universitas Indonesia</p>
                            <p class="text-gray-600 font-inter mb-2" data-field="major">Fakultas Ilmu Komputer</p>
                            <p class="text-gray-600 font-inter mb-4">
                                <span data-field="gpa">3.95</span> - 
                                <span class="text-gray-700 font-semibold" data-field="predicate">Cum Laude</span>
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Greeting Section -->
            <section class="py-16 bg-gray-50">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center" data-aos="fade-up">
                        <p class="text-lg text-gray-700 font-inter leading-relaxed" data-field="graduation-greeting">
                            Dengan penuh rasa syukur kepada Tuhan Yang Maha Esa, saya mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara wisuda saya...
                        </p>
                    </div>
                </div>
            </section>
            
            <!-- Event Details -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center mb-12" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-raleway text-gray-800">Detail Acara</h2>
                    </div>
                    
                    <div class="bg-gray-50 rounded-lg p-8 shadow-lg text-center" data-aos="fade-up">
                        <div class="mb-6">
                            <h3 class="text-xl font-bold mb-2 font-raleway">Wisuda</h3>
                            <p class="text-gray-700 font-inter" data-field="graduation-date-formatted">Sabtu, 1 Januari 2023</p>
                            <p class="text-gray-700 font-inter" data-field="graduation-time">10:00 WIB</p>
                        </div>
                        
                        <div class="mb-6">
                            <h3 class="text-xl font-bold mb-2 font-raleway">Lokasi</h3>
                            <p class="text-gray-700 font-inter" data-field="graduation-location">Alamat lengkap lokasi acara</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Maps Section -->
            <section class="py-16 bg-gray-50">
                <div class="container mx-auto px-4 max-w-3xl">
                    <div class="text-center mb-8" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-raleway text-gray-800">Lokasi Acara</h2>
                    </div>
                    
                    <div class="rounded-lg overflow-hidden shadow-lg" data-aos="zoom-in">
                        <div class="aspect-w-16 aspect-h-9">
                            <iframe data-field="graduation-maps" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2904144587335!2d106.82118231476884!3d-6.227283395493402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3f0d5f2e8f7%3A0x7f2c22da3f8a5d61!2sMonumen%20Nasional!5e0!3m2!1sid!2sid!4v1625147889700!5m2!1sid!2sid" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Gallery Section -->
            <section class="py-16 bg-white">
                <div class="container mx-auto px-4">
                    <div class="text-center mb-12" data-aos="fade-up">
                        <h2 class="text-3xl font-bold mb-4 font-raleway text-gray-800">Galeri Foto</h2>
                    </div>
                    
                    <div class="swiper gallery-swiper" data-aos="fade-up">
                        <div class="swiper-wrapper" data-field="gallery-container">
                            <!-- Gallery images will be inserted here -->
                            <div class="swiper-slide">
                                <img src="https://via.placeholder.com/800x600" alt="Gallery" class="w-full h-full object-cover">
                            </div>
                        </div>
                        <div class="swiper-pagination"></div>
                        <div class="swiper-button-next"></div>
                        <div class="swiper-button-prev"></div>
                    </div>
                </div>
            </section>
            
            <!-- Footer -->
            <footer class="py-8 bg-gray-100 text-center">
                <div class="container mx-auto px-4">
                    <p class="text-gray-600 font-inter">Terima kasih atas doa dan dukungan</p>
                    <h2 class="text-2xl font-bold mt-2 font-raleway text-gray-800" data-field="graduate-name-footer">Nama Wisudawan</h2>
                </div>
            </footer>
        </div>
    `
};