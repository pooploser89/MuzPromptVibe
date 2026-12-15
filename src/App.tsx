import { useState, useMemo } from "react";

// Все ноты включая полутона
const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

// Данные жанров
interface GenreData {
  description: string;
  mainStyles: string[];
  subGenres: string[];
}

const GENRES_DATA: Record<string, GenreData> = {
  "Поп-музыка": {
    description: "Чистая, мелодичная, с акцентом на вокал и хуки.",
    mainStyles: ["Pop", "Indie Pop", "Synth-pop", "Dream Pop", "Electropop"],
    subGenres: ["Chamber Pop", "K-Pop", "Europop", "Dance-pop", "Bedroom Pop", "Lo-fi Pop"],
  },
  "Рок и Альтернатива": {
    description: "Энергия, живые инструменты, гитарные риффы.",
    mainStyles: ["Alternative Rock", "Indie Rock", "Pop Rock", "Classic Rock"],
    subGenres: ["Garage Rock", "Post-Punk Revival", "Shoegaze", "Grunge", "Math Rock", "Pop-Punk", "Surf Rock", "Heartland Rock", "Arena Rock"],
  },
  "Электронная музыка": {
    description: "Синтезаторы, драм-машины, атмосферность или танцевальность.",
    mainStyles: ["Electronic", "House", "Techno", "Synthwave", "Ambient"],
    subGenres: ["Deep House", "Tech House", "Lo-Fi House", "Drum and Bass (DnB)", "IDM (Intelligent Dance Music)", "Glitch", "Downtempo", "Chillwave", "Vaporwave", "Trance"],
  },
  "Хип-хоп и Рэп": {
    description: "Ритмичный вокал, биты, семплы.",
    mainStyles: ["Hip-Hop", "Rap", "Trap"],
    subGenres: ["Lo-Fi Hip Hop", "Boom Bap", "Cloud Rap", "Drill", "Conscious Hip-Hop", "Jazz Rap", "Phonk"],
  },
  "R&B, Соул и Фанк": {
    description: "Грув, эмоциональный вокал, ритмичная основа.",
    mainStyles: ["R&B", "Soul", "Funk", "Neo-Soul"],
    subGenres: ["Contemporary R&B", "Motown", "Quiet Storm", "P-Funk", "Alternative R&B"],
  },
  "Фолк и Акустика": {
    description: "Органическое звучание, струнные, интимная атмосфера.",
    mainStyles: ["Folk", "Indie Folk", "Acoustic", "Singer-Songwriter"],
    subGenres: ["Americana", "Country Folk", "Celtic", "Chamber Folk", "Bluegrass", "Acoustic Pop"],
  },
  "Кинематографичная и Инструментальная": {
    description: "Эпичность, саундтрековость, отсутствие вокала (или минимальный).",
    mainStyles: ["Cinematic", "Orchestral", "Soundtrack", "Ambient"],
    subGenres: ["Epic Music", "Neo-Classical", "Dark Ambient", "Spaghetti Western", "Hans Zimmer Style", "Post-Rock (инструментальный)"],
  },
  "Джаз и Блюз": {
    description: "Импровизация, сложные гармонии, «живое» звучание.",
    mainStyles: ["Jazz", "Blues", "Blues Rock"],
    subGenres: ["Smooth Jazz", "Jazz Fusion", "Cool Jazz", "Delta Blues", "Chicago Blues", "Swing"],
  },
  "Метал и Тяжелая музыка": {
    description: "Высокая энергия, дисторшн, агрессивная подача.",
    mainStyles: ["Heavy Metal", "Hard Rock"],
    subGenres: ["Metalcore", "Doom Metal", "Stoner Rock", "Industrial Metal", "Symphonic Metal"],
  },
};

const GENRE_KEYS = Object.keys(GENRES_DATA);

// Инструменты
interface InstrumentSubcategory {
  name: string;
  category: string;
  description: string;
  genres: string[];
}

const INSTRUMENT_CATEGORIES = ["Ритм-секция", "Гармония и Бас", "Мелодия и Текстура"] as const;

const R = "Ритм-секция";
const H = "Гармония и Бас";
const M = "Мелодия и Текстура";

