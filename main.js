window.onload = function() {
            var audio = document.getElementById('background-music');
            audio.volume = 0.1; 
            audio.play();
        };
        const eras = document.querySelectorAll('.era');
            
            function checkScroll() {
                eras.forEach(era => {
                    const eraBounding = era.getBoundingClientRect();
                    
                    // Ekranda göründüğünde opacity ve transform değiştir
                    if (eraBounding.top < window.innerHeight * 0.85) {
                        era.style.opacity = '1';
                    } else {
                        era.style.opacity = '0.5';
                    }
                });
            }
            eras.forEach(era => {
                era.style.opacity = '0.5';
                era.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            });
            
            // Scroll event listener
            window.addEventListener('scroll', checkScroll);
            
            // İlk yüklemede de çalıştır
            checkScroll();