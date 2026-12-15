import React from 'react'
import './SectionHeading.css'

export default function SectionHeading({ number, label, title, id, description, dark = false, centered = false }) {
  return (
    <div data-scroll-reveal className={['section-heading', dark && 'section-heading--dark', centered && 'section-heading--center', description && 'section-heading--split'].filter(Boolean).join(' ')}>
      <div>
        <p className="section-heading__eyebrow">{number} / {label}</p>
        <h2 id={id} className="section-heading__title">{title}</h2>
      </div>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  )
}
