const i18n = (() => {
  const translations = {
    en: {
      title: 'Rail Murtazin - Resume',
      name: 'Rail Murtazin',
      role: 'Senior Golang Developer (Microservices, High-Performance Systems, Database Optimization)',
      'section.summary': 'SUMMARY',
      summary: 'Senior Golang Developer with 5+ years of experience specializing in building and scaling high-load microservices for platforms handling over 100k daily transactions. Proven ability to diagnose and resolve deep-seated performance issues, demonstrated by cutting database I/O wait from 70% to 30% and reducing critical data handling errors by 90%. I excel at transforming system architecture to improve reliability and performance.',
      'section.skills': 'SKILLS',
      skills: 'Golang | PostgreSQL | Docker | REST API | gRPC | Microservices | Apache Kafka | RabbitMQ | Clean Architecture | Git | Unit Testing | Concurrency Patterns | Elastic Stack (ELK) | Prometheus | Grafana | OpenTelemetry | Data Structures | Algorithms | JSON | Postman API | Splunk',
      'section.experience': 'PROFESSIONAL EXPERIENCE',
      'job1.company': 'Insurance Company',
      'job1.location': 'Remote',
      'job1.title': 'Golang Developer',
      'job1.summary': 'Building and optimizing backend services for a large insurance platform processing up to 100,000 policies and transactions daily.',
      'job1.bullet1': 'Designed and implemented a new observability stack using OpenTelemetry, which cut mean-time-to-resolution (MTTR) for production bugs from hours to minutes',
      'job1.bullet2': 'Re-architected the client card linkage service to enforce data consistency, eliminating 90% of duplicate records',
      'job1.bullet3': 'Developed a real-time analytics microservice in Go to power sales dashboards, providing agents with instant performance data that increased their KPI',
      'job1.bullet4': 'Eliminated a critical database bottleneck by identifying slow queries with pg_profile and optimizing queries and indexes, cutting I/O wait from 70% to 30% during peak loads',
      'job1.bullet5': 'Transitioned the team to trunk-based development with feature flags, enabling continuous delivery and reducing release cycles while minimizing deployment risks',
      'job2.company': 'Tages Jump',
      'job2.location': 'On-site',
      'job2.title': 'Golang Developer',
      'job2.period': 'September 2020 - January 2023 • 2 years 4 months',
      'job2.summary': 'Building backend services for a construction materials marketplace.',
      'job2.bullet1': 'Built and integrated an Elasticsearch-based full-text search, reducing average query latency by 70% (from ~2s to 600ms) and improving search result relevance',
      'job2.bullet2': 'Engineered a zero-downtime migration of 50,000+ user profiles from a legacy app to a new using a RabbitMQ-based event-driven approach',
      'job2.bullet3': 'Rewrote a core task-reassignment algorithm, which eliminated assignment race conditions, reduced "lost tasks" to zero',
      'section.education': 'EDUCATION',
      'edu.university': 'Ufa University of Science and Technology',
      'edu.location': 'Ufa, Russia',
      'edu.degree': 'Software Engineering',
      'edu.level': 'Bachelor',
    },
    ru: {
      title: 'Раиль Муртазин - Резюме',
      name: 'Раиль Муртазин',
      role: 'Senior Golang-разработчик',
      'section.summary': 'РЕЗЮМЕ',
      summary: 'Senior Golang-разработчик с более чем 5-летним опытом, специализирующийся на разработке и масштабировании высоконагруженных микросервисов для платформ, обрабатывающих свыше 100 000 транзакций в день. Подтверждённая способность диагностировать и устранять глубинные проблемы с производительностью: снижение ожидания I/O базы данных с 70% до 30% и сокращение критических ошибок обработки данных на 90%. Опыт в трансформации системной архитектуры для повышения надёжности и производительности.',
      'section.skills': 'НАВЫКИ',
      skills: 'Golang | PostgreSQL | Docker | REST API | gRPC | Microservices | Apache Kafka | RabbitMQ | Clean Architecture | Git | Unit Testing | Concurrency Patterns | Elastic Stack (ELK) | Prometheus | Grafana | OpenTelemetry | Data Structures | Algorithms | JSON | Postman API | Splunk',
      'section.experience': 'ОПЫТ РАБОТЫ',
      'job1.company': 'Росгосстрах',
      'job1.location': 'Удалённо',
      'job1.title': 'Golang-разработчик',
      'job1.summary': 'Разработка и оптимизация backend-сервисов для крупной страховой платформы, обрабатывающей до 100 000 полисов и транзакций в день.',
      'job1.bullet1': 'Спроектировал и внедрил новый стек наблюдаемости на основе OpenTelemetry, что сократило среднее время устранения инцидентов (MTTR) с часов до минут',
      'job1.bullet2': 'Переработал архитектуру сервиса привязки клиентских карт для обеспечения согласованности данных, устранив 90% дублирующихся записей',
      'job1.bullet3': 'Разработал микросервис аналитики в реальном времени на Go для поддержки дашбордов продаж, предоставляя агентам мгновенные данные о KPI',
      'job1.bullet4': 'Устранил критическое узкое место в базе данных, выявив медленные запросы с помощью pg_profile и оптимизировав запросы и индексы, снизив I/O wait с 70% до 30% в пиковые нагрузки',
      'job1.bullet5': 'Перевёл команду на trunk-based development с feature flags, обеспечив непрерывную доставку и сократив циклы выпуска при минимизации рисков развёртывания',
      'job2.company': 'Tages Jump',
      'job2.location': 'В офисе',
      'job2.title': 'Golang-разработчик',
      'job2.period': 'Сентябрь 2020 — Январь 2023 • 2 года 4 месяца',
      'job2.summary': 'Разработка backend-сервисов для маркетплейса строительных материалов.',
      'job2.bullet1': 'Разработал и интегрировал полнотекстовый поиск на базе Elasticsearch, снизив среднюю задержку запросов на 70% (с ~2с до 600мс) и улучшив релевантность результатов',
      'job2.bullet2': 'Реализовал миграцию более 50 000 профилей пользователей из устаревшего приложения в новое без простоя, используя событийно-ориентированный подход на основе RabbitMQ',
      'job2.bullet3': 'Переписал ключевой алгоритм переназначения задач, что устранило гонки при назначении и снизило количество «потерянных задач» до нуля',
      'section.education': 'ОБРАЗОВАНИЕ',
      'edu.university': 'Уфимский университет науки и технологий',
      'edu.location': 'Уфа, Россия',
      'edu.degree': 'Программная инженерия',
      'edu.level': 'Бакалавр',
    },
  };

  function calcJob1Period(lang) {
    const start = new Date(2023, 1, 1); // February 2023
    const now = new Date();
    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    if (months < 0) { years--; months += 12; }

    if (lang === 'en') {
      const y = years > 0 ? (years === 1 ? '1 year' : `${years} years`) : '';
      const m = months > 0 ? (months === 1 ? '1 month' : `${months} months`) : '';
      const duration = [y, m].filter(Boolean).join(' ');
      return `February 2023 - Present • ${duration}`;
    } else {
      const declY = n => n % 10 === 1 && n % 100 !== 11 ? `${n} год`
        : [2,3,4].includes(n % 10) && ![12,13,14].includes(n % 100) ? `${n} года` : `${n} лет`;
      const declM = n => n % 10 === 1 && n % 100 !== 11 ? `${n} месяц`
        : [2,3,4].includes(n % 10) && ![12,13,14].includes(n % 100) ? `${n} месяца` : `${n} месяцев`;
      const parts = [...(years > 0 ? [declY(years)] : []), ...(months > 0 ? [declM(months)] : [])];
      return `Февраль 2023 — по настоящее время • ${parts.join(' ')}`;
    }
  }

  let currentLang = localStorage.getItem('cv-lang') || 'en';

  function apply(lang) {
    currentLang = lang;
    localStorage.setItem('cv-lang', lang);
    document.documentElement.lang = lang;
    const t = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key === 'job1.period') {
        el.textContent = calcJob1Period(lang);
      } else if (t[key] !== undefined) {
        el.textContent = t[key];
      }
    });
    const btn = document.getElementById('lang-btn');
    if (btn) btn.textContent = lang === 'en' ? 'RU' : 'EN';
  }

  function toggleLang() {
    apply(currentLang === 'en' ? 'ru' : 'en');
  }

  function init() {
    apply(currentLang);
  }

  return { init, toggleLang, getCurrentLang: () => currentLang };
})();

document.addEventListener('DOMContentLoaded', () => i18n.init());
