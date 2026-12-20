/* Лабораторія: журнал і архів. Дописуй записи сюди, сторінка /lab/ рендерить сама.
   date: YYYY-MM-DD · tag: agents | base | assistant | site · uk/en: текст */
window.LAB = {
  updated: "2026-12-09",
  journal: [
    { date: "2026-12-09", tag: "base", uk: "Оселя стала п'ятим кейсом: ЖК Aqua Vita. П'ять тижнів у роботі: 1 053 дзвінки в записі, 259 розборів ШІ, 183 заявки з реклами без Excel. Навколо CRM: 3D-тури квартир на сайті й відео.", en: "Oselia became the fifth case study: Aqua Vita. Five weeks in use: 1,053 calls on record, 259 AI reviews, 183 ad leads with no Excel. Around the CRM: 3D apartment tours on the website and video." },
    { date: "2026-11-06", tag: "base", uk: "Оселя 1.0: CRM для відділу продажу забудовника — заявки з реклами, дзвінки з ШІ-розбором, шахматка квартир, дашборд власника, самоаудит. Перший запуск у відділ продажу БК «Новий Львів» (ЖК Aqua Vita).", en: "Oselia 1.0: a CRM for a developer's sales team — ad leads, calls with AI review, apartment grid, owner dashboard, self-audit. First rollout to the sales team of Novyi Lviv (Aqua Vita)." },
    { date: "2026-10-29", tag: "assistant", uk: "Джері 1.0: помічник отримав ім'я, обличчя, голос і пам'ять. Telegram-бот збирає переписку з клієнтами в картку, лабораторія підбору рішень, картка клієнта як робоче місце, конектори Google і Telegram.", en: "Jerry 1.0: the assistant got a name, a face, a voice and memory. The Telegram bot collects client chats into the card, a solution-picking lab, the client card as a workspace, Google and Telegram connectors." },
    { date: "2026-10-28", tag: "assistant", uk: "Помічник виріс у задум офісу: веб-застосунок, де веду клієнта від диктофону на зустрічі до готової стратегії, картка клієнта з усім в одному місці, агенти на сервері. Розписав у Сигналі.", en: "The assistant grew into an office concept: a web app where I lead a client from a voice memo at the meeting to a ready strategy, a client card with everything in one place, agents on a server. Written up in Signal." },
    { date: "2026-10-20", tag: "base", uk: "Нове впровадження: прийшли за рекламою, виявилось, що немає системи. Погоджено відділ продажу, сайт, телефонію, CRM і дашборд керуючому.", en: "New rollout: they came for ads, turned out there was no system. Agreed: sales team, website, telephony, CRM and a manager dashboard." },
    { date: "2026-10-10", tag: "agents", uk: "Ланцюг агентів для офісних заявок пройшов тиждень у реальній роботі: ручна частина процесу скоротилась на 80%.", en: "The agent chain for office applications ran a week in real work: the manual part of the process shrank by 80%." },
    { date: "2026-09-15", tag: "agents", uk: "Перший робочий ланцюг: читач заявки → заповнювач форм → збирач PDF → перевіряючий.", en: "First working chain: application reader → form filler → PDF builder → checker." },
  ],
  archive: [
    { uk: "Дільниця 10.6", en: "Dilnytsia 10.6", status: "case", href: "../cases/dilnytsia", uk_p: "Система обліку станції техогляду. Липень–жовтень 2026, у роботі.", en_p: "Accounting system for a vehicle inspection station. July–October 2026, in use." },
    { uk: "Турбо Термінал", en: "Turbo Terminal", status: "case", href: "../cases/turbo-terminal", uk_p: "Облік митного терміналу, кіоск для охоронців 60+. 9 тижнів до продакшну.", en_p: "Customs terminal accounting, a kiosk for guards aged 60+. 9 weeks to production." },
    { uk: "Smirnovich", en: "Smirnovich", status: "case", href: "../cases/smirnovich", uk_p: "Сайт-галерея з продажем картин. Три дні від ідеї до запуску.", en_p: "A gallery website selling paintings. Three days from idea to launch." },
    { uk: "Health Time", en: "Health Time", status: "case", href: "../cases/health-time", uk_p: "Бізнес-система дистриб'ютора з нуля за 12 місяців.", en_p: "A distributor's business system from zero in 12 months." },
    { uk: "ЖК «Aqua Vita» · БК «Новий Львів»", en: "Aqua Vita · Novyi Lviv developer", status: "case", href: "../cases/aqua-vita", uk_p: "CRM «Оселя» з телефонією і ШІ за 3 дні, бренд, сайт з 3D-турами квартир. Робота триває.", en_p: "The Oselia CRM with telephony and AI in 3 days, a brand, a website with 3D apartment tours. Work continues." },
  ]
};
