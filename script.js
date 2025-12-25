/* ============================================
   ДАННЫЕ СПЕЦИАЛИСТОВ
   ============================================ */

const specialists = [
    {
        id: 0,
        name: 'Айгуль Осмонова',
        role: 'Главный бухгалтер',
        avatar: 'А.О.',
        experience: '8 лет опыта в бухгалтерском учёте',
        education: 'Кыргызский экономический университет, степень магистра по бухгалтерии',
        specialization: [
            'Бухгалтерский учёт',
            'Налоговое планирование',
            'Финансовая отчётность',
            'Аудит',
            'МСФО'
        ],
        portfolio: [
            'АО "Фрунзе Групп"',
            'ООО "Кайрат Продукт"',
            'ТОО "Бизнес Плюс"',
            'Группа компаний "Арт"'
        ],
        services: [
            'Ведение бухгалтерии',
            'Налоговая отчётность',
            'Консультирование',
            'Аудит',
            'Финплан'
        ],
        email: 'aigul.osmonova@taxcalc.kg',
        phone: '+996 (555) 123-45-67',
        price: '15 000 сом/мес'
    },
    {
        id: 1,
        name: 'Руслан Токтогулов',
        role: 'Налоговый консультант',
        avatar: 'Р.Т.',
        experience: '5 лет специализации на налоговом консультировании',
        education: 'Международный университет Кыргызстана, факультет права',
        specialization: [
            'Налоговое право',
            'Оптимизация налогов',
            'ИП и ИП на патенте',
            'Таможенное право',
            'Судебные споры'
        ],
        portfolio: [
            'ИП "Риал Бизнес"',
            'СП "Кыргыз Трейд"',
            'ИП "Азия Техно"',
            'Сеть магазинов "Умут"'
        ],
        services: [
            'Налоговое консультирование',
            'Представление в налоговых органах',
            'Оптимизация структуры',
            'Анализ налоговых рисков',
            'Помощь в проверках'
        ],
        email: 'ruslan.toktogulov@taxcalc.kg',
        phone: '+996 (777) 234-56-78',
        price: '12 000 сом/мес'
    },
    {
        id: 2,
        name: 'Эльмира Жумабаева',
        role: 'Бухгалтер ИП',
        avatar: 'Э.Ж.',
        experience: '6 лет работы с индивидуальными предпринимателями',
        education: 'Бишкекский финансово-хозяйственный колледж',
        specialization: [
            'Бухгалтерия ИП',
            'Кассовое обслуживание',
            'Управленческая отчётность',
            '1С: Бухгалтерия',
            'Расчетный лист'
        ],
        portfolio: [
            'ИП "Мобильный ремонт"',
            'ИП "Красота и стиль"',
            'ИП "Авто сервис"',
            'ИП "Кафе у дома"'
        ],
        services: [
            'Ведение бухгалтерии ИП',
            'Кассовое обслуживание',
            'Расчёт зарплаты',
            '1С консультирование',
            'Подготовка документов'
        ],
        email: 'elmira.jumabayeva@taxcalc.kg',
        phone: '+996 (312) 987-65-43',
        price: '10 000 сом/мес'
    },
    {
        id: 3,
        name: 'Махаббат Абакова',
        role: 'Аудитор',
        avatar: 'М.А.',
        experience: '10 лет опыта аудиторской деятельности',
        education: 'Санкт-Петербургский государственный университет экономики и финансов',
        specialization: [
            'Внутренний аудит',
            'Финансовый аудит',
            'Соответствие правилам',
            'Анализ рисков',
            'Системы контроля'
        ],
        portfolio: [
            'ПАО "Элеус"',
            'БАО "Национальный банк"',
            'ООО "Глобал Энергия"',
            'АО "Кыргызский рынок"'
        ],
        services: [
            'Финансовый аудит',
            'Аудит соответствия',
            'Консультирование по аудиту',
            'Анализ слабых мест',
            'Отчёты для инвесторов'
        ],
        email: 'mahabbat.abakova@taxcalc.kg',
        phone: '+996 (551) 345-67-89',
        price: '18 000 сом/мес'
    },
    {
        id: 4,
        name: 'Нурзат Кадырбаев',
        role: 'Финансовый консультант',
        avatar: 'Н.К.',
        experience: '7 лет консультирования по финансовым вопросам',
        education: 'Кыргызский технический университет им. И.Раззакова, MBA',
        specialization: [
            'Финансовое планирование',
            'Инвестиционный анализ',
            'Бюджетирование',
            'Управление денежными потоками',
            'Финансовая стратегия'
        ],
        portfolio: [
            'ООО "Риск Менеджмент"',
            'АО "Технолидер"',
            'ИП "Инвест Партнер"',
            'Группа компаний "Успех"'
        ],
        services: [
            'Финплан и бюджет',
            'Инвестпроекты',
            'Анализ финансов',
            'Стратегическое планирование',
            'Привлечение инвестиций'
        ],
        email: 'nurzat.kadyrbaev@taxcalc.kg',
        phone: '+996 (701) 567-89-01',
        price: '14 000 сом/мес'
    }
];

