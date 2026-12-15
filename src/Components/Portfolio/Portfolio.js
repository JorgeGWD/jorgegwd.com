import React from 'react'
import SectionHeading from '../Common/SectionHeading/SectionHeading'
import './Portfolio.css'

const clients = [
    
    {
      image: require('../../assets/images/portfolio-grupo-minero-superior-web.jpg'),
      title: 'Grupo Minero Superior',
      description: 'Company website.',
      tech: 'React, HTML5, CSS, JavaScript.',
      url: 'https://grupominerosuperior.com/',
    },
    {
      image: require('../../assets/images/portfolio-comfama-magazine.jpg'),
      title: 'Comfama',
      description: 'Online Magazine.',
      tech: 'Next.js, React, HTML, Sass, TypeScript.',
      url: 'https://d3qcwili52gjl2.cloudfront.net/',
    },
    {
      image: require('../../assets/images/portfolio-luvania-web.jpg'),
      title: 'Luvania',
      description: 'Landing page.',
      tech: 'Next.js, React, HTML, Sass, JavaScript.',
      url: 'https://tratamientos-medicos-co.vercel.app/',
    },

    {
      image: require('../../assets/images/portfolio-laika-app.jpg'),
      title: 'Laika app',
      description: 'Mobile app.',
      tech: 'React Native, Flex, React Router Dom, JavaScript.',
      url: 'https://laika.com.co/city/bog/dog',
    },
    
    {
      image: require('../../assets/images/portfolio-lorusso-web.jpg'),
      title: 'T.S. Lorusso',
      description: 'Company website.',
      tech: 'HTML, CSS, JavaScript.',
      url: 'http://www.lorussonet.com/',
    },
    {
      image: require('../../assets/images/portfolio-equifax-web.jpg'),
      title: 'Equifax Ignite™',
      description: 'Demo page.',
      tech: 'HTML, CSS, JavaScript.',
      url: 'https://equifax-demo-zeta.vercel.app/',
    },
    {
      image: require('../../assets/images/portfolio-konvergy-web.jpg'),
      title: 'Konvergy',
      description: 'Demo page.',
      tech: 'Web design, HTML, CSS, JavaScript.',
      url: 'https://konvergy-web.vercel.app/',
    },
  
]

const designs = [
    {
      image: require('../../assets/images/portfolio-kiero-web.jpg'),
      title: 'Kiero Marketplace',
      description: 'Online shop.',
      tech: 'React, HTML, Sass, JavaScript.',

    },
    {
      image: require('../../assets/images/portfolio-tigy-web.jpg'),
      title: 'Tigy web',
      description: 'Web app / Social network.',
      tech: 'React, HTML, React Router Dom, Sass, JavaScript.',

    },
    {
      image: require('../../assets/images/portfolio-hollywood-hel-web.jpg'),
      title: 'Hollywood heladeria',
      description: 'Demo page.',
      tech: 'Web design, WordPress, HTML, CSS, JavaScript.',
    },
    {
      image: require('../../assets/images/portfolio-mealtohome-web.jpg'),
      title: 'Delivery',
      description: 'Demo page.',
      tech: 'Web design, HTML, CSS, JavaScript.',
    },
  
]

// Optional until the original local asset has been committed. The narrow context
// avoids a broken build and does not expose the product name in public copy.
const bookingAssets = require.context('../../assets/images', false, /^\.\/portfolio-app-booking-web\.jpg$/)
const bookingImage = bookingAssets.keys().length ? bookingAssets(bookingAssets.keys()[0]) : null
const orderedClients = [clients[1], clients[3], clients[0], clients[2], ...clients.slice(4)]

const ProjectImage = ({ image, title }) => (
  <div className="project-visual">
    {image ? <img src={image} alt={title + ' project screenshot'} loading="lazy" /> : <div className="project-visual__fallback">Booking &amp; Business Management Platform</div>}
  </div>
)

const Project = ({ project, index }) => (
  <article className="portfolio-project" data-scroll-reveal="card">
    <ProjectImage image={project.image} title={project.title} />
    <div className="portfolio-project__copy">
      <span className="portfolio-project__index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <h4>{project.title}</h4>
      <p>{project.description}</p>
      <p className="portfolio-project__tech">{project.tech.replace(/, /g, ' · ').replace(/\.$/, '')}</p>
      {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={'View ' + project.title + ' project'}>View project ↗</a>}
    </div>
  </article>
)

const CategoryHeading = ({ number, title, description }) => (
  <div className="portfolio-category" data-scroll-reveal>
    <span aria-hidden="true">{number}</span><h3>{title}</h3><p>{description}</p>
  </div>
)

export default function Portfolio() {
  return (
    <div className="container" id="portfolio">
      <div className="portfolio content">
        <section className="portfolio__section" aria-labelledby="portfolio-title">
          <SectionHeading number="04" label="Selected work" title="Portfolio" id="portfolio-title" description="Professional collaborations, visual explorations and independent product development." />
          <nav data-scroll-reveal className="portfolio-nav" aria-label="Portfolio categories">
            <a href="#client-projects">Client Projects</a><a href="#design-projects">Design &amp; Prototyping</a><a href="#personal-projects">Personal Projects</a>
          </nav>
          <div className="portfolio-group" id="client-projects">
            <CategoryHeading number="01" title="Client Projects" description="Products and websites developed for others." />
            <div className="portfolio-gallery">{orderedClients.map((project, index) => <Project key={project.title} project={project} index={index} />)}</div>
          </div>
          <div className="portfolio-group" id="design-projects">
            <CategoryHeading number="02" title="Design & Prototyping" description="Interface design and frontend layout." />
            <div className="portfolio-gallery">{designs.map((project, index) => <Project key={project.title} project={project} index={index} />)}</div>
          </div>
          <div className="portfolio-group" id="personal-projects">
            <CategoryHeading number="03" title="Personal Projects" description="Independent product development." />
            <article className="portfolio-personal" data-scroll-reveal="card">
              <ProjectImage image={bookingImage} title="Booking and business management platform" />
              <div className="portfolio-personal__copy">
                <p className="portfolio-personal__status">Product in development</p>
                <h4>Booking &amp; Business Management Platform.</h4>
                <p>A service marketplace and reservation management platform connecting customers, businesses and independent professionals.</p>
                <div className="portfolio-personal__contributions">
                  <div><h5>Product concept &amp; UX</h5><p>Service discovery, booking flows and operational tools for providers.</p></div>
                  <div><h5>Frontend architecture</h5><p>Reusable UI, multi-role experiences, API integration and responsive interfaces.</p></div>
                  <div><h5>End-to-end development</h5><p>Product planning, frontend and backend development, with functionality evolving through internal testing.</p></div>
                </div>
              </div>
            </article>
          </div>
        </section>
      </div>
    </div>
  )
}
