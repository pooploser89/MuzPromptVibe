import { useState } from "react";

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

// Временные данные для списков
const INSTRUMENT_CATEGORIES = ["Категория 1", "Категория 2", "Категория 3", "Категория 4"];
const RECORDING_OPTIONS = ["Запись 1", "Запись 2", "Запись 3", "Запись 4"];
const METHODS_OPTIONS = ["Метод 1", "Метод 2", "Метод 3", "Метод 4"];
const MOOD_OPTIONS = ["Настроение 1", "Настроение 2", "Настроение 3", "Настроение 4"];
const ENERGY_OPTIONS = ["Энергия 1", "Энергия 2", "Энергия 3", "Энергия 4"];
const CHARACTER_OPTIONS = ["Характер 1", "Характер 2", "Характер 3", "Характер 4"];
const ATMOSPHERE_OPTIONS = ["Атмосфера 1", "Атмосфера 2", "Атмосфера 3", "Атмосфера 4"];
const STRUCTURAL_OPTIONS = ["Элемент 1", "Элемент 2", "Элемент 3", "Элемент 4"];

// Генерация зависимых опций для инструментов
function getInstrumentSubOptions(categoryIndex: number): string[] {
  return [
    `${categoryIndex + 1}.1`,
    `${categoryIndex + 1}.2`,
    `${categoryIndex + 1}.3`,
    `${categoryIndex + 1}.4`,
  ];
}

interface Instrument {
  category: string;
  subOption: string;
}

interface StructuralElement {
  element: string;
  description: string;
}

interface SelectedGenre {
  genre: string;
  mainStyle: string;
  subGenre: string;
}

// Сообщение в зависимости от количества жанров
function getGenreMessage(count: number): string {
  if (count === 0) return "";
  if (count <= 2) return "Отлично!";
  if (count === 3) return "Ух, очень необычно!";
  if (count <= 5) return "Такого мир еще не слышал";
  return "Зря, зря";
}

