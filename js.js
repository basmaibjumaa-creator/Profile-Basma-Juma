        // التحكم في اللغة
        let currentLang = 'ar';
        
        // النصوص باللغتين للنص المتحرك
        const arabicTexts = ['مبرمجة ويب', 'مطورة واجهات أمامية', 'مصممة تجربة مستخدم', 'مبرمجة واجهات خلفية', 'مطورة ويب متكاملة'];
        const englishTexts = ['Web Developer', 'Frontend Developer', 'UI/UX Designer', 'Backend Developer', 'Full Stack Developer'];
        
        // تهيئة النص المتحرك
        const typedTextSpan = document.querySelector('.typed-text');
        let textArray = arabicTexts;
        const typingDelay = 100;
        const erasingDelay = 80;
        const newTextDelay = 1500;
        let textArrayIndex = 0;
        let charIndex = 0;

        function type() {
            if (charIndex < textArray[textArrayIndex].length) {
                typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, typingDelay);
            } else {
                setTimeout(erase, newTextDelay);
            }
        }

        function erase() {
            if (charIndex > 0) {
                typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, erasingDelay);
            } else {
                textArrayIndex++;
                if (textArrayIndex >= textArray.length) textArrayIndex = 0;
                setTimeout(type, typingDelay + 500);
            }
        }
        
        // تغيير النص المتحرك عند تغيير اللغة
        function updateTypedText() {
            textArray = currentLang === 'ar' ? arabicTexts : englishTexts;
            typedTextSpan.textContent = '';
            textArrayIndex = 0;
            charIndex = 0;
            setTimeout(type, typingDelay + 500);
        }

        document.addEventListener('DOMContentLoaded', function() {
            // التحقق من اللغة المحفوظة
            const savedLang = localStorage.getItem('language') || 'ar';
            if (savedLang === 'en') {
                switchLanguage('en');
            } else {
                switchLanguage('ar');
            }
            
            setTimeout(type, newTextDelay + 250);
            
            // تهيئة أشرطة المهارات
            animateSkillBars();
            
            // ربط أحداث النوافذ المنبثقة
            setupModals();
        });

        // نظام تبديل اللغة
        const langToggle = document.getElementById('langToggle');
        
        langToggle.addEventListener('click', function() {
            const newLang = currentLang === 'ar' ? 'en' : 'ar';
            switchLanguage(newLang);
        });
        
        function switchLanguage(lang) {
            currentLang = lang;
            
            // تغيير اتجاه الصفحة
            document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
            document.documentElement.lang = lang;
            
            // تغيير النصوص
            document.querySelectorAll('[data-lang]').forEach(element => {
                if (element.getAttribute('data-lang') === lang) {
                    element.style.display = 'block';
                } else {
                    element.style.display = 'none';
                }
            });
            
            // تحديث النص المتحرك
            updateTypedText();
            
            // حفظ اللغة في localStorage
            localStorage.setItem('language', lang);
        }

        // نظام تبديل الدارك واللايت
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = themeToggle.querySelector('i');
        
        // التحقق من وضع السمة المحفوظ
        const savedTheme = localStorage.getItem('theme') || 'dark';
        if (savedTheme === 'light') {
            document.body.classList.add('light-mode');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
        
        // تبديل الوضع
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('light-mode');
            
            if (document.body.classList.contains('light-mode')) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
                localStorage.setItem('theme', 'light');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
                localStorage.setItem('theme', 'dark');
            }
        });

        // CV
        

        // إعداد النوافذ المنبثقة
        function setupModals() {
            const portfolioItems = document.querySelectorAll('.portfolio-item');
            const modals = document.querySelectorAll('.modal-overlay');
            const closeButtons = document.querySelectorAll('.close-modal');

            // فتح النافذة المنبثقة عند النقر على مشروع
            portfolioItems.forEach(item => {
                item.addEventListener('click', function() {
                    const modalId = this.getAttribute('data-modal');
                    const modal = document.getElementById(modalId);
                    if (modal) {
                        modal.classList.add('active');
                        document.body.style.overflow = 'hidden'; // منع التمرير عند فتح النافذة
                    }
                });
            });

            // إغلاق النافذة المنبثقة
            closeButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const modal = this.closest('.modal-overlay');
                    if (modal) {
                        modal.classList.remove('active');
                        document.body.style.overflow = 'auto'; // إعادة التمرير
                    }
                });
            });

            // إغلاق النافذة عند النقر خارج المحتوى
            modals.forEach(modal => {
                modal.addEventListener('click', function(e) {
                    if (e.target === this) {
                        this.classList.remove('active');
                        document.body.style.overflow = 'auto';
                    }
                });
            });
            
            // إغلاق النافذة بمفتاح ESC
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    modals.forEach(modal => {
                        if (modal.classList.contains('active')) {
                            modal.classList.remove('active');
                            document.body.style.overflow = 'auto';
                        }
                    });
                }
            });
        }

        // تحريك أشرطة المهارات عند التمرير
        const skillBars = document.querySelectorAll('.skill-progress');
        
        function animateSkillBars() {
            skillBars.forEach(skillBar => {
                const skillWidth = skillBar.getAttribute('data-width');
                const isVisible = skillBar.getBoundingClientRect().top < window.innerHeight;
                
                if (isVisible) {
                    skillBar.style.width = skillWidth + '%';
                }
            });
        }

        // التحكم في شريط التقدم عند التمرير
        window.addEventListener('scroll', animateSkillBars);
        
        // تأثيرات العناصر العائمة
        document.addEventListener('mousemove', function(e) {
            const floatingElements = document.querySelectorAll('.floating-element');
            floatingElements.forEach(element => {
                const speed = element.getAttribute('data-speed') || 0.02;
                const x = (window.innerWidth - e.pageX * speed) / 100;
                const y = (window.innerHeight - e.pageY * speed) / 100;
                element.style.transform = `translate(${x}px, ${y}px)`;
            });
        });

        // تأثيرات الناڤبار عند التمرير
        window.addEventListener('scroll', function() {
            const header = document.querySelector('header');
            if (window.scrollY > 100) {
                header.style.padding = '0.8rem 5%';
                header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.padding = '1rem 5%';
                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            }
        });

        // إضافة تأثيرات للمهارات عند التمرير
        const skillItems = document.querySelectorAll('.skill-item');
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // تطبيق تأثيرات الظهور على العناصر
        const animateElements = document.querySelectorAll('.skill-item, .client-item, .contact-item, .portfolio-item');
        animateElements.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(item);
        });
        
        // إضافة تأثيرات سلسة للروابط
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
