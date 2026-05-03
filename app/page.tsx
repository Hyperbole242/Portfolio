export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Osias MIERE</h1>
          <nav className="space-x-4">
            <a href="#about" className="hover:text-blue-600">À propos</a>
            <a href="#projects" className="hover:text-blue-600">Projets</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero section */}
      <section className="text-center py-20 bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
        <h2 className="text-4xl font-bold mb-4">Bienvenue sur mon portfolio</h2>
        <p className="text-lg">Je suis passionné par la programmation et voici mes réalisations.</p>
      </section>

      {/* About */}
      <section id="about" className="max-w-5xl mx-auto px-4 py-16">
        <h3 className="text-3xl font-semibold mb-6">À propos</h3>
        <p>
          Je m'appelle <strong>Osias MIERE</strong> et j'aime la programmation.
          J'explore le développement web moderne avec Next.js et Tailwind CSS.
        </p>
      </section>

      {/* Projects */}
      <section id="projects" className="bg-gray-100 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h3 className="text-3xl font-semibold mb-6">Mes projets</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-white shadow rounded">
              <h4 className="text-xl font-bold mb-2">Todo App</h4>
              <p>Une application de gestion de tâches construite avec Next.js.</p>
            </div>
            <div className="p-6 bg-white shadow rounded">
              <h4 className="text-xl font-bold mb-2">Portfolio</h4>
              <p>Ce site, déployé sur Netlify, pour présenter mes compétences.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-5xl mx-auto px-4 py-16">
        <h3 className="text-3xl font-semibold mb-6">Contact</h3>
        <p>
          Tu peux me joindre par email à <a href="mailto:tonemail@example.com" className="text-blue-600">tonemail@example.com</a>.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-6">
        © {new Date().getFullYear()} Osias MIERE - Tous droits réservés
      </footer>
    </main>
  );
}
