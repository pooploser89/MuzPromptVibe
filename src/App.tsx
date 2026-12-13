export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white">
      {/* Header */}
      <header className="w-full py-8 px-6 text-center border-b border-white/10 backdrop-blur-sm bg-white/5">
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent tracking-wide">
          МузПромптВайб
        </h1>
        <p className="mt-3 text-lg text-gray-300 tracking-wider">
          Музыка. Промпты. Вайб.
        </p>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-purple-400/50 transition-all duration-300 hover:scale-105">
            <div className="text-4xl mb-4">🎵</div>
            <h3 className="text-xl font-semibold mb-2 text-purple-300">Музыка</h3>
            <p className="text-gray-400 text-sm">Создавайте уникальные музыкальные промпты для генерации треков</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-xl font-semibold mb-2 text-cyan-300">Промпты</h3>
            <p className="text-gray-400 text-sm">Используйте готовые шаблоны или создавайте свои промпты</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-pink-400/50 transition-all duration-300 hover:scale-105">
            <div className="text-4xl mb-4">🎧</div>
            <h3 className="text-xl font-semibold mb-2 text-pink-300">Вайб</h3>
            <p className="text-gray-400 text-sm">Почувствуйте атмосферу и настрой вашего трека</p>
          </div>
        </div>

        {/* Decorative Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span className="text-gray-300 text-sm">Готово к работе</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500 text-sm border-t border-white/5">
        <p>© 2026 МузПромптВайб — Все права защищены</p>
      </footer>
    </div>
  );
}
