// Language translations
const translations = {
    fr: {
        // Meta
        'meta.title': 'Ambition-service',
        'meta.description': 'Ambition-service, société multi-services basée à Brazzaville, spécialisée dans le BTP, transit maritime, savonnerie artisanale et location de véhicules. Expertise reconnue au Congo.',
        
        // Navigation
        'nav.home': 'Accueil',
        'nav.services': 'Services',
        'nav.btp': 'BTP & Construction',
        'nav.transit': 'Transit Maritime',
        'nav.savonnerie': 'Savonnerie',
        'nav.location': 'Location Véhicules',
        'nav.about': 'À propos',
        'nav.contact': 'Contact',
        
        // Hero Section
        'hero.subtitle': 'Excellence dans les Multi-Services',
        'hero.description': 'Société multi-services basée à Brazzaville, Ambition-service accompagne particuliers, entreprises et institutions dans leurs projets les plus ambitieux. Notre expertise s\'étend au BTP, au transit maritime, à la savonnerie artisanale et à la location de véhicules.',
        'hero.discover': 'Découvrir nos réalisations',
        'hero.quote': 'Demander un devis',
        
        // Services
        'services.title': 'Nos Pôles d\'Activité',
        'services.subtitle': 'Découvrez l\'étendue de nos compétences à travers nos quatre domaines d\'expertise',
        'services.btp.title': 'BTP & Construction',
        'services.btp.desc': 'Notre cœur de métier : grands travaux, construction neuve, rénovation et réhabilitation. Expertise reconnue dans tous les secteurs du bâtiment.',
        'services.transit.title': 'Transit Maritime',
        'services.transit.desc': 'Services de transit, logistique et accompagnement pour vos opérations maritimes. Partenaire fiable pour vos importations et exportations.',
        'services.savonnerie.title': 'Savonnerie',
        'services.savonnerie.desc': 'Savons artisanaux de qualité supérieure, fabriqués selon des méthodes traditionnelles. Commandes en gros disponibles.',
        'services.location.title': 'Location Véhicules',
        'services.location.desc': 'Fleet moderne et diversifiée pour tous vos besoins de transport. Réservation en ligne simple et rapide.',
        'services.learn_more': 'En savoir plus',
        
        // BTP Section
        'btp.title': 'BTP & Construction',
        'btp.subtitle': 'Notre expertise au service de vos projets les plus ambitieux',
        'btp.main_title': 'Grands Travaux & Projets d\'Envergure',
        'btp.description': 'Ambition-service s\'impose comme un acteur majeur du BTP grâce à son expertise technique et sa capacité à mener des projets complexes. Nous intervenons sur tous types de chantiers :',
        'btp.list.item1': 'Construction neuve (résidentiel, commercial, industriel)',
        'btp.list.item2': 'Rénovation et réhabilitation',
        'btp.list.item3': 'Travaux publics et infrastructure',
        'btp.list.item4': 'Aménagement urbain',
        'btp.list.item5': 'Réhabilitation énergétique',
        'btp.employees': 'Employés qualifiés',
        
        // Transit Section
        'transit.title': 'Transit Maritime',
        'transit.subtitle': 'Votre partenaire logistique pour le commerce international',
        'transit.port.title': 'Accompagnement Portuaire',
        'transit.port.desc': 'Suivi complet de vos conteneurs depuis l\'arrivée au port jusqu\'à la livraison finale.',
        'transit.admin.title': 'Démarches Administratives',
        'transit.admin.desc': 'Gestion de tous les documents douaniers et réglementaires pour vos importations/exportations.',
        'transit.storage.title': 'Stockage & Logistique',
        'transit.storage.desc': 'Solutions de stockage temporaire et de redistribution pour optimiser votre chaîne logistique.',
        'transit.cta.title': 'Besoin d\'un devis personnalisé ?',
        'transit.cta.desc': 'Notre équipe d\'experts vous accompagne dans vos projets de transit maritime.',
        'transit.cta.button': 'En savoir plus',
        
        // Savonnerie Section
        'savonnerie.title': 'Savonnerie Artisanale',
        'savonnerie.subtitle': 'Savons de qualité supérieure fabriqués selon des méthodes traditionnelles',
        'savonnerie.main_title': 'L\'Art du Savon Artisanal',
        'savonnerie.description': 'Notre savonnerie perpétue les techniques ancestrales de fabrication de savons naturels. Chaque produit est soigneusement élaboré avec des ingrédients de première qualité.',
        
        // Location Section
        'location.title': 'Location de Véhicules',
        'location.subtitle': 'Fleet moderne et diversifiée pour tous vos besoins de transport',
        'location.vehicle_type': 'Type de véhicule',
        'location.vehicle_desc': 'Description du véhicule',
        'location.booking.title': 'Réservation en Ligne',
        'location.step.vehicle': 'Véhicule',
        'location.step.date': 'Date',
        'location.step.options': 'Options',
        'location.step.confirmation': 'Confirmation',
        'location.form.vehicle_type': 'Type de véhicule',
        'location.form.select_vehicle': 'Sélectionnez un véhicule',
        'location.form.light_vehicle': 'Véhicule léger - 35000 FCFA/jour',
        'location.form.utility_vehicle': 'Véhicule utilitaire - 50000 FCFA/jour',
        'location.form.transport_vehicle': 'Véhicule de transport - 120000 FCFA/jour',
        'location.form.start_date': 'Date de début',
        'location.form.end_date': 'Date de fin',
        'location.form.start_time': 'Heure de début',
        'location.form.end_time': 'Heure de fin',
        'location.form.duration': 'Durée :',
        'location.form.total_price': 'Prix total estimé :',
        'location.form.days': 'jour(s)',
        'location.form.driver_required': 'Chauffeur requis',
        'location.form.driver_no': 'Non (Conduite personnelle)',
        'location.form.driver_yes': 'Oui',
        'location.form.pickup_location': 'Lieu de prise en charge',
        'location.form.pickup_placeholder': '226 Avenue G.G Félix Éboue, Centre ville, Brazzaville, Congo',
        'location.form.customer_name': 'Nom complet',
        'location.form.customer_email': 'Email',
        'location.form.customer_phone': 'Téléphone',
        'location.form.summary_title': 'Récapitulatif de la réservation',
        'location.form.summary_vehicle': 'Véhicule :',
        'location.form.summary_dates': 'Période :',
        'location.form.summary_driver': 'Chauffeur :',
        'location.form.summary_total': 'Total :',
        'location.form.previous': 'Précédent',
        'location.form.next': 'Suivant',
        'location.form.confirm': 'Confirmer la réservation',
        
        // About Section
        'about.title': 'À Propos de Ambition-service',
        'about.subtitle': 'Une société multi-services basée à Brazzaville, un engagement vers l\'excellence',
        'about.history.title': 'Notre Histoire',
        'about.history.desc': 'Fondée il y a plus de 25 ans, Ambition-service a su évoluer et diversifier ses activités tout en conservant son engagement envers la qualité et l\'excellence. De nos débuts dans le BTP, nous avons développé des compétences complémentaires qui font aujourd\'hui notre force au Congo.',
        'about.vision.title': 'Notre Vision',
        'about.vision.desc': 'Être le partenaire de référence pour tous vos besoins, de la construction à la logistique, en passant par les produits artisanaux et les services de transport. Une approche globale au service de votre réussite.',
        'about.target.title': 'Notre Cible',
        'about.target.desc': 'Ambition-service s\'adresse à une clientèle diversifiée : particuliers, entreprises et institutions. Nous adaptons nos services aux besoins spécifiques de chaque segment, offrant des solutions personnalisées et professionnelles.',
        'about.values.title': 'Nos Valeurs',
        'about.values.excellence': 'Excellence :',
        'about.values.excellence.desc': 'Nous visons la perfection dans chaque projet',
        'about.values.innovation': 'Innovation :',
        'about.values.innovation.desc': 'Nous adoptons les dernières technologies',
        'about.values.integrity': 'Intégrité :',
        'about.values.integrity.desc': 'Transparence et honnêteté dans nos relations',
        'about.values.commitment': 'Engagement :',
        'about.values.commitment.desc': 'Respect des délais et des engagements',
        'about.leader.title': 'Notre Dirigeant',
        'about.leader.name': 'Jacques Philippe Loemba',
        'about.leader.desc': 'Dirigeant de Ambition-service, Jacques Philippe Loemba apporte son expertise et sa vision stratégique pour développer les activités multi-services de la société. Son leadership garantit l\'excellence et l\'innovation dans tous nos projets.',
        'about.stats.employees': 'Employés qualifiés',
        'about.stats.satisfied': 'Clients satisfaits',
        
        // Contact Section
        'contact.title': 'Contactez-Nous',
        'contact.subtitle': 'Notre équipe est à votre disposition pour répondre à toutes vos questions',
        'contact.address.title': 'Adresse',
        'contact.address.desc': '226 Avenue G.G Félix Éboue<br>Centre ville, Brazzaville, Congo',
        'contact.phone.title': 'Téléphone',
        'contact.phone.desc': '+242 XX XX XX XX',
        'contact.email.title': 'Email',
        'contact.email.desc': 'jacquesloemba@outlook.fr',
        'contact.hours.title': 'Horaires',
        'contact.hours.desc': 'Lun - Ven: 8h00 - 18h00',
        'contact.form.title': 'Demandez un devis',
        'contact.form.first_name': 'Prénom',
        'contact.form.last_name': 'Nom',
        'contact.form.email': 'Email',
        'contact.form.phone': 'Téléphone',
        'contact.form.service': 'Service concerné',
        'contact.form.select_service': 'Sélectionnez un service',
        'contact.form.message': 'Message',
        'contact.form.submit': 'Envoyer la demande',
        
        // Footer
        'footer.description': 'Société multi-services basée à Brazzaville, spécialisée dans le BTP, le transit maritime, la savonnerie artisanale et la location de véhicules.',
        'footer.services.title': 'Services',
        'footer.links.title': 'Liens utiles',
        'footer.contact.title': 'Contact',
        'footer.copyright': '© 2025 Ambition-service. Tous droits réservés.',
        
        // Common
        'common.required_field': 'Ce champ est obligatoire',
        'common.invalid_email': 'Veuillez entrer une adresse email valide',
        'common.invalid_phone': 'Veuillez entrer un numéro de téléphone valide',
        'common.success_message': 'Votre message a été envoyé avec succès !',
        'common.error_message': 'Une erreur est survenue. Veuillez réessayer.',
        'common.loading': 'Chargement...'
    },
    en: {
        // Meta
        'meta.title': 'Ambition-service - Multi-Services',
        'meta.description': 'Ambition-service, multi-services company based in Brazzaville, specialized in construction, maritime transit, artisanal soap making and vehicle rental. Recognized expertise in Congo.',
        
        // Navigation
        'nav.home': 'Home',
        'nav.services': 'Services',
        'nav.btp': 'Construction',
        'nav.transit': 'Maritime Transit',
        'nav.savonnerie': 'Soap Making',
        'nav.location': 'Vehicle Rental',
        'nav.about': 'About',
        'nav.contact': 'Contact',
        
        // Hero Section
        'hero.subtitle': 'Excellence in Multi-Services',
        'hero.description': 'Multi-services company based in Brazzaville, Ambition-service supports individuals, businesses and institutions in their most ambitious projects. Our expertise extends to construction, maritime transit, artisanal soap making and vehicle rental.',
        'hero.discover': 'Discover our achievements',
        'hero.quote': 'Request a quote',
        
        // Services
        'services.title': 'Our Activity Areas',
        'services.subtitle': 'Discover the extent of our skills through our four areas of expertise',
        'services.btp.title': 'Construction',
        'services.btp.desc': 'Our core business: major works, new construction, renovation and rehabilitation. Recognized expertise in all building sectors.',
        'services.transit.title': 'Maritime Transit',
        'services.transit.desc': 'Transit, logistics and support services for your maritime operations. Reliable partner for your imports and exports.',
        'services.savonnerie.title': 'Soap Making',
        'services.savonnerie.desc': 'High-quality artisanal soaps, made using traditional methods. Bulk orders available.',
        'services.location.title': 'Vehicle Rental',
        'services.location.desc': 'Modern and diversified fleet for all your transport needs. Simple and fast online booking.',
        'services.learn_more': 'Learn more',
        
        // BTP Section
        'btp.title': 'Construction',
        'btp.subtitle': 'Our expertise at the service of your most ambitious projects',
        'btp.main_title': 'Major Works & Large-Scale Projects',
        'btp.description': 'Ambition-service establishes itself as a major player in construction thanks to its technical expertise and ability to carry out complex projects. We work on all types of construction sites:',
        'btp.list.item1': 'New construction (residential, commercial, industrial)',
        'btp.list.item2': 'Renovation and rehabilitation',
        'btp.list.item3': 'Public works and infrastructure',
        'btp.list.item4': 'Urban development',
        'btp.list.item5': 'Energy rehabilitation',
        'btp.employees': 'Qualified employees',
        
        // Transit Section
        'transit.title': 'Maritime Transit',
        'transit.subtitle': 'Your logistics partner for international trade',
        'transit.port.title': 'Port Support',
        'transit.port.desc': 'Complete follow-up of your containers from arrival at the port to final delivery.',
        'transit.admin.title': 'Administrative Procedures',
        'transit.admin.desc': 'Management of all customs and regulatory documents for your imports/exports.',
        'transit.storage.title': 'Storage & Logistics',
        'transit.storage.desc': 'Temporary storage and redistribution solutions to optimize your supply chain.',
        'transit.cta.title': 'Need a personalized quote?',
        'transit.cta.desc': 'Our team of experts supports you in your maritime transit projects.',
        'transit.cta.button': 'Learn more',
        
        // Savonnerie Section
        'savonnerie.title': 'Artisanal Soap Making',
        'savonnerie.subtitle': 'High-quality soaps made using traditional methods',
        'savonnerie.main_title': 'The Art of Artisanal Soap',
        'savonnerie.description': 'Our soap factory perpetuates ancestral techniques for making natural soaps. Each product is carefully crafted with first-quality ingredients.',
        
        // Location Section
        'location.title': 'Vehicle Rental',
        'location.subtitle': 'Modern and diversified fleet for all your transport needs',
        'location.vehicle_type': 'Vehicle type',
        'location.vehicle_desc': 'Vehicle description',
        'location.booking.title': 'Online Booking',
        'location.step.vehicle': 'Vehicle',
        'location.step.date': 'Date',
        'location.step.options': 'Options',
        'location.step.confirmation': 'Confirmation',
        'location.form.vehicle_type': 'Vehicle type',
        'location.form.select_vehicle': 'Select a vehicle',
        'location.form.light_vehicle': 'Light vehicle - 35000 FCFA/day',
        'location.form.utility_vehicle': 'Utility vehicle - 50000 FCFA/day',
        'location.form.transport_vehicle': 'Transport vehicle - 120000 FCFA/day',
        'location.form.start_date': 'Start date',
        'location.form.end_date': 'End date',
        'location.form.start_time': 'Start time',
        'location.form.end_time': 'End time',
        'location.form.duration': 'Duration:',
        'location.form.total_price': 'Estimated total price:',
        'location.form.days': 'day(s)',
        'location.form.driver_required': 'Driver required',
        'location.form.driver_no': 'No (Self-drive)',
        'location.form.driver_yes': 'Yes',
        'location.form.pickup_location': 'Pickup location',
        'location.form.pickup_placeholder': '226 Avenue G.G Félix Éboue, Centre ville, Brazzaville, Congo',
        'location.form.customer_name': 'Full name',
        'location.form.customer_email': 'Email',
        'location.form.customer_phone': 'Phone',
        'location.form.summary_title': 'Booking summary',
        'location.form.summary_vehicle': 'Vehicle:',
        'location.form.summary_dates': 'Period:',
        'location.form.summary_driver': 'Driver:',
        'location.form.summary_total': 'Total:',
        'location.form.previous': 'Previous',
        'location.form.next': 'Next',
        'location.form.confirm': 'Confirm booking',
        
        // About Section
        'about.title': 'About Ambition-service',
        'about.subtitle': 'A multi-services company based in Brazzaville, a commitment to excellence',
        'about.history.title': 'Our History',
        'about.history.desc': 'Founded more than 25 years ago, Ambition-service has evolved and diversified its activities while maintaining its commitment to quality and excellence. From our beginnings in construction, we have developed complementary skills that are today our strength in Congo.',
        'about.vision.title': 'Our Vision',
        'about.vision.desc': 'To be the reference partner for all your needs, from construction to logistics, through artisanal products and transport services. A global approach at the service of your success.',
        'about.target.title': 'Our Target',
        'about.target.desc': 'Ambition-service addresses a diverse clientele: individuals, businesses and institutions. We adapt our services to the specific needs of each segment, offering personalized and professional solutions.',
        'about.values.title': 'Our Values',
        'about.values.excellence': 'Excellence:',
        'about.values.excellence.desc': 'We aim for perfection in every project',
        'about.values.innovation': 'Innovation:',
        'about.values.innovation.desc': 'We adopt the latest technologies',
        'about.values.integrity': 'Integrity:',
        'about.values.integrity.desc': 'Transparency and honesty in our relationships',
        'about.values.commitment': 'Commitment:',
        'about.values.commitment.desc': 'Respect for deadlines and commitments',
        'about.leader.title': 'Our Leader',
        'about.leader.name': 'EFFEIND-ZOUROU Caleb',
        'about.leader.desc': 'Director of Ambition-service, Jacques Philippe Loemba brings his expertise and strategic vision to develop the multi-services activities of the company. His leadership ensures excellence and innovation in all our projects.',
        'about.stats.employees': 'Qualified employees',
        'about.stats.satisfied': 'Satisfied clients',
        
        // Contact Section
        'contact.title': 'Contact Us',
        'contact.subtitle': 'Our team is at your disposal to answer all your questions',
        'contact.address.title': 'Address',
        'contact.address.desc': '226 Avenue G.G Félix Éboue<br>Centre ville, Brazzaville, Congo',
        'contact.phone.title': 'Phone',
        'contact.phone.desc': '+242 XX XX XX XX',
        'contact.email.title': 'Email',
        'contact.email.desc': 'jacquesloemba@outlook.fr',
        'contact.hours.title': 'Hours',
        'contact.hours.desc': 'Mon - Fri: 8:00 AM - 6:00 PM',
        'contact.form.title': 'Request a quote',
        'contact.form.first_name': 'First name',
        'contact.form.last_name': 'Last name',
        'contact.form.email': 'Email',
        'contact.form.phone': 'Phone',
        'contact.form.service': 'Service concerned',
        'contact.form.select_service': 'Select a service',
        'contact.form.message': 'Message',
        'contact.form.submit': 'Send request',
        
        // Footer
        'footer.description': 'Multi-services company based in Brazzaville, specialized in construction, maritime transit, artisanal soap making and vehicle rental.',
        'footer.services.title': 'Services',
        'footer.links.title': 'Useful links',
        'footer.contact.title': 'Contact',
        'footer.copyright': '© 2025 Ambition-service. All rights reserved.',
        
        // Common
        'common.required_field': 'This field is required',
        'common.invalid_email': 'Please enter a valid email address',
        'common.invalid_phone': 'Please enter a valid phone number',
        'common.success_message': 'Your message has been sent successfully!',
        'common.error_message': 'An error occurred. Please try again.',
        'common.loading': 'Loading...'
    }
};

