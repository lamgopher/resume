const i18n = (() => {
  const translations = {
    en: {
      title: 'Rail Murtazin - Resume',
      name: 'Rail Murtazin',
      role: 'Senior Golang Developer (Microservices, High-Performance Systems, Database Optimization)',
      'section.summary': 'SUMMARY',
      summary: '5 years in Golang. I design and develop backend systems and microservices processing over 100,000 transactions per day. I specialize in identifying and resolving complex performance bottlenecks and improving system architecture to enhance stability, speed, and reliability.',
      'section.skills': 'SKILLS',
      skills: 'Golang | PostgreSQL | Docker | REST API | gRPC | Microservices | Apache Kafka | RabbitMQ | Clean Architecture | Git | Unit Testing | Concurrency Patterns | Elastic Stack (ELK) | Prometheus | Grafana | OpenTelemetry | Data Structures | Algorithms | JSON | Postman API | Splunk',
      'section.experience': 'PROFESSIONAL EXPERIENCE',
      'job1.company': 'Insurance Company',
      'job1.location': 'Remote',
      'job1.title': 'Golang Developer',
      'job1.summary': 'Developed and optimized backend services for a large insurance platform handling up to 100,000 policies and transactions daily',
      'job1.bullet1': 'Designed and implemented an observability stack based on OpenTelemetry, reducing incident resolution time (MTTR) from several hours to minutes',
      'job1.bullet2': 'Re-architected the client card linking service to ensure data consistency, reducing duplicate records by 90%',
      'job1.bullet3': 'Built a real-time analytics microservice in Go to power sales dashboards, providing agents with instant access to up-to-date sales metrics and improving their performance',
      'job1.bullet4': 'Identified and eliminated a critical database bottleneck: used pg_profile to detect slow queries, optimized SQL and indexing strategy, and reduced I/O wait from 70% to 30% during peak loads',
      'job1.bullet5': 'Transitioned the team to trunk-based development with feature flags, enabling continuous delivery, shortening release cycles, and minimizing deployment risks',
      'job2.company': 'Tages Jump',
      'job2.location': 'On-site',
      'job2.title': 'Golang Developer',
      'job2.period': 'September 2020 - January 2023 • 2 years 4 months',
      'job2.summary': 'Developed backend services for a construction materials marketplace',
      'job2.bullet1': 'Designed and implemented full-text search using Elasticsearch, reducing average response time from ~2 seconds to 600 ms (−70%) and improving search relevance',
      'job2.bullet2': 'Led the migration of over 50,000 user profiles from a legacy system to a new platform with zero downtime, using an event-driven approach based on RabbitMQ',
      'job2.bullet3': 'Rewrote the core task reassignment algorithm, eliminating race conditions and reducing lost tasks to zero',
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
      summary: 'В Golang 5 лет. Занимаюсь созданием и развитием серверных систем и микросервисов, которые обрабатывают более 100 000 транзакций в день. Умею находить и устранять сложные проблемы с производительностью. Есть опыт улучшения архитектуры систем для повышения их стабильности, скорости работы и надёжности.',
      'section.skills': 'НАВЫКИ',
      skills: 'Golang | PostgreSQL | Docker | REST API | gRPC | Microservices | Apache Kafka | RabbitMQ | Clean Architecture | Git | Unit Testing | Concurrency Patterns | Elastic Stack (ELK) | Prometheus | Grafana | OpenTelemetry | Data Structures | Algorithms | JSON | Postman API | Splunk',
      'section.experience': 'ОПЫТ РАБОТЫ',
      'job1.company': 'Росгосстрах',
      'job1.location': 'Удалённо',
      'job1.title': 'Golang-разработчик',
      'job1.summary': 'Разрабатывал и оптимизировал backend-сервисы для крупной страховой платформы с нагрузкой до 100 000 полисов и транзакций в день',
      'job1.bullet1': 'Спроектировал и внедрил систему наблюдаемости на базе OpenTelemetry. Это позволило сократить время решения инцидентов (MTTR) с нескольких часов до нескольких минут',
      'job1.bullet2': 'Переработал архитектуру сервиса привязки клиентских карт, обеспечив корректную синхронизацию данных и сократив количество дублирующихся записей на 90%',
      'job1.bullet3': 'Разработал микросервис аналитики в реальном времени на Go для дашбордов продаж. Агенты получили доступ к актуальным статистикам продаж без задержек, что помогло улучшить их показатели',
      'job1.bullet4': 'Нашёл и устранил серьёзное узкое место в базе данных: с помощью pg_profile выявил медленные запросы, оптимизировал SQL и индексы. В результате снизил I/O wait с 70% до 30% во время пиковых нагрузок',
      'job1.bullet5': 'Перевёл команду на trunk-based development с использованием feature flags. Это позволило внедрить непрерывную доставку, сократить цикл релизов и снизить риски при выкладке изменений',
      'job2.company': 'Tages Jump',
      'job2.location': 'В офисе',
      'job2.title': 'Golang-разработчик',
      'job2.period': 'Сентябрь 2020 — Январь 2023 • 2 года 4 месяца',
      'job2.summary': 'Разрабатывал backend-сервисы для маркетплейса строительных материалов',
      'job2.bullet1': 'Реализовал и внедрил полнотекстовый поиск на базе Elasticsearch. Это снизило среднее время отклика с ~2 секунд до 600 мс (−70%) и улучшило качество выдачи результатов',
      'job2.bullet2': 'Провёл миграцию более 50 000 пользовательских профилей из устаревшей системы в новую без остановки сервиса. Использовал событийный подход на базе RabbitMQ, что позволило выполнить переход безопасно и без простоя',
      'job2.bullet3': 'Переписал ключевой алгоритм переназначения задач. Устранил проблемы с конкурентным доступом (race conditions) и полностью ликвидировал случаи потерянных задач',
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
