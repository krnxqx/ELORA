/* ========================================
   ÉLORA — Main JS
   Language switch + mobile menu + forms
======================================== */

const translations = {
  uk: {
    // Nav
    "nav.home": "Головна",
    "nav.services": "Послуги",
    "nav.booking": "Запис",
    "nav.contacts": "Контакти",
    "nav.book": "Записатися",

    // Hero
    "hero.badge": "Салон краси в центрі Києва",
    "hero.title": "Краса, яка підкреслює вашу унікальність",
    "hero.subtitle": "ÉLORA — місце, де ніжність зустрічається з професіоналізмом. Стрижки, макіяж та манікюр у затишній атмосфері.",
    "hero.cta1": "Записатися онлайн",
    "hero.cta2": "Дивитися послуги",

    // Advantages
    "adv.title": "Чому обирають ÉLORA",
    "adv.subtitle": "Ми створюємо не просто образ — ми турбуємося про ваш комфорт і результат",
    "adv1.title": "Досвідчені майстри",
    "adv1.text": "Команда професіоналів з індивідуальним підходом до кожної клієнтки",
    "adv2.title": "Якісна косметика",
    "adv2.text": "Працюємо лише з перевіреними брендами, які дбають про здоров’я волосся та шкіри",
    "adv3.title": "Затишна атмосфера",
    "adv3.text": "М’яке світло, приємна музика і простір, де хочеться залишатися довше",
    "adv4.title": "Зручний запис",
    "adv4.text": "Онлайн-запис 24/7 — оберіть зручний час і ми все організуємо",

    // About
    "about.title": "Про салон",
    "about.p1": "ÉLORA — це більше, ніж салон краси. Це простір, де кожна деталь продумана для вашого комфорту.",
    "about.p2": "Ми віримо, що справжня краса народжується з уваги до себе. Тому створюємо спокійну, естетичну атмосферу, в якій приємно розслабитися і довіритися майстрам.",

    // Services page
    "services.title": "Наші послуги",
    "services.subtitle": "Професійний догляд з любов’ю до деталей",
    "cat.hair": "Волосся",
    "cat.makeup": "Макіяж",
    "cat.manicure": "Манікюр",
    "s.cut-w": "Стрижка жіноча",
    "s.cut-m": "Стрижка чоловіча",
    "s.style": "Укладка",
    "s.color": "Фарбування в один тон",
    "s.complex": "Складне фарбування / мелірування",
    "s.day": "Денний / нюдовий макіяж",
    "s.evening": "Вечірній / святковий макіяж",
    "s.bridal": "Макіяж для фотосесії / нареченої",
    "s.manicure": "Манікюр без покриття",
    "s.gel": "Манікюр + гель-лак",
    "s.remove": "Зняття гель-лаку",
    "s.design": "Простий дизайн (+)",

    // Booking
    "booking.title": "Онлайн-запис",
    "booking.subtitle": "Залиште заявку — і ми зв’яжемося з вами для підтвердження",
    "form.name": "Ваше ім’я",
    "form.phone": "Номер телефону",
    "form.service": "Оберіть послугу",
    "form.date": "Бажана дата",
    "form.time": "Бажаний час",
    "form.comment": "Коментар (необов’язково)",
    "form.submit": "Записатися",
    "form.success.title": "Дякуємо за запис 💗",
    "form.success.text": "Невдовзі наш менеджер зв’яжеться з вами для уточнення деталей 🥰",
    "form.select": "— оберіть послугу —",

    // Contacts
    "contacts.title": "Контакти",
    "contacts.address": "Адреса",
    "contacts.phone": "Телефон",
    "contacts.hours": "Години роботи",
    "contacts.hours-val": "Щодня 9:00 – 21:00",
    "contacts.form-title": "Написати нам",
    "contacts.send": "Надіслати повідомлення",
    "contacts.map": "Київ, вул. Шота Руставелі, 16",
    "form.message": "Ваше повідомлення",
    "form.success.contact": "Дякуємо! Ми відповімо вам найближчим часом 💌",

    // Footer
    "footer.tagline": "Салон краси в серці Києва",
    "footer.nav": "Навігація",
    "footer.contacts": "Зв’язок"
  },

  en: {
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.booking": "Booking",
    "nav.contacts": "Contacts",
    "nav.book": "Book now",

    "hero.badge": "Beauty salon in the heart of Kyiv",
    "hero.title": "Beauty that highlights your uniqueness",
    "hero.subtitle": "ÉLORA is a place where softness meets professionalism. Hair, makeup and manicure in a cozy atmosphere.",
    "hero.cta1": "Book online",
    "hero.cta2": "View services",

    "adv.title": "Why choose ÉLORA",
    "adv.subtitle": "We create more than a look — we care about your comfort and the result",
    "adv1.title": "Experienced artists",
    "adv1.text": "A team of professionals with an individual approach to every client",
    "adv2.title": "Quality products",
    "adv2.text": "We work only with trusted brands that care about hair and skin health",
    "adv3.title": "Cozy atmosphere",
    "adv3.text": "Soft light, pleasant music and a space where you want to stay longer",
    "adv4.title": "Easy booking",
    "adv4.text": "Online booking 24/7 — choose a convenient time and we’ll take care of the rest",

    "about.title": "About the salon",
    "about.p1": "ÉLORA is more than a beauty salon. It’s a space where every detail is designed for your comfort.",
    "about.p2": "We believe true beauty comes from self-care. That’s why we create a calm, aesthetic atmosphere where it’s easy to relax and trust our masters.",

    "services.title": "Our services",
    "services.subtitle": "Professional care with attention to detail",
    "cat.hair": "Hair",
    "cat.makeup": "Makeup",
    "cat.manicure": "Manicure",
    "s.cut-w": "Women’s haircut",
    "s.cut-m": "Men’s haircut",
    "s.style": "Styling",
    "s.color": "Single-tone coloring",
    "s.complex": "Complex coloring / highlighting",
    "s.day": "Day / nude makeup",
    "s.evening": "Evening / special occasion makeup",
    "s.bridal": "Photoshoot / bridal makeup",
    "s.manicure": "Manicure without polish",
    "s.gel": "Manicure + gel polish",
    "s.remove": "Gel polish removal",
    "s.design": "Simple design (+)",

    "booking.title": "Online booking",
    "booking.subtitle": "Leave a request — and we will contact you to confirm",
    "form.name": "Your name",
    "form.phone": "Phone number",
    "form.service": "Choose a service",
    "form.date": "Preferred date",
    "form.time": "Preferred time",
    "form.comment": "Comment (optional)",
    "form.submit": "Book now",
    "form.success.title": "Thank you for booking 💗",
    "form.success.text": "Our manager will contact you shortly to confirm the details 🥰",
    "form.select": "— select a service —",

    "contacts.title": "Contacts",
    "contacts.address": "Address",
    "contacts.phone": "Phone",
    "contacts.hours": "Working hours",
    "contacts.hours-val": "Daily 9:00 – 21:00",
    "contacts.form-title": "Write to us",
    "contacts.send": "Send message",
    "contacts.map": "Kyiv, 16 Shota Rustaveli St.",
    "form.message": "Your message",
    "form.success.contact": "Thank you! We will reply as soon as possible 💌",

    "footer.tagline": "Beauty salon in the heart of Kyiv",
    "footer.nav": "Navigation",
    "footer.contacts": "Contact"
  }
};

