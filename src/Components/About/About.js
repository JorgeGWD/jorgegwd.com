import React from 'react'
import ProfilePic from '../../assets/images/profile-pic.jpg'
import SectionHeading from '../Common/SectionHeading/SectionHeading'
import './About.css'

const About = () => (
  <div className="container" id="about">
    <div className="about content">
      <section aria-labelledby="about-title">
        <SectionHeading number="01" label="Get to know me" title="About" id="about-title" />
        <div className="section__content">
          <div className="profile__description">
            <div className="data__text">
              <p data-scroll-reveal>Hi, I'm Jorge Rodríguez, a <span>Frontend Developer</span> with 10+ years of experience building web applications and digital products.</p>
              <p data-scroll-reveal>I work mainly with <span>React, Next.js, TypeScript, and JavaScript</span>, with a focus on maintainable frontend architectures, reusable components, API integrations, performance, and responsive interfaces.</p>
              <p data-scroll-reveal>My experience spans <span>e-commerce, editorial platforms, mobility, booking, and other digital products</span>, working closely with multidisciplinary teams and contributing to technical and product decisions from solution definition to implementation.</p>
            </div>
          </div>
          <div className="profile__pic" data-scroll-reveal="card">
            <img src={ProfilePic} className="image-mask" alt="Jorge Rodríguez" />
          </div>
        </div>
      </section>
    </div>
  </div>
)

export default About
