// The file lives in public/, so the address needs the site's base path.
export default function ResumeLink() {
  return (
    <a href={`${import.meta.env.BASE_URL}Sourav-Goyal-Resume.pdf`} target="_blank" rel="noreferrer" className="btn-outline">
      Résumé <span aria-hidden="true">↗</span>
    </a>
  )
}
