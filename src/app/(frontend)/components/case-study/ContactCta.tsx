import Button from '../Button'

/** Closing call-to-action for prospective clients reading a case study. */
export function ContactCta({
  id,
  eyebrow = '— Your turn',
  text,
  label = "Let's talk",
  href = '/en/contact',
}: {
  id?: string
  eyebrow?: string
  text: string
  label?: string
  href?: string
}) {
  return (
    <section id={id} className="cs-fullcta">
      <div>
        <p className="cs-fullcta__eyebrow">{eyebrow}</p>
        <p className="cs-fullcta__text">{text}</p>
      </div>
      <Button href={href} variant="primary" chevron>
        {label}
      </Button>
    </section>
  )
}
