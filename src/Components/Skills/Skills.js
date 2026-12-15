import React from 'react'
import './Skills.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faDesktop, faBuilding, faCalendarAlt } from '@fortawesome/free-solid-svg-icons'
import Button from '../Common/Button/Button'
import SectionHeading from '../Common/SectionHeading/SectionHeading'

const experience = [
    {
      title: 'Frontend Developer',
      company: 'Freelance',
      date: '2010 - Present',
      technologies: [
        'React',
        'Next.js',
        'TypeScript',
        'PHP/Laravel',
        'Node.js',
        'Sass',
        'REST APIs',
        'Figma',
      ],
      details:
        '<li>Designed and developed responsive web interfaces for clients across real estate, corporate, commercial, and service industries, balancing visual quality, maintainability, and business objectives.</li>' +
        '<li>Translated UI/UX designs and business requirements into functional web experiences using HTML, CSS, JavaScript, and, in more recent projects, React, Next.js, and TypeScript.</li>' +
        '<li>Improved website structure, loading behavior, and SEO foundations to support usability, visibility, and content discoverability.</li>' +
        '<li>Worked directly with clients to understand requirements, define solutions, and deliver web projects aligned with their business needs.</li>' +
        '<li><strong>Selected projects:</strong> groupminerosuperior.com · lorussonet.com · realtypropiedades.com.</li>',
    },
    {
      title: 'Frontend Developer',
      company: 'Flixcy',
      date: 'Oct 2025 - May 2026',
      technologies: ['React', 'Next.js', 'TypeScript', 'CSS', 'REST APIs'],
      details:
        '<li>Built frontend features for a multi-role mobility platform using Next.js and TypeScript, designing a modular architecture that supported passenger and driver workflows without duplicating business logic.</li>' +
        '<li>Designed and implemented a reusable Wallet module and integrated it into the user navigation, improving feature discoverability while keeping the implementation maintainable.</li>' +
        '<li>Implemented protected routes and authentication-based UI behavior for profile and wallet sections, ensuring consistent access control across user flows.</li>' +
        '<li>Integrated REST API responses into dynamic UI states, handling empty states, incomplete backend data, fallback views, and role-specific behavior.</li>' +
        '<li>Collaborated with backend engineers to define upcoming trip and pickup-point flows, helping shape a frontend architecture prepared for future product expansion.</li>',
    },
    {
      title: 'Web UI Developer',
      company: 'Globant',
      date: 'Jun 2022 - Jul 2023',
      technologies: ['React', 'Next.js', 'TypeScript', 'CI/CD', 'Sass', 'REST APIs'],
      details:
        '<li>Developed and evolved frontend features for an editorial platform using Next.js, TypeScript, and GraphQL, working on a high-volume content application with demanding performance requirements.</li>' +
        '<li>Designed and implemented reusable components and modular structures to maintain consistency across different areas of the product and support future evolution.</li>' +
        '<li>Improved application performance through lazy-loading strategies and resource optimization, contributing to a better user experience across content-heavy interfaces.</li>' +
        '<li>Contributed to CI/CD delivery workflows, supporting more reliable deployments and reducing friction between development and release processes.</li>' +
        '<li>Actively participated in code reviews and collaborated with other developers to maintain quality standards, technical consistency, and development best practices.</li>',
    },
    {
      title: 'Frontend Developer',
      company: 'Tita Media',
      date: 'Jan 2021 - Jun 2021',
      technologies: ['React', 'VTEX', 'Sass', 'REST APIs'],
      details:
        '<li>Developed reusable React components for VTEX projects, improving consistency and development efficiency across e-commerce implementations.</li>' +
        '<li>Optimized image and asset delivery to reduce page weight and improve loading behavior in client-facing storefronts.</li>' +
        '<li>Customized WordPress websites according to client requirements, combining frontend implementation with platform-level configuration.</li>',
    },
    {
      title: 'Frontend Developer',
      company: 'Laika',
      date: 'Dec 2019 - Mar 2020',
      technologies: ['React Native', 'GraphQL', 'REST APIs'],
      details:
        '<li>Developed a cross-platform frontend component library with React Native for Android and iOS applications, promoting reusability and consistency across different application views.</li>' +
        '<li>Collaborated with design and backend teams to align interface components, product behavior, functional requirements, and API-connected functionality.</li>' +
        '<li>Contributed to the implementation of reusable frontend patterns to improve consistency across different mobile views and user flows.</li>' +
        '<li>Worked with REST and GraphQL integrations to connect UI components with backend data and services.</li>',
    },
    {
      title: 'Frontend Developer / Development Leader',
      company: 'SoftArs',
      date: 'Sep 2018 - Apr 2019',
      technologies: ['React', 'TypeScript', 'Angular', 'Sass', 'GraphQL', 'CI/CD', 'REST APIs'],
      details:
        '<li>Led a development team across frontend and platform-related initiatives, combining technical guidance, planning, code review, and coordination with business requirements.</li>' +
        '<li>Guided developers through planning and implementation, contributing to improved code quality and delivery organization.</li>' +
        '<li>Coordinated with cross-functional teams and stakeholders to align frontend and platform decisions with business objectives.</li>' +
        '<li>Applied Agile practices to organize development workflows, clarify priorities, and improve delivery predictability.</li>' +
        '<li>Continued contributing to frontend development using React, TypeScript, and Angular across different web initiatives.</li>',
    },
    {
      title: 'Frontend Developer',
      company: 'Minami Design',
      date: 'Oct 2017 - Apr 2018',
      technologies: ['JavaScript', 'React', 'HTML', 'CSS', 'WordPress'],
      details:
        "<li>Built the company's primary website using WordPress.</li>" +
        '<li>Translated designs into functional code using HTML, CSS, and JavaScript.</li>' +
        '<li>Created a dashboard for the Aera client using React.</li>',
    },
    {
      title: 'Web Developer',
      company: 'Lear Express',
      date: 'Oct 2014 - Aug 2015',
      technologies: ['JavaScript', 'HTML', 'CSS', 'PHP', 'WordPress'],
      details:
        "<li>Developed and maintained the company's main website using WordPress.</li>" +
        '<li>Applied SEO practices to enhance site visibility.</li>' +
        '<li>Collaborated with backend teams using PHP.</li>',
    },
    {
      title: 'Web Developer',
      company: 'Fundación CENAMEC',
      date: 'Jul 2013 - Sep 2014',
      technologies: ['JavaScript', 'HTML', 'CSS', 'PHP', 'Joomla'],
      details:
        '<li>Led the development of a teacher education portal.</li>' +
        '<li>Managed plugins and add-ons for portal functionality.</li>',
    },
    {
      title: 'Web Developer',
      company: 'Tecnología Venova, C.A.',
      date: 'Aug 2010 - Sep 2011',
      technologies: ['JavaScript', 'HTML', 'CSS', 'PHP', 'Joomla'],
      details:
        '<li>Developed an e-commerce platform using Joomla.</li>' +
        '<li>Customized plugins using PHP.</li>',
    },
  
]

