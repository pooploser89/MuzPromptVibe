import { useState } from "react";

// Все ноты включая полутона
const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

// Временные данные для списков
const GENRE_OPTIONS = ["Жанр 1", "Жанр 2", "Жанр 3", "Жанр 4"];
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

export default function App() {
  // Информация о треке
  const [genres, setGenres] = useState<string[]>([]);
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

  // Обработчики для жанров (массив)
  const toggleGenre = (genre: string) => {
    setGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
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

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className="w-full py-8 px-6 text-center bg-red-600">
        <h1 className="text-5xl md:text-6xl font-bold text-white tracking-wide">
          МузПромптВайб
        </h1>
        <p className="mt-3 text-lg text-white/80 tracking-wider">
          Музыка. Промпты. Вайб.
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-10">
        {/* 1. Информация о треке */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 text-black border-b-2 border-red-600 pb-2">
            Информация о треке
          </h2>

          {/* 1.1 Жанр */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Жанр</label>
            <div className="flex flex-wrap gap-2">
              {GENRE_OPTIONS.map((genre) => (
                <button
                  key={genre}
                  onClick={() => toggleGenre(genre)}
                  className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                    genres.includes(genre)
                      ? "bg-red-600 text-white border-red-600"
                      : "bg-white text-black border-gray-300 hover:border-red-400"
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          {/* 1.2 Темп */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Темп (BPM)</label>
            <input
              type="number"
              min="1"
              value={tempo}
              onChange={(e) => handleTempoChange(e.target.value)}
              placeholder="Введите темп"
              className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
            />
          </div>

          {/* 1.3 Тональность */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Тональность</label>
            <div className="flex items-center gap-3">
              <select
                value={key}
                onChange={(e) => setKey(e.target.value)}
                className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 bg-white"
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
                className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 bg-white"
              >
                <option value="">—</option>
                <option value="major">Major</option>
                <option value="minor">Minor</option>
              </select>
            </div>
          </div>

          {/* 1.4 Размерность */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Размерность</label>
            <input
              type="text"
              value={timeSignature}
              onChange={(e) => setTimeSignature(e.target.value)}
              className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
            />
          </div>
        </section>

        {/* 2. Инструменты */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 text-black border-b-2 border-red-600 pb-2">
            Инструменты
          </h2>

          <div className="flex flex-wrap items-start gap-4">
            {instruments.map((instrument, index) => (
              <div key={index} className="flex flex-col gap-2">
                <select
                  value={instrument.category}
                  onChange={(e) => updateInstrumentCategory(index, e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 bg-white min-w-[150px]"
                >
                  <option value="">Категория</option>
                  {INSTRUMENT_CATEGORIES.map((cat, i) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <select
                  value={instrument.subOption}
                  onChange={(e) => updateInstrumentSubOption(index, e.target.value)}
                  disabled={!instrument.category}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 bg-white min-w-[150px] disabled:opacity-50 disabled:cursor-not-allowed"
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
              className="w-10 h-10 flex items-center justify-center rounded-full bg-red-600 text-white text-xl font-bold hover:bg-red-700 transition-colors self-start mt-1"
            >
              +
            </button>
          </div>
        </section>

        {/* 3. Техники продакшена */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 text-black border-b-2 border-red-600 pb-2">
            Техники продакшена
          </h2>

          {/* 3.1 Запись */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Запись</label>
            <select
              value={recording}
              onChange={(e) => setRecording(e.target.value)}
              className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 bg-white"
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
            <label className="block text-sm font-semibold mb-2">Методы</label>
            <select
              value={methods}
              onChange={(e) => setMethods(e.target.value)}
              className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 bg-white"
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
          <h2 className="text-2xl font-bold mb-4 text-black border-b-2 border-red-600 pb-2">
            Настроение и энергия
          </h2>

          {/* 4.1 Основное настроение */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Основное настроение</label>
            <select
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 bg-white"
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
            <label className="block text-sm font-semibold mb-2">Уровень энергии</label>
            <select
              value={energy}
              onChange={(e) => setEnergy(e.target.value)}
              className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 bg-white"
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
            <label className="block text-sm font-semibold mb-2">Характер</label>
            <div className="flex flex-wrap gap-2">
              {CHARACTER_OPTIONS.map((char) => (
                <button
                  key={char}
                  onClick={() => toggleCharacter(char)}
                  className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                    character.includes(char)
                      ? "bg-red-600 text-white border-red-600"
                      : "bg-white text-black border-gray-300 hover:border-red-400"
                  }`}
                >
                  {char}
                </button>
              ))}
            </div>
          </div>

          {/* 4.4 Атмосфера */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Атмосфера</label>
            <select
              value={atmosphere}
              onChange={(e) => setAtmosphere(e.target.value)}
              className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 bg-white"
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
          <h2 className="text-2xl font-bold mb-4 text-black border-b-2 border-red-600 pb-2">
            Структурные элементы
          </h2>

          {/* 5.1 Контекст */}
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2">Контекст</label>
            <input
              type="text"
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Введите контекст"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
            />
          </div>

          {/* 5.2 Структурные элементы с кнопкой + */}
          <div className="flex flex-wrap items-start gap-4">
            {structuralElements.map((el, index) => (
              <div key={index} className="flex flex-col gap-2">
                <select
                  value={el.element}
                  onChange={(e) => updateStructuralElement(index, e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 bg-white min-w-[150px]"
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
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 min-w-[150px] disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>
            ))}

            <button
              onClick={addStructuralElement}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-red-600 text-white text-xl font-bold hover:bg-red-700 transition-colors self-start mt-1"
            >
              +
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500 text-sm border-t border-gray-200">
        <p>© 2026 МузПромптВайб — Все права защищены</p>
      </footer>
    </div>
  );
}