export default function App() {
  // Информация о треке
  const [selectedGenres, setSelectedGenres] = useState<SelectedGenre[]>([]);
  const [tempo, setTempo] = useState<string>("");
  const [key, setKey] = useState<string>("");
  const [keyMode, setKeyMode] = useState<string>("");
  const [timeSignature, setTimeSignature] = useState<string>("4/4");

  // Инструменты
  const [instruments, setInstruments] = useState<Instrument[]>([]);

  // Техники продакшена
  const [recording, setRecording] = useState<string>("");
  const [methods, setMethods] = useState<string>("");

  // Настроение и энергия
  const [mood, setMood] = useState<string>("");
  const [energy, setEnergy] = useState<string>("");
  const [character, setCharacter] = useState<string[]>([]);
  const [atmosphere, setAtmosphere] = useState<string>("");

  // Структурные элементы
  const [context, setContext] = useState<string>("");
  const [structuralElements, setStructuralElements] = useState<StructuralElement[]>([]);

  // Копирование в буфер
  const [copied, setCopied] = useState<boolean>(false);

  // Обработчики для жанров
  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) => {
      const exists = prev.find((g) => g.genre === genre);
      if (exists) {
        return prev.filter((g) => g.genre !== genre);
      }
      return [...prev, { genre, mainStyle: "", subGenre: "" }];
    });
  };

  const updateGenreMainStyle = (genre: string, mainStyle: string) => {
    setSelectedGenres((prev) =>
      prev.map((g) => (g.genre === genre ? { ...g, mainStyle, subGenre: "" } : g))
    );
  };

  const updateGenreSubGenre = (genre: string, subGenre: string) => {
    setSelectedGenres((prev) =>
      prev.map((g) => (g.genre === genre ? { ...g, subGenre } : g))
    );
  };

  // Обработчик темпа
  const handleTempoChange = (value: string) => {
    if (value === "" || (/^\d+$/.test(value) && parseInt(value) > 0)) {
      setTempo(value);
    }
  };

  // Обработчики для инструментов
  const addInstrument = () => {
    setInstruments([...instruments, { category: "", subOption: "" }]);
  };

  const updateInstrumentCategory = (index: number, category: string) => {
    const updated = [...instruments];
    updated[index] = { category, subOption: "" };
    setInstruments(updated);
  };

  const updateInstrumentSubOption = (index: number, subOption: string) => {
    const updated = [...instruments];
    updated[index] = { ...updated[index], subOption };
    setInstruments(updated);
  };

  // Обработчики для характера (массив)
  const toggleCharacter = (char: string) => {
    setCharacter((prev) =>
      prev.includes(char) ? prev.filter((c) => c !== char) : [...prev, char]
    );
  };

  // Обработчики для структурных элементов
  const addStructuralElement = () => {
    setStructuralElements([...structuralElements, { element: "", description: "" }]);
  };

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

  // Формирование промпта
  const buildPrompt = (): string => {
    // Собираем жанры
    const genresArr = selectedGenres.map((sg) => ({
      название: sg.genre,
      основной_стиль: sg.mainStyle || null,
      поджанр: sg.subGenre || null,
    }));

    // Собираем тональность
    const tonality = key ? (keyMode ? `${key} ${keyMode}` : key) : "";

    // Собираем инструменты
    const instrumentsObj: Record<string, { тип: string; характер: string; роль: string }> = {};
    instruments.forEach((inst, i) => {
      const name = inst.category || `инструмент_${i + 1}`;
      instrumentsObj[name] = {
        тип: inst.category || "",
        характер: inst.subOption || "",
        роль: "",
      };
    });

    // Собираем структурные элементы
    const structuralObj: Record<string, string> = {
      контекст: context,
    };
    structuralElements.forEach((el, i) => {
      const keyName = el.element || `элемент_${i + 1}`;
      structuralObj[keyName] = el.description;
    });

    const pseudoJson = {
      информация_о_треке: {
        жанр: genresArr,
        темп: tempo || "",
        тональность: tonality,
        размерность: timeSignature,
      },
      инструменты: instrumentsObj,
      вокал: {
        тип: "",
        тембр: "",
        манера_исполнения: "",
        обработка_и_эффекты: "",
      },
      текст: {
        куплет1: "",
        припев1: "",
        куплет2: "",
        бридж: "",
        аутро: "",
      },
      техники_продакшена: {
        запись: recording,
        методы: methods ? [methods] : [],
      },
      настроение_и_энергия: {
        основное_настроение: mood,
        уровень_энергии: energy,
        характер: character,
        атмосфера: atmosphere,
      },
      структурные_элементы: structuralObj,
    };

    return (
      `Создай из этого псевдо-json промпт для генерации музыки.\n\n` +
      JSON.stringify(pseudoJson, null, 2)
    );
  };

  // Копирование в буфер
  const handleCopy = async () => {
    try {
      const text = buildPrompt();
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Не удалось скопировать:", err);
    }
  };

  const genreMessage = getGenreMessage(selectedGenres.length);

  return (
    <div className="min-h-screen text-[#05386b]" style={{ backgroundColor: "#5cdb95" }}>
      {/* Header */}
      <header className="w-full py-6 px-6 md:px-40" style={{ backgroundColor: "#05386b" }}>
        <div className="max-w-4xl mx-auto flex items-center gap-5">
          <img src="/logo_mus.svg" alt="Логотип" className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0" />
          <div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-wide" style={{ color: "#edf5e1" }}>
              МузПромптВайб
            </h1>
            <p className="mt-1 text-base md:text-lg tracking-wider" style={{ color: "#8ee4af" }}>
              Выбрал. Выбрал. Отправил.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-10">
        {/* 1. Информация о треке */}
        <section className="mb-10">
          <div className="flex items-center gap-3 mb-4 pb-2" style={{ borderBottom: "2px solid #379683" }}>
            <h2 className="text-2xl font-bold" style={{ color: "#05386b" }}>
              Информация о треке
            </h2>
            {genreMessage && (
              <span className="text-sm font-semibold" style={{ color: "#8ee4af" }}>
                {genreMessage}
              </span>
            )}
          </div>

          {/* 1.1 Жанр */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Жанр</label>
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

            {/* Описания и подменю для выбранных жанров */}
            {selectedGenres.map((sg) => {
              const data = GENRES_DATA[sg.genre];
              return (
                <div
                  key={sg.genre}
                  className="mt-4 p-4 rounded-xl"
                  style={{ backgroundColor: "#edf5e1", border: "1px solid #8ee4af" }}
                >
                  <h4 className="font-bold text-base mb-1" style={{ color: "#05386b" }}>
                    {sg.genre}
                  </h4>
                  <p className="text-sm mb-3" style={{ color: "#379683" }}>
                    {data.description}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                      <label className="block text-xs font-semibold mb-1" style={{ color: "#05386b" }}>
                        Основные
                      </label>
                      <select
                        value={sg.mainStyle}
                        onChange={(e) => updateGenreMainStyle(sg.genre, e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none bg-white"
                        style={{ borderColor: "#8ee4af", color: "#05386b" }}
                      >
                        <option value="">Выберите основной стиль</option>
                        {data.mainStyles.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex-1">
                      <label className="block text-xs font-semibold mb-1" style={{ color: "#05386b" }}>
                        Поджанры/стили
                      </label>
                      <select
                        value={sg.subGenre}
                        onChange={(e) => updateGenreSubGenre(sg.genre, e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none bg-white"
                        style={{ borderColor: "#8ee4af", color: "#05386b" }}
                      >
                        <option value="">Выберите поджанр/стиль</option>
                        {data.subGenres.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 1.2 Темп */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Темп (BPM)</label>
            <input
              type="number"
              min="1"
              value={tempo}
              onChange={(e) => handleTempoChange(e.target.value)}
              placeholder="Введите темп"
              className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none"
              style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }}
            />
          </div>

          {/* 1.3 Тональность */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Тональность</label>
            <div className="flex items-center gap-3">
              <select
                value={key}
                onChange={(e) => setKey(e.target.value)}
                className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none bg-white"
                style={{ borderColor: "#8ee4af", color: "#05386b" }}
              >
                <option value="">Выберите тональность</option>
                {NOTES.map((note) => (
                  <option key={note} value={note}>
                    {note}
                  </option>
                ))}
              </select>
              <select
                value={keyMode}
                onChange={(e) => setKeyMode(e.target.value)}
                className="w-32 px-4 py-2 border rounded-lg focus:outline-none bg-white"
                style={{ borderColor: "#8ee4af", color: "#05386b" }}
              >
                <option value="">—</option>
                <option value="major">Major</option>
                <option value="minor">Minor</option>
              </select>
            </div>
          </div>

          {/* 1.4 Размерность */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Размерность</label>
            <input
              type="text"
              value={timeSignature}
              onChange={(e) => setTimeSignature(e.target.value)}
              className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none"
              style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }}
            />
          </div>
        </section>

        {/* 2. Инструменты */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 pb-2" style={{ color: "#05386b", borderBottom: "2px solid #379683" }}>
            Инструменты
          </h2>

          <div className="flex flex-wrap items-start gap-4">
            {instruments.map((instrument, index) => (
              <div key={index} className="flex flex-col gap-2">
                <select
                  value={instrument.category}
                  onChange={(e) => updateInstrumentCategory(index, e.target.value)}
                  className="px-4 py-2 border rounded-lg focus:outline-none bg-white min-w-[150px]"
                  style={{ borderColor: "#8ee4af", color: "#05386b" }}
                >
                  <option value="">Категория</option>
                  {INSTRUMENT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <select
                  value={instrument.subOption}
                  onChange={(e) => updateInstrumentSubOption(index, e.target.value)}
                  disabled={!instrument.category}
                  className="px-4 py-2 border rounded-lg focus:outline-none bg-white min-w-[150px] disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ borderColor: "#8ee4af", color: "#05386b" }}
                >
                  <option value="">Подкатегория</option>
                  {instrument.category &&
                    getInstrumentSubOptions(
                      INSTRUMENT_CATEGORIES.indexOf(instrument.category)
                    ).map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                </select>
              </div>
            ))}

            <button
              onClick={addInstrument}
              className="w-10 h-10 flex items-center justify-center rounded-full text-xl font-bold transition-colors self-start mt-1"
              style={{ backgroundColor: "#379683", color: "#edf5e1" }}
            >
              +
            </button>
          </div>
        </section>

        {/* 3. Техники продакшена */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 pb-2" style={{ color: "#05386b", borderBottom: "2px solid #379683" }}>
            Техники продакшена
          </h2>

          {/* 3.1 Запись */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Запись</label>
            <select
              value={recording}
              onChange={(e) => setRecording(e.target.value)}
              className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none bg-white"
              style={{ borderColor: "#8ee4af", color: "#05386b" }}
            >
              <option value="">Выберите запись</option>
              {RECORDING_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* 3.2 Методы */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Методы</label>
            <select
              value={methods}
              onChange={(e) => setMethods(e.target.value)}
              className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none bg-white"
              style={{ borderColor: "#8ee4af", color: "#05386b" }}
            >
              <option value="">Выберите метод</option>
              {METHODS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* 4. Настроение и энергия */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 pb-2" style={{ color: "#05386b", borderBottom: "2px solid #379683" }}>
            Настроение и энергия
          </h2>

          {/* 4.1 Основное настроение */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Основное настроение</label>
            <select
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none bg-white"
              style={{ borderColor: "#8ee4af", color: "#05386b" }}
            >
              <option value="">Выберите настроение</option>
              {MOOD_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* 4.2 Уровень энергии */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Уровень энергии</label>
            <select
              value={energy}
              onChange={(e) => setEnergy(e.target.value)}
              className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none bg-white"
              style={{ borderColor: "#8ee4af", color: "#05386b" }}
            >
              <option value="">Выберите уровень</option>
              {ENERGY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* 4.3 Характер (массив) */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Характер</label>
            <div className="flex flex-wrap gap-2">
              {CHARACTER_OPTIONS.map((char) => (
                <button
                  key={char}
                  onClick={() => toggleCharacter(char)}
                  className="px-4 py-2 rounded-full border text-sm font-medium transition-all"
                  style={
                    character.includes(char)
                      ? { backgroundColor: "#05386b", color: "#edf5e1", borderColor: "#05386b" }
                      : { backgroundColor: "#edf5e1", color: "#05386b", borderColor: "#8ee4af" }
                  }
                >
                  {char}
                </button>
              ))}
            </div>
          </div>

          {/* 4.4 Атмосфера */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Атмосфера</label>
            <select
              value={atmosphere}
              onChange={(e) => setAtmosphere(e.target.value)}
              className="w-full max-w-xs px-4 py-2 border rounded-lg focus:outline-none bg-white"
              style={{ borderColor: "#8ee4af", color: "#05386b" }}
            >
              <option value="">Выберите атмосферу</option>
              {ATMOSPHERE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* 5. Структурные элементы */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 pb-2" style={{ color: "#05386b", borderBottom: "2px solid #379683" }}>
            Структурные элементы
          </h2>

          {/* 5.1 Контекст */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2" style={{ color: "#05386b" }}>Контекст</label>
            <input
              type="text"
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Введите контекст"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none"
              style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }}
            />
          </div>

          {/* 5.2 Структурные элементы с кнопкой + */}
          <div className="flex flex-wrap items-start gap-4">
            {structuralElements.map((el, index) => (
              <div key={index} className="flex flex-col gap-2">
                <select
                  value={el.element}
                  onChange={(e) => updateStructuralElement(index, e.target.value)}
                  className="px-4 py-2 border rounded-lg focus:outline-none bg-white min-w-[150px]"
                  style={{ borderColor: "#8ee4af", color: "#05386b" }}
                >
                  <option value="">Элемент</option>
                  {STRUCTURAL_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={el.description}
                  onChange={(e) => updateStructuralDescription(index, e.target.value)}
                  disabled={!el.element}
                  placeholder="Описание"
                  className="px-4 py-2 border rounded-lg focus:outline-none min-w-[150px] disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ borderColor: "#8ee4af", backgroundColor: "#edf5e1", color: "#05386b" }}
                />
              </div>
            ))}

            <button
              onClick={addStructuralElement}
              className="w-10 h-10 flex items-center justify-center rounded-full text-xl font-bold transition-colors self-start mt-1"
              style={{ backgroundColor: "#379683", color: "#edf5e1" }}
            >
              +
            </button>
          </div>
        </section>
      </main>

      {/* Кнопка Вжух */}
      <section className="max-w-4xl mx-auto px-6 pb-10">
        <button
          onClick={handleCopy}
          className="w-full py-8 text-3xl md:text-4xl font-bold rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98]"
          style={{ backgroundColor: "#05386b", color: "#edf5e1" }}
        >
          {copied ? "✓ Скопировано!" : "Вжух!"}
        </button>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-sm" style={{ borderTop: "1px solid #8ee4af", color: "#05386b" }}>
        <p>© 2026 МузПромптВайб — Все права защищены</p>
      </footer>
    </div>
  );
}
