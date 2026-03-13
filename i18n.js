// NightHunter Pro - Internationalization (i18n)
const translations = {
    en: {
        'nav.home': 'Home',
        'nav.products': 'Products',
        'nav.about': 'About Us',
        'nav.software': 'Software',
        'nav.news': 'News',
        'nav.contact': 'Contact',
        'hero.badge': 'NEW RELEASE 2026',
        'hero.title1': 'Precision in Darkness',
        'hero.title2': 'Excellence in Every Shot',
        'stats.experience': 'Years Experience',
        'stats.products': 'Products Sold',
        'stats.countries': 'Countries',
        'featured.tag': 'Featured',
        'featured.title': 'Latest Products',
        'categories.title': 'Our Product Range',
        'cta.title': 'Ready to Elevate Your Hunting Experience?',
        'cta.contact': 'Contact Us'
    },
    zh: {
        'nav.home': '首页',
        'nav.products': '产品中心',
        'nav.about': '关于我们',
        'nav.software': '软件下载',
        'nav.news': '新闻动态',
        'nav.contact': '联系我们',
        'hero.badge': '2026 新品发布',
        'hero.title1': '精准夜视',
        'hero.title2': '卓越品质',
        'stats.experience': '年行业经验',
        'stats.products': '产品销量',
        'stats.countries': '出口国家',
        'featured.tag': '精选',
        'featured.title': '最新产品',
        'categories.title': '产品系列',
        'cta.title': '准备好提升您的狩猎体验了吗？',
        'cta.contact': '联系我们'
    },
    ru: {
        'nav.home': 'Главная',
        'nav.products': 'Продукция',
        'nav.about': 'О нас'
    },
    es: {
        'nav.home': 'Inicio',
        'nav.products': 'Productos',
        'nav.about': 'Nosotros'
    }
};

let currentLanguage = 'en';

function t(key) {
    return translations[currentLanguage][key] || translations['en'][key] || key;
}

function switchLanguage(lang) {
    currentLanguage = lang;
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === lang) btn.classList.add('active');
    });
    localStorage.setItem('nighthunter-lang', lang);
    document.documentElement.lang = lang;
}

function initLanguage() {
    const savedLang = localStorage.getItem('nighthunter-lang');
    if (savedLang && translations[savedLang]) currentLanguage = savedLang;
    else {
        const browserLang = navigator.language.split('-')[0];
        if (translations[browserLang]) currentLanguage = browserLang;
    }
    switchLanguage(currentLanguage);
}

document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => switchLanguage(btn.dataset.lang));
});

document.addEventListener('DOMContentLoaded', initLanguage);
window.t = t;
window.switchLanguage = switchLanguage;