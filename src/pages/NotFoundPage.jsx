import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="wrap flex min-h-svh flex-col items-start justify-center py-28">
      <span className="label-micro">Error 404</span>
      <h1 className="display mt-8 text-[clamp(2.7rem,9vw,8rem)]">This page<br /><em>wandered</em> off</h1>
      <Link to="/" className="btn-outline mt-12">Back home →</Link>
    </section>
  )
}