const INSTRUMENT_SUBCATEGORIES: InstrumentSubcategory[] = [
  // Ритм-секция
  { name: "Акустическая ударная установка", category: R, description: "Бочка, рабочий, томы, хай-хэт, крэш/райд", genres: ["Рок и Альтернатива", "Джаз и Блюз", "Метал и Тяжелая музыка"] },
  { name: "Перкуссия (тамбурин)", category: R, description: "Дополнительный ритмический слой", genres: ["Рок и Альтернатива"] },
  { name: "Драм-машина (808, 909)", category: R, description: "Сэмплированные ударные для поп-продакшена", genres: ["Поп-музыка"] },
  { name: "Программируемые ударные", category: R, description: "Гибкие паттерны с точной настройкой", genres: ["Поп-музыка", "Электронная музыка"] },
  { name: "Легкая перкуссия (шейкеры, claps)", category: R, description: "Воздушный ритмический слой", genres: ["Поп-музыка"] },
  { name: "Этническая перкуссия (конги, бонги)", category: R, description: "Органические ритмические текстуры", genres: ["Электронная музыка"] },
  { name: "Сэмплированные ударные (boom bap, trap)", category: R, description: "Характерные хип-хоп и трэп паттерны", genres: ["Хип-хоп и Рэп"] },
  { name: "Живая ударная с грувом", category: R, description: "Tight snare, ghost notes — акцент на feel", genres: ["R&B, Соул и Фанк"] },
  { name: "Перкуссия (конги, кахон, клаве)", category: R, description: "Латиноамериканские и карибские ритмы", genres: ["R&B, Соул и Фанк"] },
  { name: "Легкая акустическая перкуссия", category: R, description: "Бубен, шейкер, кахон — мягкий ритм", genres: ["Фолк и Акустика"] },
  { name: "Мягкая ударная с щетками (brushes)", category: R, description: "Тихое, текстурное звучание", genres: ["Фолк и Акустика", "Джаз и Блюз"] },
  { name: "Оркестровая перкуссия", category: R, description: "Таймпани, гран-касса, тау-гунг", genres: ["Кинематографичная и Инструментальная"] },
  { name: "Эпичные гибридные ударные (taiko)", category: R, description: "Масштабные cinematic-ударные", genres: ["Кинематографичная и Инструментальная"] },
  { name: "Акустическая ударная с двойной бочкой", category: R, description: "Double kick, мощные тарелки (china, crash)", genres: ["Метал и Тяжелая музыка"] },

  // Гармония и Бас
  { name: "Бас-гитара (пальцы/медиатор)", category: H, description: "Мягкость или атака в зависимости от техники", genres: ["Рок и Альтернатива"] },
  { name: "Ритм-электрогитара (clean, crunch, overdrive)", category: H, description: "Аккордовая основа с разной степенью перегруза", genres: ["Рок и Альтернатива"] },
  { name: "Акустическая гитара (для динамики)", category: H, description: "Органическое звучание для контраста", genres: ["Рок и Альтернатива"] },
  { name: "Синтезаторный суб-бас (sub-bass)", category: H, description: "Глубокие низкие частоты", genres: ["Поп-музыка"] },
  { name: "Акустическое/электрическое пианино", category: H, description: "Классическое гармоническое сопровождение", genres: ["Поп-музыка"] },
  { name: "Чистая электрогитара (funk-бой, арпеджио)", category: H, description: "Ритмичные или мелодические гитарные партии", genres: ["Поп-музыка"] },
  { name: "Аналоговые/цифровые бас-синтезаторы", category: H, description: "Moog bass, Reese bass — глубокие суб-частоты", genres: ["Электронная музыка"] },
  { name: "Глубокий 808-й бас", category: H, description: "С дисторшном или слайдами — основа хип-хопа", genres: ["Хип-хоп и Рэп"] },
  { name: "Сэмплированные клавишные (Rhodes, пианино)", category: H, description: "Мрачное пианино или тёплый Rhodes", genres: ["Хип-хоп и Рэп"] },
  { name: "Зацикленные гитарные лупы", category: H, description: "Повторяющиеся гитарные фрагменты", genres: ["Хип-хоп и Рэп"] },
  { name: "Слэп-бас / гладкий электрический бас", category: H, description: "Фанковый или соул-бас", genres: ["R&B, Соул и Фанк"] },
  { name: "Ритм-гитара (chicken scratch, funk-аккорды)", category: H, description: "Ритмичные гитарные партии в стиле фанк", genres: ["R&B, Соул и Фанк"] },
  { name: "Электрическое пианино (Rhodes, Wurlitzer)", category: H, description: "Тёплое винтажное звучание", genres: ["R&B, Соул и Фанк", "Джаз и Блюз"] },
  { name: "Акустическая гитара (сталь/нейлон)", category: H, description: "Основной гармонический инструмент фолка", genres: ["Фолк и Акустика"] },
  { name: "Контрабас / акустический бас", category: H, description: "Органичное низкое звучание", genres: ["Фолк и Акустика", "Джаз и Блюз"] },
  { name: "Мандолина / банджо", category: H, description: "Характерные фолковые инструменты", genres: ["Фолк и Акустика"] },
  { name: "Контрабасы, виолончели", category: H, description: "Низкие оркестровые голоса", genres: ["Кинематографичная и Инструментальная"] },
  { name: "Низкие медные духовые (валторны, тромбоны)", category: H, description: "Мощное оркестровое звучание", genres: ["Кинематографичная и Инструментальная"] },
  { name: "Синтезаторные суб-басы (трейлерные)", category: H, description: "Для эпичной трейлерной музыки", genres: ["Кинематографичная и Инструментальная"] },
  { name: "Контрабас (walking bass)", category: H, description: "Классический джазовый бас", genres: ["Джаз и Блюз"] },
  { name: "Ритм-гитара (джазовые аккорды, clean)", category: H, description: "Компинг в джазовом стиле", genres: ["Джаз и Блюз"] },
  { name: "Фортепиано (компинг)", category: H, description: "Гармоническая основа джаза", genres: ["Джаз и Блюз"] },
  { name: "Бас-гитара с дисторшном", category: H, description: "Агрессивный бас для тяжёлой музыки", genres: ["Метал и Тяжелая музыка"] },
  { name: "Ритм-электрогитара (high gain, palm-muted)", category: H, description: "Drop-тюнинг, мощные риффы", genres: ["Метал и Тяжелая музыка"] },

  // Мелодия и Текстура
  { name: "Соло-электрогитара (distortion, delay)", category: M, description: "Лидирующие гитарные партии с эффектами", genres: ["Рок и Альтернатива"] },
  { name: "Клавишные (Хаммонд, Rhodes)", category: M, description: "Орган или электропианино как текстурный элемент", genres: ["Рок и Альтернатива"] },
  { name: "Бэк-вокал (текстурный)", category: M, description: "Вокальные слои как часть аранжировки", genres: ["Рок и Альтернатива"] },
  { name: "Синтезаторные пэды (pads)", category: M, description: "Атмосферные подложки", genres: ["Поп-музыка", "Электронная музыка"] },
  { name: "Арпеджиаторы", category: M, description: "Автоматические арпеджио для движения", genres: ["Поп-музыка", "Электронная музыка"] },
  { name: "Струнная секция (для припевов)", category: M, description: "Эпичные струнные для эмоциональных моментов", genres: ["Поп-музыка"] },
  { name: "Многослойный бэк-вокал", category: M, description: "Плотные вокальные гармонии", genres: ["Поп-музыка"] },
  { name: "Ведущие синтезаторы (lead synth)", category: M, description: "Главные мелодические синтезаторные партии", genres: ["Электронная музыка"] },
  { name: "Глитч-эффекты", category: M, description: "Цифровые артефакты и текстуры", genres: ["Электронная музыка"] },
  { name: "Вокальные чопы (vocal chops)", category: M, description: "Нарезанные вокальные семплы как инструмент", genres: ["Электронная музыка"] },
  { name: "Атмосферные дроны (drones)", category: M, description: "Длительные звуковые полотна", genres: ["Электронная музыка"] },
  { name: "FX-свипы и райзеры", category: M, description: "Переходные эффекты для построения", genres: ["Электронная музыка"] },
  { name: "Сэмплированные духовые/струнные", category: M, description: "Оркестровые семплы в хип-хопе", genres: ["Хип-хоп и Рэп"] },
  { name: "Синтезаторные лиды", category: M, description: "Мелодические синтезаторные линии", genres: ["Хип-хоп и Рэп"] },
  { name: "Вокальные эдлибы (ad-libs)", category: M, description: "Импровизационные вокальные вставки", genres: ["Хип-хоп и Рэп"] },
  { name: "Виниловый шум / шум дождя", category: M, description: "Атмосферные текстуры", genres: ["Хип-хоп и Рэп"] },
  { name: "Духовая секция (труба, саксофон, тромбон)", category: M, description: "Мощные духовые аранжировки", genres: ["R&B, Соул и Фанк"] },
  { name: "Струнные (для соул-баллад)", category: M, description: "Нежные струнные для эмоциональных моментов", genres: ["R&B, Соул и Фанк"] },
  { name: "Многоголосый бэк-вокал", category: M, description: "Богатые вокальные гармонии", genres: ["R&B, Соул и Фанк"] },
  { name: "Скрипка / виолончель", category: M, description: "Классические струнные инструменты", genres: ["Фолк и Акустика"] },
  { name: "Флейта / губная гармоника", category: M, description: "Воздушные мелодические инструменты", genres: ["Фолк и Акустика", "Джаз и Блюз"] },
  { name: "Мягкое акустическое пианино", category: M, description: "Деликатное фортепианное звучание", genres: ["Фолк и Акустика"] },
  { name: "Полная струнная секция (скрипки, альты)", category: M, description: "Богатое оркестровое звучание", genres: ["Кинематографичная и Инструментальная"] },
  { name: "Валторны", category: M, description: "Тёплые медные духовые", genres: ["Кинематографичная и Инструментальная"] },
  { name: "Эпический хор (choir)", category: M, description: "Масштабные хоровые партии", genres: ["Кинематографичная и Инструментальная", "Метал и Тяжелая музыка"] },
  { name: "Одиночное фортепиано", category: M, description: "Интимное сольное звучание", genres: ["Кинематографичная и Инструментальная"] },
  { name: "Саксофон (тенор, альт)", category: M, description: "Выразительный духовой инструмент", genres: ["Джаз и Блюз"] },
  { name: "Труба / тромбон", category: M, description: "Яркие медные духовые", genres: ["Джаз и Блюз"] },
  { name: "Кларнет", category: M, description: "Тёплый деревянный духовой", genres: ["Джаз и Блюз"] },
  { name: "Вибрафон", category: M, description: "Перкуссионный инструмент с мечтательным звучанием", genres: ["Джаз и Блюз"] },
  { name: "Соло-электрогитара (shredding, wah-wah)", category: M, description: "Виртуозные гитарные соло", genres: ["Метал и Тяжелая музыка"] },
  { name: "Симфонические элементы (оркестр, хор)", category: M, description: "Для симфо-метала", genres: ["Метал и Тяжелая музыка"] },
  { name: "Индустриальные синтезаторы", category: M, description: "Мрачные электронные текстуры", genres: ["Метал и Тяжелая музыка"] },
];

