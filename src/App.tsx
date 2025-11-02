
import Header from '@/components/Header'
import Card from '@/components/Card'
import Footer from '@/components/Footer'

export default function App() {
  return (
    <div id="inicio">
      <Header />

      <main className="mx-auto max-w-6xl px-4 pt-10">
        <section className="text-center">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight">
            Aplicación React + TypeScript con Diseño Responsivo
          </h1>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Esta es una demo base que cumple con los requisitos de la tarea:
            encabezado con menú (hamburguesa en móvil), tarjetas en sección,
            y pie de página con redes sociales, todo con Tailwind CSS.
          </p>
        </section>

        {/* Sección de tarjetas */}
        <section id="servicios" className="mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card title="Desarrollo Web" description="Sitios modernos, rápidos y accesibles usando las mejores prácticas." />
            <Card title="Aplicaciones React" description="Componentes reutilizables con TypeScript y arquitecturas escalables." />
            <Card title="Despliegue en Vercel" description="Automatiza CI/CD y publica tu sitio con un click." />
          </div>
        </section>

        {/* Sección de contacto */}
        <section id="contacto" className="mt-16">
          <div className="rounded-2xl bg-white p-6 border border-gray-200">
            <h2 className="text-xl font-semibold">Contacto</h2>
            <p className="text-gray-600 mt-2">
              ¿Listo para ver más? Escríbeme y te comparto el repositorio y el despliegue.
            </p>

            {/* Mini formulario demostrativo */}
            <form className="mt-4 grid gap-4 sm:grid-cols-2" onSubmit={(e)=>e.preventDefault()}>
              <input className="rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand" placeholder="Nombre" />
              <input className="rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand" placeholder="Correo" type="email" />
              <textarea className="sm:col-span-2 rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand" placeholder="Mensaje" rows={4}></textarea>
              <button className="w-full sm:w-auto rounded-xl bg-brand px-5 py-2 font-medium text-white hover:bg-brand-dark transition-colors" type="submit">
                Enviar
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
