
type CardProps = {
  title: string
  description: string
  cta?: string
}

export default function Card({ title, description, cta = 'Ver más' }: CardProps) {
  return (
    <article className="card-hover rounded-2xl border border-gray-200 bg-white p-5">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-4">{description}</p>
      <a
        href="#contacto"
        className="inline-block rounded-xl border border-brand px-4 py-2 text-sm hover:bg-brand hover:text-white transition-colors"
      >
        {cta}
      </a>
    </article>
  )
}
