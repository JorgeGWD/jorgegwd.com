import React from 'react'
import SectionHeading from '../Common/SectionHeading/SectionHeading'
import "./Contact.css"
import Button from '../Common/Button/Button'
// import Modal from '../Common/Modal/Modal'
// import useModal from '../Common/Modal/useModal'
// import Form from '../Common/Form/Form'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faMobile, faEnvelope } from "@fortawesome/free-solid-svg-icons"
import { faTwitter, faLinkedin } from '@fortawesome/free-brands-svg-icons'

const Contact = () => {

    // const { open, openModal, closeModal } = useModal()

    return (
        <div className="container" id='contact'>
            <div className="contact content">
                <div className="contact__box">
                    <section className="contact__section" aria-labelledby="contact-title">
                        <SectionHeading number="05" label="Let’s connect" title="Contact" id="contact-title" dark centered />
                        <div className="contact__cta" data-scroll-reveal>
                            <Button
                                className="ghost__btn"
                                href="mailto:jorge.rodriguez.r@gmail.com"
                                text="Let's talk"
                            />
                        </div>
                        {/*
                            open ? (
                                <Modal
                                    close={closeModal}
                                    render={() => <Form />}
                                />
                            ) : null
                        */}
                        <div className="contact__data__box">
                            <div className="contact__data" data-scroll-reveal="card">
                                <h3>You can also find me on</h3>
                                <a className="contact__data__info" href="https://twitter.com/JorgeGWD" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faTwitter} /><h5>twitter.com/jorgegwd</h5></a>
                                <a className="contact__data__info" href="https://www.linkedin.com/in/jorgegwd" target="_blank" rel="noopener noreferrer"><FontAwesomeIcon icon={faLinkedin} /><h5>linkedin.com/in/jorgegwd</h5></a>
                            </div>
                            <div className="contact__data" data-scroll-reveal="card">
                                <h3>Or contact me directly</h3>
                                <div className="contact__data__info">
                                    <FontAwesomeIcon icon={faMobile} /><h5 className="phone"><a href="https://wa.me/573142624751" target="_blank" rel="noopener noreferrer">(+57) 314 262 4751</a></h5>
                                </div>
                                <div className="contact__data__info">
                                    <FontAwesomeIcon icon={faEnvelope} /><h5 className="email"><a href="mailto:jorge.rodriguez.r@gmail.com">jorge.rodriguez.r@gmail.com</a></h5>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default Contact