const summaries = {
  "Freelance": "Responsive web solutions for clients across corporate, commercial, real estate and service industries.",
  "Flixcy": "Modular frontend features for a multi-role mobility platform, supporting passenger and driver workflows.",
  "Globant": "Frontend engineering for a content-intensive editorial platform, with a focus on reusable components and performance.",
  "Tita Media": "Reusable React components and storefront optimization for e-commerce projects.",
  "Laika": "Cross-platform component library for Android and iOS, aligning UI design and API-connected functionality.",
  "SoftArs": "Technical guidance, team coordination and hands-on frontend development across platform initiatives.",
  "Minami Design": "Company website and React dashboard for Aera.",
  "Lear Express": "Website development, maintenance, SEO and collaboration with PHP backend teams.",
  "Fundación CENAMEC": "Teacher education portal development and plugin management.",
  "Tecnología Venova, C.A.": "Joomla e-commerce platform and PHP plugin customization."
}
const competencies = [
  ['Frontend architecture', 'Modular architecture, reusable components, scalable frontend design, state management, protected routes and role-based interfaces.'],
  ['APIs & integration', 'REST, GraphQL, authentication, frontend-backend integration, response mapping and loading, error and incomplete-data states.'],
  ['UI, UX & performance', 'Responsive design, accessibility, resource optimization and visual consistency.'],
  ['Development workflow', 'Git, GitHub, Node.js, CI/CD, Figma, VTEX, WordPress and Joomla.'],
]

