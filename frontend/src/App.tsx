
function App() {
  return (
    <main className="min-h-screen bg-[#111111] text-white">

      <header className="border-b border-white/10 px-8 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">

          <h1 className="text-3xl font-black tracking-tight">
            Fit<span className="text-red-500">EA</span>
          </h1>

          <span className="text-sm text-gray-400">
            FITNESS MANAGEMENT
          </span>

        </div>
      </header>

      <section className="mx-auto flex min-h-[75vh] max-w-6xl flex-col justify-center px-8">

        <span className="mb-5 font-bold uppercase tracking-[0.3em] text-red-500">
          Fitness Management Platform
        </span>

        <h2 className="max-w-3xl text-5xl font-black leading-tight md:text-7xl">
          Gestioná tu gimnasio.
          <span className="text-red-500"> Potenciá cada entrenamiento.</span>
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-400">
          Una plataforma integral para administrar gimnasios,
          profesores, alumnos, rutinas, seguimientos y pagos.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">

          <button className="rounded-lg bg-red-600 px-7 py-3 font-bold transition hover:bg-red-700">
            Comenzar
          </button>

          <button className="rounded-lg border border-white/20 px-7 py-3 font-bold transition hover:bg-white/10">
            Conocer la plataforma
          </button>

        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">

          {[
            'Gestión de gimnasios',
            'Seguimiento de alumnos',
            'Control de mensualidades',
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-white/10 bg-white/5 p-5"
            >
              <div className="mb-2 h-1 w-10 rounded bg-red-500" />
              <p className="font-semibold">{item}</p>
            </div>
          ))}

        </div>

      </section>

      <footer className="border-t border-white/10 px-8 py-6 text-center text-sm text-gray-500">
        © 2026 FitEA — Fitness Management Platform
      </footer>

    </main>
  )
}

export default App
