
export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 grid gap-4 md:grid-cols-2 items-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Mi Sitio Responsivo — Todos los derechos reservados.
        </p>
        <div className="flex gap-4 md:justify-end">
          <a className="hover:text-brand" href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
          <a className="hover:text-brand" href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="hover:text-brand" href="https://twitter.com/" target="_blank" rel="noreferrer">X/Twitter</a>
        </div>
      </div>
    </footer>
  )
}