// Current language
let currentLanguage = localStorage.getItem('language') || 'fr';

// Language functions
function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    updateLanguage();
    updateLanguageButtons();
}

function updateLanguage() {
    const elements = document.querySelectorAll('[data-lang]');
    elements.forEach(element => {
        const key = element.getAttribute('data-lang');
        if (translations[currentLanguage] && translations[currentLanguage][key]) {
            if (element.tagName === 'TITLE') {
                element.textContent = translations[currentLanguage][key];
            } else if (element.tagName === 'META') {
                element.setAttribute('content', translations[currentLanguage][key]);
            } else {
                element.textContent = translations[currentLanguage][key];
            }
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = currentLanguage;
}

function updateLanguageButtons() {
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === currentLanguage) {
            btn.classList.add('active');
        }
    });
}

function initLanguage() {
    // Add event listeners to language buttons
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
    
    // Initialize language
    updateLanguage();
    updateLanguageButtons();
}

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initLanguage();
    initNavigation();
    initHeroSlider();
    initSmoothScrolling();
    initForms();
    initAnimations();
    initMobileMenu();
    initBookingSystem();
    // initAppointmentSystem(); // Désactivé - pas d'interface
    initDateInputs();
    initActionButtons();
    initScrollToTop();
    initScrollProgress();
    initEnhancedAnimations();
    initFormValidation();
    initAccessibility();
});

