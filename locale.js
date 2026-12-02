(() => {
'use strict';
const translations = {
"Моушн коммуникации к научным лекциям":"Motion communications for science lectures",
"Сторис к мероприятию «Чтецкий вечер»":"Stories for the Poetry Evening event",
"Плакат 1":"Poster 1",
"Плакат 2":"Poster 2",
"Визуальные материалы курса":"Course visual materials",
"СММ":"SMM",
"Посты и сторис для брендов и событий":"Posts and stories for brands and events",
"Посты, сторис и визуальные коммуникации для социальных сетей и цифровых каналов.":"Posts, stories and visual communications for social media and digital channels.",
"Коммуникации для внешних каналов ВТБ Онлайн":"Communications for VTB Online’s external channels",
"Посты и дайджесты для Telegram, ВК и ОК":"Posts and digests for Telegram, VK and OK",
"Посты и дайджесты ВТБ Онлайн":"VTB Online posts and digests",
"Праздничные карточки и баннеры":"Seasonal cards and banners",
"Сторис и поздравления к 8 Марта":"International Women’s Day stories and greetings",
"Коммуникации для новостей внутреннего портала ВТБ Онлайн":"News communications for the VTB Online internal portal",
"Новости внутреннего портала ВТБ Онлайн":"VTB Online internal portal news",
"Коммуникации для курса ВТБ и ВШМ":"Communications for the VTB × GSOM course",
"Посты и анонсы курса":"Course posts and announcements",
"Анонс курса ВТБ и ВШМ":"VTB × GSOM course announcement",
"Пост Project Love":"Project Love post",
"Анимации для постов и сторис":"Animations for posts and stories",
"Анимация курса ВТБ и ВШМ":"VTB × GSOM course animation",
"Коммуникации для «Чтецкого вечера»":"Communications for Poetry Evening",
"Карточки, анонсы и приглашения":"Cards, announcements and invitations",
"Карточки и приглашения «Чтецкого вечера»":"Poetry Evening cards and invitations",
"ВТБ Онлайн — сторис 1":"VTB Online — story 1",
"ВТБ Онлайн — сторис 2":"VTB Online — story 2",
"ВТБ Онлайн — сторис 3":"VTB Online — story 3",
"ВТБ Онлайн — сторис 4":"VTB Online — story 4",
"ВТБ Онлайн — сторис 5":"VTB Online — story 5",
"ВТБ Онлайн — сторис 6":"VTB Online — story 6",
"ВТБ Онлайн — сторис 7":"VTB Online — story 7",
  "Мария Кудряшова": "Maria Kudryashova",
  "Графический": "Graphic",
  "дизайнер/ иллюстратор": "designer / illustrator",
  "Мария Кудряшова — графический дизайнер": "Maria Kudryashova — Graphic Designer",
  "Мария Кудряшова — графический дизайнер и иллюстратор. Айдентика, коммуникации, книги, моушн и 3D.": "Maria Kudryashova — graphic designer and illustrator. Identity, communications, books, motion and 3D.",
  "CV здесь": "CV here",
  "Перейти к работам": "Explore projects",
  "Контакты": "Contacts",
  "Галерея проектов": "Project gallery",
  "На главную": "Home",
  "Галерея работ": "Project gallery",
  "Галерея": "Gallery",
  "Коммуникации": "Communications",
  "коммуникации": "communications",
  "айдентика": "identity",
  "книга": "book",
  "моушн": "motion",
  "Брендинг, айдентика": "Branding & identity",
  "Моушн и 3D": "Motion & 3D",
  "Книга": "Books",
  "Чтецкий вечер": "Poetry Evening",
  "Чтецкий вечер в Переделкино": "Poetry Evening in Peredelkino",
  "чтецкий вечер": "poetry evening",
  "в Переделкино": "in Peredelkino",
  "Плакаты для выставки": "Exhibition Posters",
  "Плакаты": "Posters",
  "Коммуникации ВТБ Онлайн": "VTB Online Communications",
  "коммуникации ВТБ": "VTB communications",
  "Коммуникации ВТБ": "VTB Communications",
  "Голос кочевников": "Voice of the Nomads",
  "голос": "voice of",
  "кочевников": "the nomads",
  "Интенсив ВТБ и ВШМ СПбГУ": "VTB × GSOM SPbU Intensive",
  "Моушн": "Motion",
  "3D-иллюстрации для ВТБ": "3D Illustrations for VTB",
  "СНЕДЬ": "SNED",
  "Путешествие в русскую сказку": "A Journey into a Russian Fairy Tale",
  "Айдентика для светского мероприятия orator.club": "Identity for an orator.club social event",
  "Событийные и рекламные постеры": "Event and advertising posters",
  "Визуальные коммуникации для ВТБ Онлайн": "Visual communications for VTB Online",
  "Плакатная графика": "Poster design",
  "Визуальный стиль фестиваля": "Festival visual identity",
  "Фирменный стиль и упаковка": "Brand identity and packaging",
  "Айдентика образовательного интенсива": "Identity for an intensive educational programme",
  "Айдентика фудтрака и мобильное меню": "Food truck identity and mobile menu",
  "Анимация и эксперименты с движением": "Animation and motion experiments",
  "3D-графика для банковских коммуникаций": "3D graphics for banking communications",
  "Дизайн и вёрстка издания": "Editorial design and layout",
  "Путеводитель «Москва — Владимир»": "Moscow–Vladimir travel guide",
  "Остановить анимацию": "Pause animation",
  "Запустить анимацию": "Play animation",
  "Вращающийся текст: identity design, motion, 3d, graphics, illustration": "Rotating text: identity design, motion, 3d, graphics, illustration",
  "Вращающийся текст: hello beautiful welcome and be nice": "Rotating text: hello beautiful welcome and be nice",
  "CV Марии Кудряшовой: специализации, инструменты, опыт работы и образование.": "Maria Kudryashova’s CV: specialisms, tools, experience and education.",
  "Портфолио Марии Кудряшовой: графический дизайн, айдентика, 3D и иллюстрация.": "Maria Kudryashova’s portfolio: graphic design, identity, 3D and illustration.",
  "Навигация по проектам": "Project navigation",
  "Предыдущий проект": "Previous project",
  "Следующий проект": "Next project",
  "Материалы проекта": "Project visuals",
  "Визуальное решение": "Visual approach",
  "Характер проекта": "Project character",
  "Специализации": "Specialisms",
  "Айдентика, дизайн и верстка презентаций, 3D графика, моушн-дизайн, 3D анимация. Создание полиграфической продукции": "Brand identity, presentation design and layout, 3D graphics, motion design and 3D animation. Print design",
  "и мерча. Плакатная графика.": "and merchandise. Poster design.",
  "Дизайн-исследование, создание концепций. Экспериментальные лендинги. Полиграфия. Вайбкодинг.": "Design research and concept development. Experimental landing pages. Print design. AI-assisted coding.",
  "Софт-скиллы": "Soft skills",
  "Создаю метафоры, активно участвую": "I develop visual metaphors and actively contribute",
  "в брейн-штормах. Презентую дизайн-концепции. Генерирую идеи, имею навыки арт-дирекшна. Внимательно слушаю, вежливо": "to brainstorming sessions. I present design concepts, generate ideas and bring art direction skills. I listen carefully, communicate",
  "общаюсь, проявляю эмпатию": "respectfully and approach",
  "к клиенту и проектам!": "clients and projects with empathy.",
  "Инструменты": "Tools",
  "Опыт работы": "Experience",
  "Стажировка в orator.club": "Internship at orator.club",
  "Полиграфия, плакаты, сторис и анимации для соцсетей. Айдентика для мероприятий.": "Print materials, posters, social media stories and animations. Visual identities for events.",
  "Проект с russpas": "Project with RUSSPASS",
  "Многополосное издание «Путешествие": "Editorial design for “A Journey",
  "в русскую сказку. Путеводитель Москва — Владимир»": "into a Russian Fairy Tale: Moscow–Vladimir Travel Guide”.",
  "Графический и 3D дизайнер в ВТБ": "Graphic & 3D Designer at VTB",
  "(с января)": "(from January)",
  "Дизайн и верстка презентаций, сторис и баннеры для приложения ВТБ. Айдентика для образовательных проектов. 3D графика для каждой задачи. Айдентика для мероприятий, дизайн внутренних коммуникаций. Взаимодействие": "Presentation design and layout, stories and banners for the VTB app. Identities for educational projects. Bespoke 3D graphics. Event identities and internal communications. Collaboration",
  "с типографиями и редакторами разных направлений в банке. 3D анимация.": "with print suppliers and editors across the bank. 3D animation.",
  "сейчас": "present",
  "Сбер": "Sber",
  "(июль 2026 — сейчас)": "(July 2026 — present)",
  "Изучение и мониторинг рынка, целевой аудитории и конкурентов. Разработка дизайна рекламных материалов для социальных сетей. Разработка визуальной системы и стиля зарплатной презентации СберБанка, создание набора 3D-иллюстраций для презентации. SMM-менеджмент и дизайн. Создание баннеров и карточек для постов. Обновление и редизайн корпоративного лендинга.": "Market, audience and competitor research and monitoring. Advertising design for social media. Visual system and presentation style for Sber’s payroll services, including a set of 3D illustrations. Social media management and design. Banners and post graphics. Updating and redesigning a corporate landing page.",
  "Образование": "Education",
  "Строгановская академия": "Stroganov Academy",
  "коммуникативный дизайн,": "Communication Design,",
  "бакалавр": "Bachelor’s degree",
  "Курс Motion Design Pro 23/25": "Motion Design Pro 23/25 course",
  "Есть проект? Давайте обсудим.": "Have a project? Let’s talk.",
  "Напишите мне": "Get in touch",
  "Шоколадной продукции нужен визуальный характер, который объединяет разные форматы упаковки.": "The chocolate range needed a visual identity to unite its different packaging formats.",
  "Концепция «СПУТНИК» связывает шоколад и конфеты с планетами, метеоритами и небесными телами.": "The SPUTNIK concept connects chocolate and confectionery with planets, meteorites and celestial bodies.",
  "Создаёт общую историю для линейки и помогает воспринимать отдельные продукты как часть одного бренда.": "A shared story brings the range together and makes individual products feel part of one brand.",
  "Выставке нужен узнаваемый визуальный язык, который передаёт тему движения и эксперимента.": "The exhibition needed a recognisable visual language to convey movement and experimentation.",
  "Объёмные формы и выразительная типографика объединяют статичные плакаты и анимацию в одну серию.": "Sculptural forms and expressive typography unite static posters and animation in one series.",
  "Единая серия помогает узнавать выставку на разных носителях и передаёт её характер ещё до посещения.": "A consistent series makes the exhibition recognisable across formats and communicates its character before the visit.",
  "Перейти в Моушн": "Explore motion",
  "В цифровой среде плакат должен работать во времени: удерживать композицию и раскрывать содержание в движении.": "On screen, a poster needs to work over time: maintaining its composition while revealing its content through movement.",
  "Моушн-плакаты используют ритм, трансформацию формы и типографики, чтобы развивать визуальную идею.": "The motion posters use rhythm and transformations of form and typography to develop the visual idea.",
  "Показывают, как плакатная система может адаптироваться к экрану и анимированному анонсу.": "They explore how a poster system can adapt to screens and animated announcements.",
  "Большой материал о происхождении привычной еды нужно организовать так, чтобы его было интересно исследовать.": "A large body of material about the origins of everyday food needed an engaging, easy-to-explore structure.",
  "Издание «СНЕДЬ» разделено на знакомые сценарии: завтрак, обед, ужин и к чаю. Вёрстка задаёт каждому разделу свой ритм.": "SNED is organised around familiar occasions: breakfast, lunch, dinner and tea. The layout gives each section its own rhythm.",
  "Помогает ориентироваться в материале через повседневные привычки и открывать необычные факты о знакомой еде.": "Everyday habits guide the reader through the content, revealing unexpected facts about familiar food.",
  "Голос кочевников — этномузыкальный фестиваль, проходящий в долине в этнографическом комплексе.": "Voice of the Nomads is a world music festival held in a valley at an ethnographic complex.",
  "Поэтому сошлись важные пункты:": "Two ideas shaped the design:",
  "этническая": "cultural",
  "аутентичность": "authenticity",
  "Айдентика соединяет мотивы орнамента и ритмичную геометрию. Образ фестиваля развивается в знаках, цвете и композиции.": "The identity combines ornamental motifs with rhythmic geometry. The festival’s character unfolds through symbols, colour and composition.",
  "характер": "festival",
  "фестиваля": "character",
  "Музыкальный фестиваль объединяет разные культуры. Яркая палитра и динамичная графика передают его энергию.": "The music festival brings different cultures together. A vivid palette and dynamic graphics convey its energy.",
  "Путеводителю Москва — Владимир нужно объединить практическую информацию о путешествии и тему русской сказки.": "The Moscow–Vladimir guide needed to combine practical travel information with the theme of Russian fairy tales.",
  "Многополосное издание связывает материал маршрута через вёрстку, иллюстрации и последовательность разворотов.": "Layout, illustrations and the sequence of spreads connect the route’s content throughout the book.",
  "Помогает читателю знакомиться с маршрутом поэтапно и воспринимать поездку как цельное путешествие.": "The book introduces the route step by step, making the trip feel like one cohesive journey.",
  "Айдентика для светского мероприятия от мастерской ораторского искусства orator.club.": "Identity for a social event by public speaking studio orator.club.",
  "У ивента сразу обозначились яркие индивидуальные черты, с которыми и работала:": "The event had a distinctive character from the start, which became the basis of the design:",
  "дачная": "summer house",
  "атмосфера": "atmosphere",
  "Переделкино — это знаменитые дачи любимых писателей, дачный дух пропитанных полуденным зноем воспоминаниями деревьев, трав и цветов.": "Peredelkino is home to the famous country houses of beloved writers: trees, grasses and flowers steeped in summer heat and memories.",
  "культура": "culture",
  "и ностальгия": "and nostalgia",
  "Фотографии тех, кем мы восхищались и на ком выросли, и тех, кто так похож на всех нас!": "Photographs of the people we admired and grew up with — people who feel so much like us.",
  "Образовательному интенсиву ВТБ и ВШМ нужен образ, который соответствует брендбуку банка и интересен студентам 1–2 курсов.": "The VTB × GSOM intensive programme needed an identity aligned with the bank’s brand guidelines and appealing to first- and second-year students.",
  "Айдентика объединяет финтех-тематику, объёмные элементы и яркую типографику в презентациях, SMM и мерче.": "The identity combines fintech themes, 3D elements and bold typography across presentations, social media and merchandise.",
  "Помогает представить интенсив как единый образовательный опыт — от первого анонса до участия в мероприятии.": "It presents the programme as one cohesive educational experience, from the first announcement to attending the event.",
  "Для презентаций, дайджестов и сторис постоянно нужны иллюстрации, которые сочетаются друг с другом.": "Presentations, digests and stories need a steady supply of illustrations that work well together.",
  "Набор абстрактных 3D-элементов с общей пластикой и материалами позволяет собирать композиции под разные сообщения.": "A set of abstract 3D elements with consistent shapes and materials makes it possible to build compositions for different messages.",
  "Даёт команде набор совместимых визуальных элементов и поддерживает узнаваемость материалов.": "It gives the team a flexible set of compatible visual elements and keeps communications recognisable.",
  "Коммуникации для внешних каналов ВТБ Онлайн": "Communications for VTB Online’s external channels",
  "ДЗЕН, VC.RU": "DZEN, VC.RU",
  "Сторис с промоакциями для приложения ВТБ Онлайн": "Promotional stories for the VTB Online app",
  "Дизайн и верстка карточек для дайджеста обновлений ВТБ Онлайн,": "Design and layout for the VTB Online updates digest,",
  "Телеграм, ВК, ОК": "Telegram, VK, OK",
  "коммуникации для стратсессии «Лучший цифровой банк 2026»": "Communications for the “Best Digital Bank 2026” strategy session",
  "визуальные коммуникации для новостей на внутреннем портале ВТБ Онлайн": "Visual communications for news on the VTB Online internal portal",
  "Плакату нужно привлечь внимание и быстро передать тему события или ключевое сообщение.": "A poster needs to attract attention and quickly communicate an event’s theme or key message.",
  "Подборка исследует разные подходы: типографику, фотографию, коллаж и объёмную графику.": "This collection explores typography, photography, collage and 3D graphics.",
  "Визуальный образ помогает выделить сообщение, а иерархия текста — найти главную информацию.": "The visual concept makes the message stand out, while the typographic hierarchy guides the reader to key information.",
  "Аудитория и задача бренда": "Audience & brand brief",
  "Знакомая еда.": "Familiar food.",
  "Новая городская жизнь.": "A new city life.",
  "Молодая аудитория — с акцентом на приезжих из стран СНГ.": "A young audience, with a focus on people who have moved from CIS countries.",
  "Кто покупает": "Who it’s for",
  "Молодая аудитория": "A young audience",
  "лет": "years old",
  "Мужчины и женщины — целевая аудитория VOSTOK.": "VOSTOK is aimed at both men and women.",
  "В опросе российских потребителей интерес к шаурме снижался с возрастом.": "In a survey of Russian consumers, interest in shawarma decreased with age.",
  "Привычная еда": "Everyday favourites",
  "Опрошенных назвали шаурму среди часто заказываемых блюд фастфуда.": "of respondents named shawarma among their frequently ordered fast-food dishes.",
  "миллениалов": "millennials",
  "зумеров": "Gen Z",
  "Состав любителей фастфуда в выборке российского опроса 2025 года.": "The composition of fast-food enthusiasts in a 2025 Russian survey sample.",
  "Контекст за рубежом": "The context abroad",
  "тыс. +": "thousand+",
  "По оценке на июль 2024 года, столько уехавших из России после февраля 2022 года оставались за рубежом.": "As of July 2024, an estimated number of people who had left Russia after February 2022 were still living abroad.",
  "Идея VOSTOK — предложить переехавшим знакомую повседневную еду в новой городской среде.": "VOSTOK’s idea is to offer people who have relocated familiar everyday food in a new city.",
  "Задача айдентики": "The identity’s purpose",
  "Транслитерация «Восток» — узнаваемая отсылка для знакомых с русским языком.": "VOSTOK transliterates the Russian word for “East”, a recognisable reference for Russian speakers.",
  "Английские меню и коммуникация — понятное приглашение для местных.": "English-language menus and communications offer a welcoming invitation to locals.",
  "Цель — создать заметный, узнаваемый бренд, который заинтересует обе аудитории.": "The goal is a distinctive, recognisable brand that appeals to both audiences.",
  "Референсы и цвета": "References & colours",
  "Цвета и стилеобразующие элементы берём из восточной керамики и блюд, которые в этой керамике чаще всего случаются.": "Colours and graphic elements draw on Eastern ceramics and the dishes traditionally served in them.",
  "Стилеобразующие элементы, орнаменты": "Graphic elements & ornaments",
  "Гарнитура": "Typeface",
  "Современная и с восточным оттенком.": "Contemporary, with an Eastern character.",
  "Логотип": "Logo",
  "Носители": "Applications",
  "Веб-версия меню": "Web menu",
  "Заказчик хотел минимально тратиться на печать. Меню часто обновляется, поэтому решили сделать QR-код и мобильную версию.": "The client wanted to keep printing costs low. With frequent menu updates, we chose a QR code linking to a mobile menu.",
  "Лаборатория зрения, синестезии и среды": "Laboratory of vision, synaesthesia and environment",
  "Приостановить смену сторис": "Pause stories",
  "Возобновить смену сторис": "Play stories",
  "СНЕДЬ — обложка издания": "SNED — book cover",
  "Путешествие в русскую сказку — обложки путеводителя": "A Journey into a Russian Fairy Tale — guidebook covers",
  "Развороты путеводителя: Муром, отели и Пресня": "Guidebook spreads: Murom, hotels and Presnya",
  "Коммуникации ВТБ Онлайн: внешние каналы, промосторис и дайджесты обновлений.": "VTB Online communications: external channels, promotional stories and updates digests.",
  "Что нового в ВТБ Онлайн — обложка": "What’s new in VTB Online — cover",
  "Дизайн — обложка для внешних каналов": "Design — cover for external channels",
  "Статья «Что нового в ВТБ Онлайн?» на Дзене": "“What’s new in VTB Online?” article on Dzen",
  "Разные прекрасные": "Beautiful in different ways",
  "Для тех, кто ценит эстетику и комфорт": "For those who value aesthetics and comfort",
  "Для заботливых мам": "For caring mothers",
  "С праздником весны, тепла и нежности": "Celebrating spring, warmth and tenderness",
  "Для влюбленных в спорт": "For sports lovers",
  "Для вдохновленных своей красотой": "For those inspired by their beauty",
  "Для тех, кто создает уют": "For those who create a cosy home",
  "Сторис к 8 Марта": "International Women’s Day stories",
  "Сегодня вам можно всё и даже немного больше — праздничная карточка": "Today, anything goes — celebration card",
  "Какой чудесный день — поздравление с 8 Марта": "What a wonderful day — International Women’s Day greeting",
  "Баннер к 8 Марта": "International Women’s Day banner",
  "Дайджест ВТБ Онлайн в Телеграме": "VTB Online digest on Telegram",
  "Карточки дайджеста обновлений ВТБ Онлайн": "VTB Online updates digest cards",
  "Голос кочевников — фестивальные плакаты": "Voice of the Nomads — festival posters",
  "Лаборатория будущего — типографические плакаты": "Laboratory of the Future — typographic posters",
  "Лаборатория будущего — объёмные плакаты": "Laboratory of the Future — 3D posters",
  "Pink Floyd — концертные плакаты": "Pink Floyd — concert posters",
  "Acuvue — серия плакатов": "Acuvue — poster series",
  "Типографические плакаты: модернизм, арт и Вектор": "Typographic posters: Modernism, Art and Vector",
  "Чтецкий вечер — плакаты": "Poetry Evening — posters",
  "VOSTOK — оформление фудтрака": "VOSTOK — food truck branding",
  "Референсы и цвета — восточная керамика и блюда": "References and colours — Eastern ceramics and food",
  "Стилеобразующие элементы VOSTOK": "VOSTOK graphic elements",
  "Орнаменты VOSTOK": "VOSTOK ornaments",
  "Гарнитура Kufam": "Kufam typeface",
  "Логотип VOSTOK food в двух цветовых вариантах": "VOSTOK food logo in two colourways",
  "VOSTOK — одежда и козырёк": "VOSTOK — clothing and visor",
  "VOSTOK — упаковка и посуда": "VOSTOK — packaging and tableware",
  "VOSTOK — фудтрак со стороны выдачи": "VOSTOK — serving side of the food truck",
  "VOSTOK — подача блюд и фирменная упаковка": "VOSTOK — food and branded packaging",
  "Веб-версия меню VOSTOK на мобильных экранах": "VOSTOK web menu on mobile screens"
};
const normalise = value => value.replace(/\s+/g, ' ').trim();
function translate(value) {
  const key = normalise(value);
  if (translations[key]) return translations[key];
  if (/^Проект \d+$/.test(key)) return key.replace('Проект', 'Project');
  if (/^(материал|видео) \d+$/.test(key)) return key.replace('материал', 'visual').replace('видео', 'video');
  if (key.includes(' — ')) return key.split(' — ').map(translate).join(' — ');
  return key;
}
let saved;
try { saved = localStorage.getItem('portfolio-language'); } catch (_) {}
const requested = new URLSearchParams(location.search).get('lang');
const language = ['en','ru'].includes(requested) ? requested : (saved === 'ru' ? 'ru' : 'en');
document.documentElement.lang = language;
try { localStorage.setItem('portfolio-language', language); } catch (_) {}
function translateText(node) {
  if (!node.nodeValue || !/[А-Яа-яЁё]/.test(node.nodeValue) || node.parentElement?.closest('script,style,code,pre')) return;
  const original = node.nodeValue;
  const translated = translate(original);
  if (translated !== normalise(original)) {
    const leading = original.match(/^\s*/)[0];
    const trailing = original.match(/\s*$/)[0];
    node.nodeValue = leading + translated + trailing;
  }
}
function translateElement(element) {
  for (const attr of ['alt','aria-label','title','content']) {
    if (!element.hasAttribute(attr)) continue;
    const original = element.getAttribute(attr);
    if (!/[А-Яа-яЁё]/.test(original)) continue;
    const translated = translate(original);
    if (translated !== normalise(original)) element.setAttribute(attr, translated);
  }
}
function translateTree(root) {
  if(root.nodeType === Node.TEXT_NODE) {translateText(root); return;}
  if(root.nodeType !== Node.ELEMENT_NODE) return;
  translateElement(root);
  root.querySelectorAll('[alt],[aria-label],[title],meta[content]').forEach(translateElement);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node; while ((node=walker.nextNode())) translateText(node);
}
if(language === 'en') translateTree(document.documentElement);
const header = document.querySelector('.home-header,.unified-header');
if(header) {
  const firstLink = header.querySelector('a');
  if(firstLink) {
    const group = document.createElement('div');
    group.className = 'locale-nav';
    firstLink.before(group);
    group.append(firstLink);
    const toggle = document.createElement('a');
    const other = language === 'en' ? 'ru' : 'en';
    const target = new URL(location.href);
    target.searchParams.set('lang',other);
    toggle.href = target.href;
    toggle.className = 'language-toggle';
    toggle.textContent = other;
    toggle.lang = other;
    toggle.hreflang = other;
    toggle.setAttribute('aria-label',other === 'ru' ? 'Перейти на русский' : 'Switch to English');
    group.append(toggle);
  }
}
document.querySelectorAll('a[href]').forEach(link => {
  if(link.classList.contains('language-toggle')) return;
  const href = link.getAttribute('href');
  if(!href || href.startsWith('#')) return;
  const target = new URL(href,location.href);
  if(target.origin !== location.origin || !target.pathname.startsWith('/mkudryashova_portfolio/')) return;
  if(!target.pathname.endsWith('/') && !target.pathname.endsWith('.html')) return;
  target.searchParams.set('lang',language);
  link.href = target.href;
});
if(language === 'en') {
  new MutationObserver(records => {
    for(const record of records) {
      if(record.type === 'characterData') translateText(record.target);
      else record.addedNodes.forEach(translateTree);
    }
  }).observe(document.body,{subtree:true,childList:true,characterData:true});
}
})();
