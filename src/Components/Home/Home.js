import React from 'react'
import Typing from './Typing/Typing'
import Button from '../Common/Button/Button'
import './Home.css'
import useHomeIntroReady from '../Common/Motion/useHomeIntroReady'
// import Modal from '../Common/Modal/Modal'
// import useModal from '../Common/Modal/useModal'
// import Form from '../Common/Form/Form'

const Home = () => {
    const introReady = useHomeIntroReady()

    // const { open, openModal, closeModal } = useModal()

    return (
        <div className="container" id='home' data-home-intro-ready={introReady}>
            <div className="home__content">
                <div className="home__box">
                    <Typing ready={introReady} />
                    <Button
                        className="ghost__btn"
                        href="mailto:jorge.rodriguez.r@gmail.com"
                        text="Tell me about your project"
                    />
                    {/*
                        open ? (
                            <Modal
                                close={closeModal}
                                render={() => <Form />}
                            /> 
                        ) : null
                        */}
                </div>
            </div>
        </div>
    )
}

export default Home