/* ============================================
   ИНИЦИАЛИЗАЦИЯ
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initCalculator();
    initFAQ();
    initMobileMenu();
    initContactForm();
});

/* ============================================
   НАВИГАЦИЯ (SPA)
   ============================================ */

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            navigateTo(sectionId);
            
            // Закрыть мобильное меню
            document.body.classList.remove('menu-open');
            const menu = document.querySelector('.nav-menu');
            if (menu) menu.classList.remove('active');
        });
    });
}

function navigateTo(sectionId) {
    // Скрыть все секции
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Показать нужную секцию
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Прокрутить к секции с отступом
        setTimeout(() => {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
    }

    // Обновить активный пункт навигации
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        }
    });
}

/* ============================================
   МОБИЛЬНОЕ МЕНЮ
   ============================================ */

function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            document.body.classList.toggle('menu-open');
            navMenu.classList.toggle('active');
        });
    }
}

/* ============================================
   КАЛЬКУЛЯТОР
   ============================================ */

function initCalculator() {
    const incomeInput = document.getElementById('income');
    const taxpayerSelect = document.getElementById('taxpayer-type');
    const periodSelect = document.getElementById('period');
    
    // Автоматически рассчитывать при изменении
    incomeInput.addEventListener('input', calculateTax);
    taxpayerSelect.addEventListener('change', calculateTax);
    periodSelect.addEventListener('change', calculateTax);
    
    // Первичный расчёт
    calculateTax();
}

function calculateTax() {
    const incomeInput = document.getElementById('income');
    const taxpayerType = document.getElementById('taxpayer-type').value;
    const period = document.getElementById('period').value;
    
    let monthlyIncome = parseFloat(incomeInput.value) || 0;
    
    // Определить налоговую ставку
    let taxRate = 0.10; // По умолчанию физлицо 10%
    
    switch(taxpayerType) {
        case 'individual':
            taxRate = 0.10; // Физическое лицо 10%
            break;
        case 'ip-patent':
            taxRate = 0.05; // ИП патент 5%
            break;
        case 'ip-unified':
            taxRate = 0.06; // ИП единый налог 6%
            break;
    }
    
    // Рассчитать налог
    let taxAmount = monthlyIncome * taxRate;
    let netIncome = monthlyIncome - taxAmount;
    
    // Если период = год, умножить на 12
    if (period === 'year') {
        monthlyIncome *= 12;
        taxAmount *= 12;
        netIncome *= 12;
    }
    
    // Обновить результаты
    document.getElementById('gross-income').textContent = formatNumber(monthlyIncome);
    document.getElementById('tax-amount').textContent = formatNumber(taxAmount);
    document.getElementById('net-income').textContent = formatNumber(netIncome);
    document.getElementById('tax-rate').textContent = (taxRate * 100).toFixed(0) + '%';
    
    // Обновить диаграмму
    const pie = document.getElementById('pie');
    if (pie) {
        pie.style.setProperty('--percentage', (taxRate * 100).toFixed(0));
    }
}

function formatNumber(num) {
    return Math.round(num).toLocaleString('ru-RU');
}

/* ============================================
   СПЕЦИАЛИСТЫ (МОДАЛ)
   ============================================ */

function openSpecialist(id) {
    const specialist = specialists[id];
    const modal = document.getElementById('specialist-modal');
    
    // Заполнить данные в модал
    document.getElementById('modal-avatar').textContent = specialist.avatar;
    document.getElementById('modal-name').textContent = specialist.name;
    document.getElementById('modal-role').textContent = specialist.role;
    document.getElementById('modal-experience').textContent = specialist.experience;
    document.getElementById('modal-education').textContent = specialist.education;
    
    // Специализация
    const specList = document.getElementById('modal-specialization');
    specList.innerHTML = '';
    specialist.specialization.forEach(spec => {
        const li = document.createElement('li');
        li.textContent = spec;
        specList.appendChild(li);
    });
    
    // Портфолио
    const portfolioDiv = document.getElementById('modal-portfolio');
    portfolioDiv.innerHTML = '';
    specialist.portfolio.forEach(company => {
        const span = document.createElement('span');
        span.textContent = company;
        portfolioDiv.appendChild(span);
    });
    
    // Услуги
    const servicesDiv = document.getElementById('modal-services');
    servicesDiv.innerHTML = '';
    specialist.services.forEach(service => {
        const span = document.createElement('span');
        span.textContent = service;
        servicesDiv.appendChild(span);
    });
    
    // Контакты
    document.getElementById('modal-email').textContent = specialist.email;
    document.getElementById('modal-phone').textContent = specialist.phone;
    
    // Показать модал
    modal.classList.add('active');
}