// Navigation functionality
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    const header = document.querySelector('.header');
    
    // Update active nav link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
        
        // Add scrolled class to header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Handle dropdown links
    const dropdownLinks = document.querySelectorAll('.dropdown-menu a');
    dropdownLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Hero slider functionality
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Remove active class from all slides and indicators
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Add active class to current slide and indicator
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        
        currentSlide = index;
    }

    function nextSlide() {
        const nextIndex = (currentSlide + 1) % slides.length;
        showSlide(nextIndex);
    }

    function startSlider() {
        slideInterval = setInterval(nextSlide, 4000);
    }

    function stopSlider() {
        clearInterval(slideInterval);
    }

    // Add click events to indicators
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            stopSlider();
            startSlider();
        });
    });

    // Pause slider on hover
    const heroSlider = document.querySelector('.hero-slider');
    if (heroSlider) {
        heroSlider.addEventListener('mouseenter', stopSlider);
        heroSlider.addEventListener('mouseleave', startSlider);
    }

    // Start the slider
    startSlider();
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Form handling
function initForms() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactForm(this);
        });
    }

    // Reservation form
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleReservationForm(this);
        });
    }
}

// Handle contact form submission
function handleContactForm(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.firstName || !data.lastName || !data.email || !data.message) {
        showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('Veuillez entrer une adresse email valide.', 'error');
        return;
    }

    // Phone validation (if provided)
    if (data.phone) {
        const phoneRegex = /^[0-9+\-\s()]+$/;
        if (!phoneRegex.test(data.phone)) {
            showNotification('Veuillez entrer un numéro de téléphone valide.', 'error');
            return;
        }
    }

    // Désactiver le bouton pendant l'envoi
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Envoi en cours...';

    // Ajouter le type de formulaire
    data.formType = 'contact';

    // Envoyer les données au serveur
    fetch('send-email.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
        
        if (result.success) {
            showNotification(result.message || 'Votre message a été envoyé avec succès ! Nous vous contacterons bientôt.', 'success');
            form.reset();
        } else {
            showNotification(result.message || 'Une erreur est survenue. Veuillez réessayer.', 'error');
        }
    })
    .catch(error => {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
        console.error('Erreur:', error);
        showNotification('Une erreur est survenue lors de l\'envoi. Veuillez réessayer ou nous contacter directement à jacquesloemba@outlook.fr', 'error');
    });
}