let currentLang = localStorage.getItem('elora-lang') || 'uk';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('elora-lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang][key]) {
      el.placeholder = translations[lang][key];
    }
  });

  // Update select options
  document.querySelectorAll('select[data-i18n-options]').forEach(select => {
    const options = select.querySelectorAll('option');
    options.forEach(opt => {
      const key = opt.getAttribute('data-i18n');
      if (key && translations[lang][key]) {
        opt.textContent = translations[lang][key];
      }
    });
  });

  // Update lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Update html lang attribute
  document.documentElement.lang = lang;
}

// Mobile menu
function initMobileMenu() {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  if (!burger || !nav) return;

  burger.addEventListener('click', () => {
    nav.classList.toggle('open');
    burger.classList.toggle('active');
  });

  // Close on link click
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });
}

// Form handling
function initForms() {
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const successBlock = form.parentElement.querySelector('.form-success');
      if (successBlock) {
        form.style.display = 'none';
        successBlock.classList.add('show');
      }

      // Optional: here you can later connect Formspree or another service
      // Example:
      // fetch('https://formspree.io/f/your-id', { method: 'POST', body: new FormData(form) })
    });
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  setLanguage(currentLang);
  initMobileMenu();
  initForms();

  // Lang switch buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.lang);
    });
  });
});
