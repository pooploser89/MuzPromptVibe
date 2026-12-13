export default function App() {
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
      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 hover:border-red-400 transition-all duration-300 hover:scale-105">
            <div className="text-4xl mb-4">🎵</div>
            <h3 className="text-xl font-semibold mb-2 text-red-600">Музыка</h3>
            <p className="text-gray-700 text-sm">Создавайте уникальные музыкальные промпты для генерации треков</p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 hover:border-red-400 transition-all duration-300 hover:scale-105">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-semibold mb-2 text-red-600">Промпты</h3>
            <p className="text-gray-700 text-sm">Используйте готовые шаблоны или создавайте свои промпты</p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 hover:border-red-400 transition-all duration-300 hover:scale-105">
            <div className="text-4xl mb-4">🎧</div>
            <h3 className="text-xl font-semibold mb-2 text-red-600">Вайб</h3>
            <p className="text-gray-700 text-sm">Почувствуйте атмосферу и настрой вашего трека</p>
          </div>
        </div>

        {/* Decorative Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-100 border border-gray-200">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-gray-700 text-sm">Готово к работе</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500 text-sm border-t border-gray-200">
        <p>© 2026 МузПромптВайб — Все права защищены</p>
      </footer>
    </div>
  );
}