// Handle reservation form submission
function handleReservationForm(form) {
    // Get form data from the multi-step form
    const vehicleType = document.getElementById('vehicleType').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const startTime = document.getElementById('startTime').value;
    const endTime = document.getElementById('endTime').value;
    const driver = document.querySelector('input[name="driver"]:checked')?.value || 'no';
    const pickupLocation = document.getElementById('pickupLocation').value;
    const specialRequests = document.getElementById('specialRequests') ? document.getElementById('specialRequests').value : '';
    const customerName = document.getElementById('customerName').value;
    const customerEmail = document.getElementById('customerEmail').value;
    const customerPhone = document.getElementById('customerPhone').value;
    
    // Basic validation
    if (!vehicleType || !startDate || !endDate || !customerName || !customerEmail || !customerPhone) {
        showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
        return;
    }

    // Date validation
    const start = new Date(startDate);
    const end = new Date(endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start < today) {
        showNotification('La date de début ne peut pas être dans le passé.', 'error');
        return;
    }

    if (end <= start) {
        showNotification('La date de fin doit être postérieure à la date de début.', 'error');
        return;
    }

    // Calculate duration and price
    const duration = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
    const vehicleTypeSelect = document.getElementById('vehicleType');
    const selectedOption = vehicleTypeSelect.options[vehicleTypeSelect.selectedIndex];
    const pricePerDay = parseInt(selectedOption.dataset.price);
    const driverCost = driver === 'yes' ? 20000 : 0;
    const totalPrice = duration * (pricePerDay + driverCost);
    
    // Désactiver le bouton pendant l'envoi
    const submitButton = document.getElementById('submitBtn');
    const originalButtonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Envoi en cours...';
    
    // Préparer les données à envoyer
    const reservationData = {
        formType: 'reservation',
        customerName: customerName,
        customerEmail: customerEmail,
        customerPhone: customerPhone,
        vehicleType: vehicleType,
        startDate: startDate,
        endDate: endDate,
        startTime: startTime,
        endTime: endTime,
        driver: driver,
        pickupLocation: pickupLocation,
        totalPrice: totalPrice
    };
    
    // Envoyer les données au serveur
    fetch('send-email.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(reservationData)
    })
    .then(response => response.json())
    .then(result => {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
        
        if (result.success) {
            showNotification(result.message || `Réservation confirmée ! Véhicule: ${selectedOption.textContent}, Durée: ${duration} jour(s), Total: ${totalPrice.toLocaleString()} FCFA. Nous vous contacterons pour finaliser.`, 'success');
            
            // Reset form
            form.reset();
            
            // Reset booking steps
            const steps = document.querySelectorAll('.step');
            const formSteps = document.querySelectorAll('.form-step');
            steps.forEach((step, index) => {
                step.classList.toggle('active', index === 0);
            });
            formSteps.forEach((step, index) => {
                step.classList.toggle('active', index === 0);
            });
            
            // Reset navigation buttons
            document.getElementById('prevBtn').style.display = 'none';
            document.getElementById('nextBtn').style.display = 'inline-block';
            document.getElementById('submitBtn').style.display = 'none';
        } else {
            showNotification(result.message || 'Une erreur est survenue. Veuillez réessayer.', 'error');
        }
    })
    .catch(error => {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
        console.error('Erreur:', error);
        showNotification('Une erreur est survenue lors de l\'envoi. Veuillez réessayer ou nous contacter directement à jacquesloemba@outlook.fr', 'error');
    });
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;

    // Add to page
    document.body.appendChild(notification);

    // Add close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    });

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Mobile menu functionality
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