const ExperienceEntry = ({ item }) => (
  <article className="career-entry" data-scroll-reveal="card">
    <p className="career-entry__date"><FontAwesomeIcon icon={faCalendarAlt} aria-hidden="true" /> {item.date.replace(' - ', ' — ')}</p>
    <div className="career-entry__identity">
      <h3><FontAwesomeIcon icon={faBuilding} aria-hidden="true" /> {item.company}</h3>
      <p className="career-entry__role"><FontAwesomeIcon icon={faDesktop} aria-hidden="true" /> {item.title}</p>
    </div>
    <div className="career-entry__description">
      <p>{summaries[item.company]}</p>
      <p className="career-entry__stack">{item.technologies.join(' · ')}</p>
      <details className="career-entry__details">
        <summary>Contributions</summary>
        <ul>{Array.from(item.details.matchAll(/<li>(.*?)<\/li>/g), match => match[1].replace(/<\/?strong>/g, '')).map((detail) => <li key={detail}>{detail}</li>)}</ul>
      </details>
    </div>
  </article>
)

export default function Skills() {
  return (
    <div className="container" id="experience">
      <div className="skills content">
        <div className="skills__box">
          <section className="practice-spread" aria-labelledby="experience-title">
            <div className="career-column">
              <SectionHeading number="02" label="Professional background" title="Experience" id="experience-title" description="From web development to modular frontend architecture, digital products and technical leadership." dark />
              {experience.slice(0, 6).map(item => <ExperienceEntry key={item.company} item={item} />)}
              <details className="career-more">
                <summary data-scroll-reveal>Earlier experience · 2010–2018</summary>
                {experience.slice(6).map(item => <ExperienceEntry key={item.company} item={item} />)}
              </details>
            </div>
            <div className="integrated-skills" id="skills" aria-labelledby="skills-title">
              <SectionHeading number="03" label="Technical practice" title="Skills" id="skills-title" description="Technologies are the tools. Architecture, integration and product thinking are how I put them to work." dark />
              <div className="skills-core" data-scroll-reveal>
                <h3>Core technologies</h3>
                <div className="skills-core__names">
                  {['React', 'Next.js', 'TypeScript', 'JavaScript'].map(technology => <span key={technology}>{technology}</span>)}
                  <p>Additional experience with React Native, Angular, HTML, CSS and Sass.</p>
                </div>
              </div>
              <div className="skills-competencies">
                {competencies.map(([title, description], index) => (
                  <article key={title} data-scroll-reveal="card">
                    <span className="skills-competencies__index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <div><h3>{title}</h3><p>{description}</p></div>
                  </article>
                ))}
              </div>
              <div className="skills-domains" data-scroll-reveal><h3>Product experience</h3><p>E-commerce / Editorial platforms / Mobility / Booking / Dashboards / Multi-role applications</p></div>
              <div className="skills-cv" data-scroll-reveal><Button className="ghost__btn" href="https://drive.google.com/file/d/1pvO1xkI7ZKjdKUQ4cM0WPaBtjOMscJ2D/view?usp=drive_link" target="_blank" rel="noopener noreferrer" text="Download CV" /></div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