// Записи
const RECORDING_OPTIONS: { name: string; description: string }[] = [
  { name: "Винтажная аналоговая запись", description: "Теплое, слегка «грязное» звучание 60-70-х" },
  { name: "Кристально чистая студийная запись", description: "Hi-fi, идеальный баланс" },
  { name: "Живое концертное звучание", description: "Ощущение присутствия в зале, естественный шум" },
  { name: "Lo-fi / Кассетная эстетика", description: "Приглушенные высокие частоты, шипение, домашняя атмосфера" },
  { name: "Интимная домашняя запись", description: "Bedroom pop, очень близкий микрофон, минимальная обработка" },
  { name: "Пространственная запись с реверберацией", description: "Звук большого зала или церкви" },
  { name: "Агрессивная, перегруженная запись", description: "Максимальная плотность, дисторшн на всех слоях" },
  { name: "Гибридная запись", description: "Сочетание живых акустических инструментов с чистой электронной полировкой" },
  { name: "Минималистичная, «сухая» запись", description: "Почти без реверберации, каждый инструмент слышен отдельно" },
  { name: "Кинематографичная, оркестровая запись", description: "Масштабная, с глубоким динамическим диапазоном" },
];

// Методы
const METHODS_OPTIONS: { name: string; description: string }[] = [
  { name: "Динамический контраст", description: "Резкие переходы от очень тихих к очень громким частям" },
  { name: "Широкое стереопанорамирование", description: "Инструменты максимально разведены по левому и правому каналу" },
  { name: "Ленточная сатурация", description: "Добавление гармоник для «теплоты» и легкого перегруза" },
  { name: "Эффект «Стены звука»", description: "Многослойное наложение одинаковых партий для монолитного звучания" },
  { name: "Двойное дублирование (Double Tracking)", description: "Для вокала или гитар — эффект хора/ширины" },
  { name: "Sidechain-компрессия", description: "Пульсирующий эффект, когда бас/синт «приседают» под удар бочки" },
  { name: "Виниловый шум и пленочные артефакты", description: "Crackle, wow & flutter для ретро-ощущения" },
  { name: "Фильтровые свипы (Filter sweeps)", description: "Плавное открытие или закрытие частот для создания напряжения" },
  { name: "Глитч-эффекты и цифровые артефакты", description: "Намеренные цифровые сбои, заикания, микро-паузы" },
  { name: "Пространственная реверберация (Hall/Plate)", description: "Ощущение огромного, объемного помещения" },
];

// Настроение и энергия
const MOOD_OPTIONS: { name: string; description: string }[] = [
  { name: "Меланхоличное и созерцательное", description: "Главная эмоция" },
  { name: "Эпичное и триумфальное", description: "Главная эмоция" },
  { name: "Мрачное, нуарное и тревожное", description: "Главная эмоция" },
  { name: "Игривое, беззаботное и легкое", description: "Главная эмоция" },
  { name: "Агрессивное, бунтарское и неистовое", description: "Главная эмоция" },
  { name: "Романтичное, нежное и чувственное", description: "Главная эмоция" },
  { name: "Ностальгическое и теплое", description: "Главная эмоция" },
  { name: "Мистическое, загадочное и потустороннее", description: "Главная эмоция" },
  { name: "Эйфорическое и вдохновляющее", description: "Главная эмоция" },
  { name: "Холодное, отстраненное и футуристичное", description: "Главная эмоция" },
];

const ENERGY_OPTIONS: { name: string; description: string }[] = [
  { name: "Низкий, медитативный и спокойный", description: "Как энергия ведет себя в треке" },
  { name: "Умеренный, ровный и расслабленный (chill)", description: "Как энергия ведет себя в треке" },
  { name: "Высокий, неуклонно нарастающий (крещендо)", description: "Как энергия ведет себя в треке" },
  { name: "Взрывной, с резкими динамическими пиками и дропами", description: "Как энергия ведет себя в треке" },
  { name: "Пульсирующий, гипнотический и монотонный", description: "Как энергия ведет себя в треке" },
  { name: "Агрессивный, хаотичный и сбивчивый", description: "Как энергия ведет себя в треке" },
  { name: "Волнообразный (плавное чередование спокойных куплетов и мощных припевов)", description: "Как энергия ведет себя в треке" },
  { name: "Легкий, воздушный и парящий (без тяжелых низких частот)", description: "Как энергия ведет себя в треке" },
  { name: "Напряженный, сдерживаемый, готовый к взрыву", description: "Как энергия ведет себя в треке" },
  { name: "Масштабно-грандиозный на протяжении всего трека (без спадов)", description: "Как энергия ведет себя в треке" },
];

const CHARACTER_OPTIONS: { name: string; description: string }[] = [
  { name: "Кинематографичный", description: "Описательные прилагательные для вайба" },
  { name: "Гимновый (anthemic, стадионный)", description: "Описательные прилагательные для вайба" },
  { name: "Интимный и камерный", description: "Описательные прилагательные для вайба" },
  { name: "Грубоватый (gritty) и сырой", description: "Описательные прилагательные для вайба" },
  { name: "Полированный и радиоформатный", description: "Описательные прилагательные для вайба" },
  { name: "Экспериментальный и авангардный", description: "Описательные прилагательные для вайба" },
  { name: "Танцевальный и грувовый (groovy)", description: "Описательные прилагательные для вайба" },
  { name: "Мотивационный и воодушевляющий", description: "Описательные прилагательные для вайба" },
  { name: "Социально-ориентированный и протестный", description: "Описательные прилагательные для вайба" },
  { name: "Сказочный, волшебный или сюрреалистичный", description: "Описательные прилагательные для вайба" },
];