// Scroll animations
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .btp-text, .transit-services, .savonnerie-features, .vehicle-card, .about-text, .contact-item');
    animateElements.forEach(el => observer.observe(el));
}

// Utility functions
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

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }

    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
    }

    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: auto;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .hamburger.active .bar:nth-child(2) {
        opacity: 0;
    }

    .hamburger.active .bar:nth-child(1) {
        transform: translateY(8px) rotate(45deg);
    }

    .hamburger.active .bar:nth-child(3) {
        transform: translateY(-8px) rotate(-45deg);
    }
`;
document.head.appendChild(style);

// Service cards hover effects
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Gallery hover effects
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const overlay = this.querySelector('.gallery-overlay');
            if (overlay) {
                overlay.style.transform = 'translateY(0)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const overlay = this.querySelector('.gallery-overlay');
            if (overlay) {
                overlay.style.transform = 'translateY(100%)';
            }
        });
    });
});

// Form validation enhancements
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    });
});

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.getAttribute('name') || field.id;
    
    // Remove existing error
    clearFieldError(field);
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'Ce champ est obligatoire');
        return false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Veuillez entrer une adresse email valide');
            return false;
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[0-9+\-\s()]+$/;
        if (!phoneRegex.test(value)) {
            showFieldError(field, 'Veuillez entrer un numéro de téléphone valide');
            return false;
        }
    }
    
    return true;
}

function showFieldError(field, message) {
    field.style.borderColor = '#ef4444';
    
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.cssText = 'color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem;';
    
    field.parentNode.appendChild(errorElement);
}

function clearFieldError(field) {
    field.style.borderColor = '#e9ecef';
    
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

// Booking System
function initBookingSystem() {
    const form = document.getElementById('reservationForm');
    if (!form) return;

    const steps = document.querySelectorAll('.step');
    const formSteps = document.querySelectorAll('.form-step');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const submitBtn = document.getElementById('submitBtn');
    let currentStep = 1;

    // Vehicle data
    const vehicleData = {
        light: {
            capacity: '4-5 personnes',
            fuel: 'Essence',
            transmission: 'Manuelle/Automatique',
            equipment: 'Climatisation, Radio, Airbags'
        },
        utility: {
            capacity: '2-3 personnes + marchandises',
            fuel: 'Diesel',
            transmission: 'Manuelle',
            equipment: 'Hayon, Éclairage LED, GPS'
        },
        transport: {
            capacity: '8-50 personnes',
            fuel: 'Diesel',
            transmission: 'Manuelle',
            equipment: 'Climatisation, Sièges confortables, WiFi'
        }
    };

    // Next button
    nextBtn.addEventListener('click', () => {
        if (validateCurrentStep()) {
            if (currentStep < 4) {
                currentStep++;
                updateSteps();
                updateSummary();
            }
        }
    });

    // Previous button
    prevBtn.addEventListener('click', () => {
        if (currentStep > 1) {
            currentStep--;
            updateSteps();
        }
    });

    // Vehicle type change
    const vehicleType = document.getElementById('vehicleType');
    vehicleType.addEventListener('change', (e) => {
        const selectedType = e.target.value;
        const details = document.getElementById('vehicleDetails');
        
        if (selectedType && vehicleData[selectedType]) {
            const data = vehicleData[selectedType];
            if (document.getElementById('capacity')) {
                document.getElementById('capacity').textContent = data.capacity;
            }
            if (document.getElementById('fuel')) {
                document.getElementById('fuel').textContent = data.fuel;
            }
            if (document.getElementById('transmission')) {
                document.getElementById('transmission').textContent = data.transmission;
            }
            if (document.getElementById('equipment')) {
                document.getElementById('equipment').textContent = data.equipment;
            }
            if (details) {
                details.style.display = 'block';
            }
        } else {
            if (details) {
                details.style.display = 'none';
            }
        }
        
        // Recalculate price when vehicle type changes
        calculateDuration();
    });

    // Date change
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    const driverInputs = document.querySelectorAll('input[name="driver"]');
    
    [startDate, endDate].forEach(input => {
        if (input) {
            input.addEventListener('change', calculateDuration);
        }
    });
    
    driverInputs.forEach(input => {
        input.addEventListener('change', calculateDuration);
    });

    function calculateDuration() {
        if (startDate.value && endDate.value) {
            const start = new Date(startDate.value);
            const end = new Date(endDate.value);
            const duration = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
            
            if (duration > 0) {
                document.getElementById('duration').textContent = duration;
                
                const vehicleType = document.getElementById('vehicleType');
                const selectedOption = vehicleType.options[vehicleType.selectedIndex];
                const pricePerDay = selectedOption ? parseInt(selectedOption.dataset.price) : 0;
                const driverCost = document.querySelector('input[name="driver"]:checked')?.value === 'yes' ? 20000 : 0;
                const totalPrice = duration * (pricePerDay + driverCost);
                
                document.getElementById('totalPrice').textContent = totalPrice.toLocaleString();
                document.getElementById('summaryTotal').textContent = totalPrice.toLocaleString();
            }
        }
    }

    function updateSteps() {
        steps.forEach((step, index) => {
            step.classList.toggle('active', index + 1 === currentStep);
        });

        formSteps.forEach((step, index) => {
            step.classList.toggle('active', index + 1 === currentStep);
        });

        prevBtn.style.display = currentStep > 1 ? 'inline-block' : 'none';
        nextBtn.style.display = currentStep < 4 ? 'inline-block' : 'none';
        submitBtn.style.display = currentStep === 4 ? 'inline-block' : 'none';
    }

    function updateSummary() {
        const vehicleType = document.getElementById('vehicleType');
        const selectedOption = vehicleType.options[vehicleType.selectedIndex];
        const driverChecked = document.querySelector('input[name="driver"]:checked');
        const driverValue = driverChecked ? driverChecked.value : 'no';
        const startDate = document.getElementById('startDate');
        const endDate = document.getElementById('endDate');

        document.getElementById('summaryVehicle').textContent = selectedOption ? selectedOption.textContent : '-';
        document.getElementById('summaryDates').textContent = 
            startDate.value && endDate.value ? 
            `${startDate.value} au ${endDate.value}` : '-';
        document.getElementById('summaryDriver').textContent = 
            driverValue === 'yes' ? 'Oui (+20000 FCFA/jour)' : 'Non (Conduite personnelle)';
        
        calculateDuration();
    }

    function validateCurrentStep() {
        const currentFormStep = document.querySelector(`.form-step[data-step="${currentStep}"]`);
        if (!currentFormStep) return true;
        
        const requiredFields = currentFormStep.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                showFieldError(field, 'Ce champ est obligatoire');
                isValid = false;
            } else {
                clearFieldError(field);
                
                // Additional validation for specific fields
                if (field.type === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(field.value)) {
                        showFieldError(field, 'Veuillez entrer une adresse email valide');
                        isValid = false;
                    }
                }
            }
        });

        return isValid;
    }

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateCurrentStep()) {
            handleReservationForm(form);
        }
    });
}


// Appointment System
function initAppointmentSystem() {
    const appointmentForm = document.getElementById('appointmentForm');
    if (!appointmentForm) return;

    appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleAppointmentSubmission(appointmentForm);
    });
}

function handleAppointmentSubmission(form) {
    const appointmentName = document.getElementById('appointmentName').value;
    const appointmentEmail = document.getElementById('appointmentEmail').value;
    const appointmentPhone = document.getElementById('appointmentPhone').value;
    const appointmentType = document.getElementById('appointmentType').value;
    const appointmentDate = document.getElementById('appointmentDate').value;
    const appointmentTime = document.getElementById('appointmentTime').value;
    const appointmentMessage = document.getElementById('appointmentMessage').value;
    
    if (!appointmentName || !appointmentEmail || !appointmentPhone || 
        !appointmentType || !appointmentDate || !appointmentTime) {
        showNotification('Veuillez remplir tous les champs obligatoires.', 'error');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(appointmentEmail)) {
        showNotification('Veuillez entrer une adresse email valide.', 'error');
        return;
    }

    // Date validation
    const appointmentDateObj = new Date(appointmentDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (appointmentDateObj < today) {
        showNotification('La date de rendez-vous ne peut pas être dans le passé.', 'error');
        return;
    }

    // Get appointment type name
    const typeNames = {
        'consultation': 'Consultation personnalisée',
        'commande-gros': 'Commande en gros',
        'visite-atelier': 'Visite de l\'atelier',
        'formation': 'Formation savonnerie'
    };

    // Simulate appointment booking
    showNotification(`Rendez-vous confirmé ! ${typeNames[appointmentType]} le ${appointmentDate} à ${appointmentTime}. Nous vous contacterons pour finaliser.`, 'success');
    form.reset();
    closeAppointmentModal();
}

// Modal functions
function openAppointmentModal() {
    const modal = document.getElementById('appointmentModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeAppointmentModal() {
    const modal = document.getElementById('appointmentModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('appointmentModal');
    if (e.target === modal) {
        closeAppointmentModal();
    }
});

// Initialize date inputs
function initDateInputs() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    const appointmentDateInput = document.getElementById('appointmentDate');
    
    if (startDateInput) {
        startDateInput.min = today.toISOString().split('T')[0];
    }
    
    if (endDateInput) {
        endDateInput.min = tomorrow.toISOString().split('T')[0];
    }
    
    if (appointmentDateInput) {
        appointmentDateInput.min = today.toISOString().split('T')[0];
    }
    
    // Update end date minimum when start date changes
    if (startDateInput && endDateInput) {
        startDateInput.addEventListener('change', function() {
            if (this.value) {
                const startDate = new Date(this.value);
                const nextDay = new Date(startDate);
                nextDay.setDate(nextDay.getDate() + 1);
                endDateInput.min = nextDay.toISOString().split('T')[0];
                
                // Clear end date if it's before the new minimum
                if (endDateInput.value && new Date(endDateInput.value) <= startDate) {
                    endDateInput.value = '';
                }
            }
        });
    }
}

// Initialize action buttons
function initActionButtons() {
    // Handle "Découvrir nos réalisations" button
    const discoverBtn = document.querySelector('a[href="#btp"]');
    if (discoverBtn) {
        discoverBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const btpSection = document.getElementById('btp');
            if (btpSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = btpSection.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Handle "Demander un devis" button
    const quoteBtn = document.querySelector('a[href="#contact"]');
    if (quoteBtn) {
        quoteBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = contactSection.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Handle service links
    const serviceLinks = document.querySelectorAll('.service-link');
    serviceLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll to top button
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (!scrollToTopBtn) return;

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    // Scroll to top on click
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Scroll progress indicator
function initScrollProgress() {
    const scrollProgress = document.getElementById('scrollProgress');
    if (!scrollProgress) return;

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        scrollProgress.style.width = scrolled + '%';
    });
}

// Enhanced scroll animations
function initEnhancedAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered animation delay
                setTimeout(() => {
                    entry.target.classList.add('fade-in-up');
                    entry.target.style.opacity = '1';
                }, index * 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    const elementsToAnimate = document.querySelectorAll(
        'section, .service-card, .btp-text, .transit-services, .savonnerie-gallery, .about-text, .contact-item, .stat-card, .gallery-item, .gallery-card'
    );

    elementsToAnimate.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// Enhanced form validation with real-time feedback
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            // Real-time validation on input
            input.addEventListener('input', function() {
                validateFieldRealTime(this);
            });
            
            // Validation on blur
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            // Clear error on focus
            input.addEventListener('focus', function() {
                clearFieldError(this);
                this.classList.remove('error');
            });
        });
    });
}

function validateFieldRealTime(field) {
    const value = field.value.trim();
    
    // Remove existing error styling
    field.classList.remove('error', 'valid');
    clearFieldError(field);
    
    // Skip validation if field is empty (unless required)
    if (!value && !field.hasAttribute('required')) {
        return true;
    }
    
    // Validate based on field type
    let isValid = true;
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
    } else if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isValid = emailRegex.test(value);
    } else if (field.type === 'tel' && value) {
        const phoneRegex = /^[0-9+\-\s()]+$/;
        isValid = phoneRegex.test(value);
    }
    
    // Add visual feedback
    if (value && isValid) {
        field.classList.add('valid');
    } else if (!isValid && value) {
        field.classList.add('error');
    }
    
    return isValid;
}

// Accessibility improvements
function initAccessibility() {
    // Add skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#accueil';
    skipLink.className = 'skip-to-content';
    skipLink.textContent = 'Aller au contenu principal';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: #1e40af;
        color: white;
        padding: 8px 16px;
        text-decoration: none;
        z-index: 10000;
        border-radius: 0 0 4px 0;
    `;
    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Improve keyboard navigation
    const interactiveElements = document.querySelectorAll('a, button, input, select, textarea');
    interactiveElements.forEach(el => {
        el.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && this.tagName === 'A') {
                this.click();
            }
        });
    });
    
    // Add ARIA labels where missing
    const buttons = document.querySelectorAll('button:not([aria-label])');
    buttons.forEach(btn => {
        if (!btn.textContent.trim() && !btn.querySelector('i')) {
            btn.setAttribute('aria-label', 'Bouton');
        }
    });
    
    // Improve focus visibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
}