function closeSpecialist() {
    const modal = document.getElementById('specialist-modal');
    modal.classList.remove('active');
}

function hireSpecialist() {
    const modal = document.getElementById('specialist-modal');
    const name = document.getElementById('modal-name').textContent;
    
    showSuccessMessage(`Запрос на найм отправлен ${name}! Мы свяжемся с вами в течение 2 часов.`);
    modal.classList.remove('active');
}

// Закрыть модал при клике вне его
document.addEventListener('click', (e) => {
    const modal = document.getElementById('specialist-modal');
    if (e.target === modal) {
        closeSpecialist();
    }
});

/* ============================================
   FAQ (АККОРДЕОН)
   ============================================ */

function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach((item, index) => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            toggleFAQ(index);
        });
    });
}

function toggleFAQ(index) {
    const faqItems = document.querySelectorAll('.faq-item');
    const targetItem = faqItems[index];
    
    // Закрыть все остальные
    faqItems.forEach((item, i) => {
        if (i !== index) {
            item.classList.remove('active');
        }
    });
    
    // Переключить текущий
    targetItem.classList.toggle('active');
}

/* ============================================
   ФОРМА КОНТАКТОВ
   ============================================ */

function initContactForm() {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', submitContact);
    }
}

function submitContact(event) {
    event.preventDefault();
    
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const phone = document.getElementById('contact-phone').value;
    const message = document.getElementById('contact-message').value;
    
    // Проверка данных
    if (!name || !email || !message) {
        alert('Пожалуйста, заполните все обязательные поля');
        return;
    }
    
    // Имитация отправки (в реальности отправить на сервер)
    console.log('Сообщение отправлено:', {
        name,
        email,
        phone,
        message,
        timestamp: new Date().toLocaleString('ru-RU')
    });
    
    // Показать успешное сообщение
    showSuccessMessage(`✓ Спасибо, ${name}! Мы получили ваше сообщение и ответим в течение 2 часов.`);
    
    // Очистить форму
    document.getElementById('contact-name').value = '';
    document.getElementById('contact-email').value = '';
    document.getElementById('contact-phone').value = '';
    document.getElementById('contact-message').value = '';
}

/* ============================================
   УСПЕШНОЕ СООБЩЕНИЕ
   ============================================ */

function showSuccessMessage(text) {
    const messageEl = document.getElementById('success-message');
    
    if (messageEl) {
        messageEl.querySelector('span').textContent = text;
        messageEl.classList.add('show');
        
        // Скрыть через 4 секунды
        setTimeout(() => {
            messageEl.classList.remove('show');
        }, 4000);
    }
}

/* ============================================
   ПЛАВНАЯ ПРОКРУТКА
   ============================================ */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ============================================
   АНИМАЦИЯ ЭЛЕМЕНТОВ ПРИ ПРОКРУТКЕ
   ============================================ */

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

// Наблюдать за карточками услуг
document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Наблюдать за результатами калькулятора
document.querySelectorAll('.result-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Наблюдать за FAQ
document.querySelectorAll('.faq-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'all 0.6s ease-out';
    observer.observe(item);
});

// Наблюдать за пунктами контакта
document.querySelectorAll('.contact-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'all 0.6s ease-out';
    observer.observe(item);
});

/* ============================================
   KEYBOARD SHORTCUTS
   ============================================ */

document.addEventListener('keydown', (e) => {
    // Клавиша ESC закрывает модал
    if (e.key === 'Escape') {
        const modal = document.getElementById('specialist-modal');
        if (modal && modal.classList.contains('active')) {
            closeSpecialist();
        }
    }
    
    // Ctrl/Cmd + K открывает калькулятор
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        navigateTo('calculator');
    }
});

/* ============================================
   ДОПОЛНИТЕЛЬНАЯ ФУНКЦИОНАЛЬНОСТЬ
   ============================================ */

// Активировать пункт меню при скролле
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 100) {
            const sectionId = section.getAttribute('id');
            updateActiveNavLink(sectionId);
        }
    });
});

function updateActiveNavLink(sectionId) {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        }
    });
}

/* ============================================
   DEBUG MODE (ОПЦИОНАЛЬНО)
   ============================================ */

// Открыть консоль для логирования
console.log('%c🚀 TaxCalc.kg', 'color: #2ecc71; font-size: 20px; font-weight: bold;');
console.log('%cПрофессиональный налоговый калькулятор Кыргызстана', 'color: #b0b0b0; font-size: 12px;');
console.log('%cТеклавиши: Ctrl+K открывает калькулятор, ESC закрывает модали', 'color: #b0b0b0; font-size: 11px;');