const ATMOSPHERE_OPTIONS: { name: string; description: string }[] = [
  { name: "Дымная, нуарная обстановка маленького городка, где витают слухи", description: "Короткая визуальная или сенсорная зарисовка сцены" },
  { name: "Ощущение ночной поездки по пустой трассе под неоновыми огнями", description: "Короткая визуальная или сенсорная зарисовка сцены" },
  { name: "Солнечное утро на побережье, запах моря и легкого бриза", description: "Короткая визуальная или сенсорная зарисовка сцены" },
  { name: "Мрачный, заброшенный индустриальный склад с эхом капель", description: "Короткая визуальная или сенсорная зарисовка сцены" },
  { name: "Эпичное поле битвы перед решающей, неизбежной схваткой", description: "Короткая визуальная или сенсорная зарисовка сцены" },
  { name: "Уютная комната с камином, мягкий свет и запах старой бумаги", description: "Короткая визуальная или сенсорная зарисовка сцены" },
  { name: "Футуристический киберпанк-город под проливным кислотным дождем", description: "Короткая визуальная или сенсорная зарисовка сцены" },
  { name: "Затерянный в густом тумане древний, мистический лес", description: "Короткая визуальная или сенсорная зарисовка сцены" },
  { name: "Переполненный энергией и пылью летний музыкальный фестиваль", description: "Короткая визуальная или сенсорная зарисовка сцены" },
  { name: "Абстрактное космическое пространство, полное чувство невесомости и тишины", description: "Короткая визуальная или сенсорная зарисовка сцены" },
];

// Структурные элементы
const STRUCTURAL_ELEMENTS = [
  { key: "intro", name: "Вступление" },
  { key: "verse", name: "Куплет" },
  { key: "chorus", name: "Припев" },
  { key: "bridge", name: "Переходная часть" },
  { key: "outro", name: "Финал" },
];

// Вокал
const OTHER_OPTION = "Другое";

const VOCAL_GENDER = ["мужской", "женский", "дуэт (м/ж)", "дуэт (м/м или ж/ж)", "хор", "детский"];
const VOCAL_TIMBRE = ["хриплый / с хрипотцой", "бархатный", "воздушный / эфирный", "пронзительный", "глубокий (бас/баритон)", "высокий (тенор/сопрано)", "с придыханием", "зернистый", OTHER_OPTION];
const VOCAL_MANNER = ["речитатив", "плавное легато", "эмоциональный надрыв", "шёпот", "скрим / гроул", "разговорная подача", "энергичная скандировка", "мелизматичная (с украшениями)", OTHER_OPTION];
const VOCAL_EFFECTS = ["двойное дублирование (double tracking)", "легкий автотюн", "агрессивный автотюн (T-Pain style)", "широкая реверберация (hall/plate)", "эффект телефона (band-pass filter)", "вокальный дисторшн", "эхо (delay)", "хорус", OTHER_OPTION];

interface SelectedGenre {
  genre: string;
  mainStyle: string;
  subGenre: string;
}

interface Instrument {
  category: string;
  subOption: string;
}

interface StructuralElement {
  element: string;
  description: string;
}

interface Vocal {
  gender: string;
  timbre: string;
  manner: string;
  effects: string;
}

function getGenreMessage(count: number): string {
  if (count === 0) return "";
  if (count <= 2) return "Отлично!";
  if (count === 3) return "Ух, очень необычно!";
  if (count <= 5) return "Такого мир еще не слышал";
  return "Зря, зря";
}

