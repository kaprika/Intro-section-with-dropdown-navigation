const featuresButton = document.querySelector('.features-btn');
const featuresMenu = document.querySelector('.features-menu');
const arrowFeatures = document.querySelector('.features-btn .arrow');

featuresButton.addEventListener('click', () => {
    featuresMenu.classList.toggle('open');

    const isOpen = featuresMenu.classList.contains('open');

    arrowFeatures.src = isOpen ? '../../assets/images/icon-arrow-up.svg' : '../../assets/images/icon-arrow-down.svg';
});

const companyButton = document.querySelector('.company-btn');
const companyMenu = document.querySelector('.company-menu');
const arrowCompany = document.querySelector('.company-btn .arrow');

companyButton.addEventListener('click', () => {
    companyMenu.classList.toggle('open');

    const isOpen = companyMenu.classList.contains('open');

    arrowCompany.src = isOpen ? '../../assets/images/icon-arrow-up.svg' : '../../assets/images/icon-arrow-down.svg';
});

function closeAll() {
    featuresMenu.classList.remove('open');
    companyMenu.classList.remove('open');

    arrowFeatures.src = '../../assets/images/icon-arrow-down.svg';
    arrowCompany.src = '../../assets/images/icon-arrow-down.svg';
};

const navigation = document.querySelector('.navigation');
document.addEventListener('click', (event) => {
    if (!event.target.closest('.navigation')) {
        closeAll();
    }
});

const menuButton = document.querySelector('.menu');
const mobileMenu = document.querySelector('.mobile-menu');
const overlay = document.querySelector('.overlay');

menuButton.addEventListener('click', (event) => {
    mobileMenu.classList.add('open');
    overlay.classList.add('open');
});

const closeButton = document.querySelector('.close-menu');

function closeMobileMenu() {
    mobileMenu.classList.remove('open');
    overlay.classList.remove('open');
}

closeButton.addEventListener('click', closeMobileMenu);

overlay.addEventListener('click', closeMobileMenu);

const mobileFeaturesButton = document.querySelector('.mobile-navigation__features-btn');
const mobileFeaturesMenu = document.querySelector('.mobile-features-menu');
const mobileArrowFeatures = document.querySelector('.mobile-navigation__features-btn .arrow');

mobileFeaturesButton.addEventListener('click', () => {
    mobileFeaturesMenu.classList.toggle('open');

    const isOpen = mobileFeaturesMenu.classList.contains('open');

    mobileArrowFeatures.src = isOpen ? '../../assets/images/icon-arrow-up.svg' : '../../assets/images/icon-arrow-down.svg';
});

const mobileCompanyButton = document.querySelector('.mobile-navigation__company-btn');
const mobileCompanyMenu = document.querySelector('.mobile-company-menu');
const mobileArrowCompany = document.querySelector('.mobile-navigation__company-btn .arrow');

mobileCompanyButton.addEventListener('click', () => {
    mobileCompanyMenu.classList.toggle('open');

    const isOpen = mobileCompanyMenu.classList.contains('open');

    mobileArrowCompany.src = isOpen ? '../../assets/images/icon-arrow-up.svg' : '../../assets/images/icon-arrow-down.svg';
});




