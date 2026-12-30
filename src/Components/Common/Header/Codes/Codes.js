import React from 'react'
import './Codes.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCodepen, faGithub } from '@fortawesome/free-brands-svg-icons'

const Codes = () => (
    <div className="codes">
        <ul>
            <li><a href="https://codepen.io/JorgeGWD/" target="_blank" rel="noopener noreferrer" aria-label="CodePen"><FontAwesomeIcon icon={faCodepen} aria-hidden="true" /></a></li>
            <li><a href="https://github.com/JorgeGWD" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FontAwesomeIcon icon={faGithub} aria-hidden="true" /></a></li>
        </ul>
    </div>
)

export default Codes