export default function App() {
  const [selectedGenres, setSelectedGenres] = useState<SelectedGenre[]>([]);
  const [tempo, setTempo] = useState<string>("");
  const [key, setKey] = useState<string>("");
  const [keyMode, setKeyMode] = useState<string>("");
  const [timeSignature, setTimeSignature] = useState<string>("4/4");
  const [instruments, setInstruments] = useState<Instrument[]>([]);
  const [recording, setRecording] = useState<string>("");
  const [methods, setMethods] = useState<string[]>([]);
  const [mood, setMood] = useState<string>("");
  const [energy, setEnergy] = useState<string>("");
  const [character, setCharacter] = useState<string[]>([]);
  const [atmosphere, setAtmosphere] = useState<string>("");
  const [context, setContext] = useState<string>("");
  const [structuralElements, setStructuralElements] = useState<StructuralElement[]>([]);
  const [showVocal, setShowVocal] = useState<boolean>(false);
  const [vocals, setVocals] = useState<Vocal[]>([]);
  const [copied, setCopied] = useState<boolean>(false);
  
  // Состояния для пользовательских значений "Другое"
  const [customGenreMainStyle, setCustomGenreMainStyle] = useState<Record<string, string>>({});
  const [customGenreSubGenre, setCustomGenreSubGenre] = useState<Record<string, string>>({});
  const [customInstrumentSubOption, setCustomInstrumentSubOption] = useState<Record<number, string>>({});
  const [customRecording, setCustomRecording] = useState<string>("");
  const [customMood, setCustomMood] = useState<string>("");
  const [customEnergy, setCustomEnergy] = useState<string>("");
  const [customAtmosphere, setCustomAtmosphere] = useState<string>("");
  const [customVocalTimbre, setCustomVocalTimbre] = useState<Record<number, string>>({});
  const [customVocalManner, setCustomVocalManner] = useState<Record<number, string>>({});
  const [customVocalEffects, setCustomVocalEffects] = useState<Record<number, string>>({});

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) => {
      const exists = prev.find((g) => g.genre === genre);
      if (exists) return prev.filter((g) => g.genre !== genre);
      return [...prev, { genre, mainStyle: "", subGenre: "" }];
    });
  };

  const updateGenreMainStyle = (genre: string, mainStyle: string) => {
    setSelectedGenres((prev) => prev.map((g) => (g.genre === genre ? { ...g, mainStyle, subGenre: "" } : g)));
    if (mainStyle !== OTHER_OPTION) {
      setCustomGenreMainStyle((prev) => {
        const next = { ...prev };
        delete next[genre];
        return next;
      });
    }
  };

  const updateGenreSubGenre = (genre: string, subGenre: string) => {
    setSelectedGenres((prev) => prev.map((g) => (g.genre === genre ? { ...g, subGenre } : g)));
    if (subGenre !== OTHER_OPTION) {
      setCustomGenreSubGenre((prev) => {
        const next = { ...prev };
        delete next[genre];
        return next;
      });
    }
  };

  const handleTempoChange = (value: string) => {
    if (value === "" || (/^\d+$/.test(value) && parseInt(value) > 0)) setTempo(value);
  };

  const getSubcategoriesForCategory = (category: string): InstrumentSubcategory[] => {
    const selectedGenreNames = selectedGenres.map((g) => g.genre);
    const filtered = INSTRUMENT_SUBCATEGORIES.filter((sub) => sub.category === category);
    return filtered.sort((a, b) => {
      const aDesired = a.genres.some((g) => selectedGenreNames.includes(g));
      const bDesired = b.genres.some((g) => selectedGenreNames.includes(g));
      if (aDesired && !bDesired) return -1;
      if (!aDesired && bDesired) return 1;
      return 0;
    });
  };

  const isSubcategoryDesired = (sub: InstrumentSubcategory): boolean => {
    const selectedGenreNames = selectedGenres.map((g) => g.genre);
    return sub.genres.some((g) => selectedGenreNames.includes(g));
  };

  const addInstrument = () => setInstruments([...instruments, { category: "", subOption: "" }]);

  const updateInstrumentCategory = (index: number, category: string) => {
    const updated = [...instruments];
    updated[index] = { category, subOption: "" };
    setInstruments(updated);
  };

  const updateInstrumentSubOption = (index: number, subOption: string) => {
    const updated = [...instruments];
    updated[index] = { ...updated[index], subOption };
    setInstruments(updated);
    if (subOption !== OTHER_OPTION) {
      setCustomInstrumentSubOption((prev) => {
        const next = { ...prev };
        delete next[index];
        return next;
      });
    }
  };

  const toggleCharacter = (char: string) => {
    setCharacter((prev) => {
      if (prev.includes(char)) return prev.filter((c) => c !== char);
      if (prev.length >= 3) return prev;
      return [...prev, char];
    });
  };

  const toggleMethod = (method: string) => {
    setMethods((prev) => {
      if (prev.includes(method)) return prev.filter((m) => m !== method);
      if (prev.length >= 4) return prev;
      return [...prev, method];
    });
  };

  const addStructuralElement = () => setStructuralElements([...structuralElements, { element: "", description: "" }]);

  const updateStructuralElement = (index: number, element: string) => {
    const updated = [...structuralElements];
    updated[index] = { element, description: "" };
    setStructuralElements(updated);
  };

  const updateStructuralDescription = (index: number, description: string) => {
    const updated = [...structuralElements];
    updated[index] = { ...updated[index], description };
    setStructuralElements(updated);
  };

  const addVocal = () => setVocals([...vocals, { gender: "", timbre: "", manner: "", effects: "" }]);

  const updateVocal = (index: number, field: keyof Vocal, value: string) => {
    const updated = [...vocals];
    updated[index] = { ...updated[index], [field]: value };
    setVocals(updated);
    if (value !== OTHER_OPTION) {
      if (field === "timbre") {
        setCustomVocalTimbre((prev) => {
          const next = { ...prev };
          delete next[index];
          return next;
        });
      } else if (field === "manner") {
        setCustomVocalManner((prev) => {
          const next = { ...prev };
          delete next[index];
          return next;
        });
      } else if (field === "effects") {
        setCustomVocalEffects((prev) => {
          const next = { ...prev };
          delete next[index];
          return next;
        });
      }
    }
  };

  const buildPrompt = (): string => {
    const infoTrack: Record<string, unknown> = {};
    if (selectedGenres.length > 0) {
      infoTrack.жанр = selectedGenres.map((sg) => {
        const obj: Record<string, string> = { название: sg.genre };
        if (sg.mainStyle) {
          obj.основной_стиль = sg.mainStyle === OTHER_OPTION ? (customGenreMainStyle[sg.genre] || "") : sg.mainStyle;
        }
        if (sg.subGenre) {
          obj.поджанр = sg.subGenre === OTHER_OPTION ? (customGenreSubGenre[sg.genre] || "") : sg.subGenre;
        }
        return obj;
      });
    }
    if (tempo) infoTrack.темп = tempo;
    const tonality = key ? (keyMode ? `${key} ${keyMode}` : key) : "";
    if (tonality) infoTrack.тональность = tonality;
    if (timeSignature) infoTrack.размерность = timeSignature;

    const instrumentsObj: Record<string, Record<string, string>> = {};
    instruments.forEach((inst, i) => {
      if (inst.category || inst.subOption) {
        const subOptionValue = inst.subOption === OTHER_OPTION ? (customInstrumentSubOption[i] || "") : inst.subOption;
        const name = subOptionValue || `инструмент_${i + 1}`;
        const obj: Record<string, string> = {};
        if (inst.category) obj.тип = inst.category;
        instrumentsObj[name] = obj;
      }
    });

    const techniques: Record<string, unknown> = {};
    if (recording) {
      techniques.запись = recording === OTHER_OPTION ? customRecording : recording;
    }
    if (methods.length > 0) techniques.методы = methods;

    const moodEnergy: Record<string, unknown> = {};
    if (mood) {
      moodEnergy.основное_настроение = mood === OTHER_OPTION ? customMood : mood;
    }
    if (energy) {
      moodEnergy.уровень_энергии = energy === OTHER_OPTION ? customEnergy : energy;
    }
    if (character.length > 0) moodEnergy.характер = character;
    if (atmosphere) {
      moodEnergy.атмосфера = atmosphere === OTHER_OPTION ? customAtmosphere : atmosphere;
    }

    const structural: Record<string, string> = {};
    if (context) structural.контекст = context;
    structuralElements.forEach((el) => {
      if (el.element) structural[el.element] = el.description;
    });

    const vocalObj: Record<string, Record<string, string>> = {};
    vocals.forEach((v, i) => {
      if (v.gender || v.timbre || v.manner || v.effects) {
        const name = `вокал_${i + 1}`;
        const obj: Record<string, string> = {};
        if (v.gender) obj.пол = v.gender;
        if (v.timbre) {
          obj.тембр = v.timbre === OTHER_OPTION ? (customVocalTimbre[i] || "") : v.timbre;
        }
        if (v.manner) {
          obj.манера_исполнения = v.manner === OTHER_OPTION ? (customVocalManner[i] || "") : v.manner;
        }
        if (v.effects) {
          obj.обработка_и_эффекты = v.effects === OTHER_OPTION ? (customVocalEffects[i] || "") : v.effects;
        }
        vocalObj[name] = obj;
      }
    });

    const pseudoJson: Record<string, unknown> = {};
    if (Object.keys(infoTrack).length > 0) pseudoJson.информация_о_треке = infoTrack;
    if (Object.keys(instrumentsObj).length > 0) pseudoJson.инструменты = instrumentsObj;
    if (Object.keys(techniques).length > 0) pseudoJson.техники_продакшена = techniques;
    if (Object.keys(moodEnergy).length > 0) pseudoJson.настроение_и_энергия = moodEnergy;
    if (Object.keys(structural).length > 0) pseudoJson.структурные_элементы = structural;
    if (Object.keys(vocalObj).length > 0) pseudoJson.вокал = vocalObj;

    return `Создай из этого псевдо-json промпты для генерации музыки на русском и английском. В ответе напиши только промпты, выведи их в отдельных полях с удобной кнопкой копирования.\n\n${JSON.stringify(pseudoJson, null, 2)}`;
  };

  const promptText = useMemo(() => buildPrompt(), [selectedGenres, tempo, key, keyMode, timeSignature, instruments, recording, methods, mood, energy, character, atmosphere, context, structuralElements, vocals, customGenreMainStyle, customGenreSubGenre, customInstrumentSubOption, customRecording, customMood, customEnergy, customAtmosphere, customVocalTimbre, customVocalManner, customVocalEffects]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Не удалось скопировать:", err);
    }
  };

  const genreMessage = getGenreMessage(selectedGenres.length);

  return (
    <div className="min-h-screen text-[#05386b]" style={{ backgroundColor: "#5cdb95" }}>
      <header className="w-full py-3 px-6 md:px-40" style={{ backgroundColor: "#05386b" }}>
        <div className="max-w-4xl mx-auto flex items-center justify-center md:justify-start gap-5">
          <img src="./logo_mus.svg" alt="Логотип" className="hidden md:block w-20 h-20 md:w-40 md:h-40 flex-shrink-0" />
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-5xl font-bold tracking-wide" style={{ color: "#edf5e1" }}>МузПромптВайб</h1>
            <p className="mt-1 text-base md:text-lg tracking-wider" style={{ color: "#8ee4af" }}>Выбрал. Выбрал. Отправил.</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10">
        {/* 1. Информация о треке */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 pb-2" style={{ color: "#05386b", borderBottom: "2px solid #379683" }}>Информация о треке</h2>

          <div className="mb-4">
            <div className="flex items-center gap-3 mb-2">
              <label className="text-sm font-semibold" style={{ color: "#05386b" }}>Жанр</label>
              {genreMessage && <span className="text-sm font-semibold not-italic" style={{ color: "#05386b" }}>{genreMessage}</span>}
            </div>
            <div className="flex flex-wrap gap-2">
              {GENRE_KEYS.map((genre) => (
                <button
                  key={genre}
                  onClick={() => toggleGenre(genre)}
                  className="px-4 py-2 rounded-full border text-sm font-medium transition-all"
                  style={
                    selectedGenres.find((g) => g.genre === genre)
                      ? { backgroundColor: "#05386b", color: "#edf5e1", borderColor: "#05386b" }
                      : { backgroundColor: "#edf5e1", color: "#05386b", borderColor: "#8ee4af" }
                  }
                >
                  {genre}
                </button>
              ))}
            </div>

            {selectedGenres.map((sg) => {
              const data = GENRES_DATA[sg.genre];
              return (
                <div key={sg.genre} className="mt-4 p-4 rounded-xl" style={{ backgroundColor: "#edf5e1", border: "1px solid #8ee4af" }}>
                  <h4 className="font-bold text-base mb-1" style={{ color: "#05386b" }}>{sg.genre}</h4>
                  <p className="text-sm mb-3 italic font-normal" style={{ color: "#05386b" }}>{data.description}</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                      <label className="block text-xs font-semibold mb-1" style={{ color: "#05386b" }}>Основные</label>
                      <select value={sg.mainStyle} onChange={(e) => updateGenreMainStyle(sg.genre, e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none bg-white" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
                        <option value="">Выберите основной стиль</option>
                        {data.mainStyles.map((s) => <option key={s} value={s}>{s}</option>)}
                        <option value={OTHER_OPTION}>{OTHER_OPTION}</option>
                      </select>
                      {sg.mainStyle === OTHER_OPTION && (
                        <input
                          type="text"
                          value={customGenreMainStyle[sg.genre] || ""}
                          onChange={(e) => setCustomGenreMainStyle((prev) => ({ ...prev, [sg.genre]: e.target.value }))}
                          placeholder="Введите свой вариант"
                          className="w-full mt-2 px-4 py-2 border rounded-lg focus:outline-none"
                          style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }}
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs font-semibold mb-1" style={{ color: "#05386b" }}>Поджанры/стили</label>
                      <select value={sg.subGenre} onChange={(e) => updateGenreSubGenre(sg.genre, e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none bg-white" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
                        <option value="">Выберите поджанр/стиль</option>
                        {data.subGenres.map((s) => <option key={s} value={s}>{s}</option>)}
                        <option value={OTHER_OPTION}>{OTHER_OPTION}</option>
                      </select>
                      {sg.subGenre === OTHER_OPTION && (
                        <input
                          type="text"
                          value={customGenreSubGenre[sg.genre] || ""}
                          onChange={(e) => setCustomGenreSubGenre((prev) => ({ ...prev, [sg.genre]: e.target.value }))}
                          placeholder="Введите свой вариант"
                          className="w-full mt-2 px-4 py-2 border rounded-lg focus:outline-none"
                          style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }}
                        />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Темп (BPM)</label>
            <input type="number" min="1" value={tempo} onChange={(e) => handleTempoChange(e.target.value)} placeholder="Введите темп" className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none" style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }} />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Тональность</label>
            <div className="flex items-center gap-3">
              <select value={key} onChange={(e) => setKey(e.target.value)} className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none bg-white" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
                <option value="">Выберите тональность</option>
                {NOTES.map((note) => <option key={note} value={note}>{note}</option>)}
              </select>
              <select value={keyMode} onChange={(e) => setKeyMode(e.target.value)} className="w-32 px-4 py-2 border rounded-lg focus:outline-none bg-white" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
                <option value="">—</option>
                <option value="major">Major</option>
                <option value="minor">Minor</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Размерность</label>
            <input type="text" value={timeSignature} onChange={(e) => setTimeSignature(e.target.value)} className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none" style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }} />
          </div>
        </section>

        {/* 2. Инструменты */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 pb-2" style={{ color: "#05386b", borderBottom: "2px solid #379683" }}>Инструменты</h2>

          <div className="flex flex-wrap items-start gap-4">
            {instruments.map((instrument, index) => {
              const subcategories = instrument.category ? getSubcategoriesForCategory(instrument.category) : [];
              const selectedSub = INSTRUMENT_SUBCATEGORIES.find((s) => s.name === instrument.subOption);
              return (
                <div key={index} className="flex flex-col gap-2">
                  <select value={instrument.category} onChange={(e) => updateInstrumentCategory(index, e.target.value)} className="px-4 py-2 border rounded-lg focus:outline-none bg-white min-w-[180px]" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
                    <option value="">Категория</option>
                    {INSTRUMENT_CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                  <select value={instrument.subOption} onChange={(e) => updateInstrumentSubOption(index, e.target.value)} disabled={!instrument.category} className="px-4 py-2 border rounded-lg focus:outline-none bg-white min-w-[180px] disabled:opacity-50 disabled:cursor-not-allowed" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
                    <option value="">Подкатегория</option>
                    {subcategories.map((sub) => {
                      const desired = isSubcategoryDesired(sub);
                      return <option key={sub.name} value={sub.name}>{desired ? `★ ${sub.name}` : sub.name}</option>;
                    })}
                    <option value={OTHER_OPTION}>{OTHER_OPTION}</option>
                  </select>
                  {instrument.subOption === OTHER_OPTION && (
                    <input
                      type="text"
                      value={customInstrumentSubOption[index] || ""}
                      onChange={(e) => setCustomInstrumentSubOption((prev) => ({ ...prev, [index]: e.target.value }))}
                      placeholder="Введите свой вариант"
                      className="px-4 py-2 border rounded-lg focus:outline-none min-w-[180px]"
                      style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }}
                    />
                  )}
                  {selectedSub && <p className="text-xs mt-1 max-w-[200px] italic font-normal" style={{ color: "#05386b" }}>{selectedSub.description}</p>}
                </div>
              );
            })}
            <button onClick={addInstrument} className="w-10 h-10 flex items-center justify-center rounded-full text-xl font-bold transition-colors self-start mt-1" style={{ backgroundColor: "#379683", color: "#edf5e1" }}>+</button>
          </div>
        </section>

        {/* 3. Техники продакшена */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 pb-2" style={{ color: "#05386b", borderBottom: "2px solid #379683" }}>Техники продакшена</h2>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Запись</label>
            <div className="flex items-start gap-3 flex-wrap">
              <select value={recording} onChange={(e) => { setRecording(e.target.value); if (e.target.value !== OTHER_OPTION) setCustomRecording(""); }} className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none bg-white" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
                <option value="">Выберите запись</option>
                {RECORDING_OPTIONS.map((opt) => <option key={opt.name} value={opt.name}>{opt.name}</option>)}
                <option value={OTHER_OPTION}>{OTHER_OPTION}</option>
              </select>
              {recording === OTHER_OPTION && (
                <input
                  type="text"
                  value={customRecording}
                  onChange={(e) => setCustomRecording(e.target.value)}
                  placeholder="Введите свой вариант"
                  className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none"
                  style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }}
                />
              )}
              {recording && recording !== OTHER_OPTION && <p className="text-sm pt-2 max-w-md italic font-normal" style={{ color: "#05386b" }}>{RECORDING_OPTIONS.find((r) => r.name === recording)?.description}</p>}
            </div>
          </div>

          {recording && (
            <div className="mb-4 p-4 rounded-xl" style={{ backgroundColor: "#edf5e1", border: "1px solid #8ee4af" }}>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold" style={{ color: "#05386b" }}>Методы</label>
                <span className="text-sm font-semibold not-italic" style={{ color: "#05386b" }}>{methods.length}/4</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                {METHODS_OPTIONS.map((opt) => (
                  <button
                    key={opt.name}
                    onClick={() => toggleMethod(opt.name)}
                    disabled={!methods.includes(opt.name) && methods.length >= 4}
                    className="px-4 py-2 rounded-full border text-sm font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    style={methods.includes(opt.name) ? { backgroundColor: "#05386b", color: "#edf5e1", borderColor: "#05386b" } : { backgroundColor: "#edf5e1", color: "#05386b", borderColor: "#8ee4af" }}
                  >
                    {opt.name}
                  </button>
                ))}
              </div>
              {methods.length > 0 && (
                <div className="mt-2">
                  {methods.map((m) => {
                    const found = METHODS_OPTIONS.find((o) => o.name === m);
                    return found ? <p key={m} className="text-xs mb-1 italic font-normal" style={{ color: "#05386b" }}><span className="font-semibold not-italic" style={{ color: "#05386b" }}>{found.name}:</span> {found.description}</p> : null;
                  })}
                </div>
              )}
            </div>
          )}
        </section>

        {/* 4. Настроение и энергия */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 pb-2" style={{ color: "#05386b", borderBottom: "2px solid #379683" }}>Настроение и энергия</h2>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-1" style={{ color: "#05386b" }}>Основное настроение</label>
            <p className="text-xs mb-2 italic font-normal" style={{ color: "#05386b" }}>Главная эмоция</p>
            <select value={mood} onChange={(e) => { setMood(e.target.value); if (e.target.value !== OTHER_OPTION) setCustomMood(""); }} className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none bg-white" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
              <option value="">Выберите настроение</option>
              {MOOD_OPTIONS.map((opt) => <option key={opt.name} value={opt.name}>{opt.name}</option>)}
              <option value={OTHER_OPTION}>{OTHER_OPTION}</option>
            </select>
            {mood === OTHER_OPTION && (
              <input
                type="text"
                value={customMood}
                onChange={(e) => setCustomMood(e.target.value)}
                placeholder="Введите свой вариант"
                className="w-full max-w-xs mt-2 px-4 py-2 border rounded-lg focus:outline-none"
                style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }}
              />
            )}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-1" style={{ color: "#05386b" }}>Уровень энергии</label>
            <p className="text-xs mb-2 italic font-normal" style={{ color: "#05386b" }}>Как энергия ведет себя в треке</p>
            <select value={energy} onChange={(e) => { setEnergy(e.target.value); if (e.target.value !== OTHER_OPTION) setCustomEnergy(""); }} className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none bg-white" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
              <option value="">Выберите уровень</option>
              {ENERGY_OPTIONS.map((opt) => <option key={opt.name} value={opt.name}>{opt.name}</option>)}
              <option value={OTHER_OPTION}>{OTHER_OPTION}</option>
            </select>
            {energy === OTHER_OPTION && (
              <input
                type="text"
                value={customEnergy}
                onChange={(e) => setCustomEnergy(e.target.value)}
                placeholder="Введите свой вариант"
                className="w-full max-w-xs mt-2 px-4 py-2 border rounded-lg focus:outline-none"
                style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }}
              />
            )}
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm font-semibold" style={{ color: "#05386b" }}>Характер</label>
              <span className="text-sm font-semibold not-italic" style={{ color: "#05386b" }}>{character.length}/3</span>
            </div>
            <p className="text-xs mb-2 italic font-normal" style={{ color: "#05386b" }}>Описательные прилагательные для вайба</p>
            <div className="flex flex-wrap gap-2">
              {CHARACTER_OPTIONS.map((char) => (
                <button
                  key={char.name}
                  onClick={() => toggleCharacter(char.name)}
                  disabled={!character.includes(char.name) && character.length >= 3}
                  className="px-4 py-2 rounded-full border text-sm font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  style={character.includes(char.name) ? { backgroundColor: "#05386b", color: "#edf5e1", borderColor: "#05386b" } : { backgroundColor: "#edf5e1", color: "#05386b", borderColor: "#8ee4af" }}
                >
                  {char.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-1" style={{ color: "#05386b" }}>Атмосфера</label>
            <p className="text-xs mb-2 italic font-normal" style={{ color: "#05386b" }}>Короткая визуальная или сенсорная зарисовка сцены</p>
            <select value={atmosphere} onChange={(e) => { setAtmosphere(e.target.value); if (e.target.value !== OTHER_OPTION) setCustomAtmosphere(""); }} className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none bg-white" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
              <option value="">Выберите атмосферу</option>
              {ATMOSPHERE_OPTIONS.map((opt) => <option key={opt.name} value={opt.name}>{opt.name}</option>)}
              <option value={OTHER_OPTION}>{OTHER_OPTION}</option>
            </select>
            {atmosphere === OTHER_OPTION && (
              <input
                type="text"
                value={customAtmosphere}
                onChange={(e) => setCustomAtmosphere(e.target.value)}
                placeholder="Введите свой вариант"
                className="w-full max-w-xs mt-2 px-4 py-2 border rounded-lg focus:outline-none"
                style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }}
              />
            )}
          </div>
        </section>

        {/* 5. Структурные элементы */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 pb-2" style={{ color: "#05386b", borderBottom: "2px solid #379683" }}>Структурные элементы</h2>

          <div className="mb-4">
            <div className="flex items-center gap-3 mb-2">
              <label className="text-sm font-semibold" style={{ color: "#05386b" }}>Контекст</label>
              <span className="text-xs italic font-normal" style={{ color: "#05386b" }}>Краткое резюме развития всего трека</span>
            </div>
            <input type="text" value={context} onChange={(e) => setContext(e.target.value)} placeholder="Введите контекст" className="w-full px-4 py-2 border rounded-lg focus:outline-none" style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }} />
          </div>

          <div className="flex flex-wrap items-start gap-4">
            {structuralElements.map((el, index) => (
              <div key={index} className="flex flex-col gap-2">
                <select value={el.element} onChange={(e) => updateStructuralElement(index, e.target.value)} className="px-4 py-2 border rounded-lg focus:outline-none bg-white min-w-[150px]" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
                  <option value="">Элемент</option>
                  {STRUCTURAL_ELEMENTS.map((opt) => <option key={opt.key} value={opt.key}>{opt.name}</option>)}
                </select>
                <input type="text" value={el.description} onChange={(e) => updateStructuralDescription(index, e.target.value)} disabled={!el.element} placeholder="Описание" className="px-4 py-2 border rounded-lg focus:outline-none min-w-[150px] disabled:opacity-50 disabled:cursor-not-allowed" style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }} />
              </div>
            ))}
            <button onClick={addStructuralElement} className="w-10 h-10 flex items-center justify-center rounded-full text-xl font-bold transition-colors self-start mt-1" style={{ backgroundColor: "#379683", color: "#edf5e1" }}>+</button>
          </div>
        </section>

        {/* 6. Вокал */}
        <section className="mb-10">
          <div className="flex items-center gap-4 mb-4 pb-2" style={{ borderBottom: "2px solid #379683" }}>
            <h2 className="text-2xl font-bold" style={{ color: "#05386b" }}>Вокал?</h2>
            <button
              onClick={() => setShowVocal(!showVocal)}
              className="px-4 py-2 rounded-full border text-sm font-medium transition-all"
              style={showVocal ? { backgroundColor: "#05386b", color: "#edf5e1", borderColor: "#05386b" } : { backgroundColor: "#edf5e1", color: "#05386b", borderColor: "#8ee4af" }}
            >
              {showVocal ? "Да ✓" : "Да"}
            </button>
          </div>

          {showVocal && (
            <div className="flex flex-wrap items-start gap-4">
              {vocals.map((vocal, index) => (
                <div key={index} className="flex flex-col gap-2 p-4 rounded-xl" style={{ backgroundColor: "#edf5e1", border: "1px solid #8ee4af" }}>
                  <p className="text-xs font-semibold mb-1" style={{ color: "#05386b" }}>Вокал {index + 1}</p>
                  <select value={vocal.gender} onChange={(e) => updateVocal(index, "gender", e.target.value)} className="px-4 py-2 border rounded-lg focus:outline-none bg-white min-w-[150px]" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
                    <option value="">Пол</option>
                    {VOCAL_GENDER.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                  <select value={vocal.timbre} onChange={(e) => updateVocal(index, "timbre", e.target.value)} className="px-4 py-2 border rounded-lg focus:outline-none bg-white min-w-[150px]" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
                    <option value="">Тембр</option>
                    {VOCAL_TIMBRE.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {vocal.timbre === OTHER_OPTION && (
                    <input
                      type="text"
                      value={customVocalTimbre[index] || ""}
                      onChange={(e) => setCustomVocalTimbre((prev) => ({ ...prev, [index]: e.target.value }))}
                      placeholder="Введите свой вариант"
                      className="px-4 py-2 border rounded-lg focus:outline-none min-w-[150px]"
                      style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }}
                    />
                  )}
                  <select value={vocal.manner} onChange={(e) => updateVocal(index, "manner", e.target.value)} className="px-4 py-2 border rounded-lg focus:outline-none bg-white min-w-[150px]" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
                    <option value="">Манера исполнения</option>
                    {VOCAL_MANNER.map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                  {vocal.manner === OTHER_OPTION && (
                    <input
                      type="text"
                      value={customVocalManner[index] || ""}
                      onChange={(e) => setCustomVocalManner((prev) => ({ ...prev, [index]: e.target.value }))}
                      placeholder="Введите свой вариант"
                      className="px-4 py-2 border rounded-lg focus:outline-none min-w-[150px]"
                      style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }}
                    />
                  )}
                  <select value={vocal.effects} onChange={(e) => updateVocal(index, "effects", e.target.value)} className="px-4 py-2 border rounded-lg focus:outline-none bg-white min-w-[150px]" style={{ borderColor: "#8ee4af", color: "#05386b" }}>
                    <option value="">Обработка и эффекты</option>
                    {VOCAL_EFFECTS.map((ef) => <option key={ef} value={ef}>{ef}</option>)}
                  </select>
                  {vocal.effects === OTHER_OPTION && (
                    <input
                      type="text"
                      value={customVocalEffects[index] || ""}
                      onChange={(e) => setCustomVocalEffects((prev) => ({ ...prev, [index]: e.target.value }))}
                      placeholder="Введите свой вариант"
                      className="px-4 py-2 border rounded-lg focus:outline-none min-w-[150px]"
                      style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }}
                    />
                  )}
                </div>
              ))}
              <button onClick={addVocal} className="w-10 h-10 flex items-center justify-center rounded-full text-xl font-bold transition-colors self-start mt-1" style={{ backgroundColor: "#379683", color: "#edf5e1" }}>+</button>
            </div>
          )}
        </section>
      </main>

      {/* Кнопка Вжух + Превью */}
      <section className="max-w-4xl mx-auto px-6 pb-10">
        <div className="flex flex-col md:flex-row gap-4">
          <button
            onClick={handleCopy}
            className="w-full md:w-[100px] md:h-[60px] text-xl md:text-2xl font-bold rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] self-start"
            style={{ backgroundColor: "#05386b", color: "#edf5e1" }}
          >
            {copied ? "✓" : "Вжух!"}
          </button>
          <div className="w-full md:flex-1 rounded-2xl overflow-hidden flex flex-col" style={{ backgroundColor: "#edf5e1", border: "2px solid #379683" }}>
            <div className="flex items-center justify-between px-4 py-2" style={{ backgroundColor: "#379683" }}>
              <span className="text-sm font-semibold" style={{ color: "#edf5e1" }}>Предпросмотр JSON</span>
              <button
                onClick={handleCopy}
                className="px-3 py-1 rounded text-xs font-semibold transition-all hover:opacity-80"
                style={{ backgroundColor: "#edf5e1", color: "#05386b" }}
              >
                {copied ? "✓ Скопировано" : "Копировать"}
              </button>
            </div>
            <div className="flex-1 p-4 overflow-auto max-h-[400px] text-xs font-mono whitespace-pre-wrap" style={{ color: "#05386b" }}>
              {promptText}
            </div>
          </div>
        </div>
      </section>

      <footer className="text-center py-8 text-sm" style={{ borderTop: "1px solid #8ee4af", color: "#05386b" }}>
        <p>© 2026 МузПромптВайб — Все права не права</p>
      </footer>
    </div>
  );
}
