import React from 'react'
import './intro.css'
import innerScreen from '../../assets/Inner screen.png'
import logo1 from '../../assets/Logo 1.png'
import logo2 from '../../assets/Logo 2.png'
import logo3 from '../../assets/logo 3.png'
import logo4 from '../../assets/Logo 4.png'
import logo5 from '../../assets/Logo 5.png'
import logo6 from '../../assets/logo 6.png'

const Intro = () => {
  return (
    <section id='intro'>
      <h1>Browse everything.</h1>
      <div className="image">
        <span className="background"></span>
        <img src={innerScreen} alt="innerScreen" className='innerScreen'/>
      </div>
      <div className="intro2">
        <p>Trusted by:</p>
        <span className="introImg">
            <img src={logo1} alt="logoImage" className='logoImage' />
            <img src={logo2} alt="logoImage" className='logoImage' />
            <img src={logo3} alt="logoImage" className='logoImage' />
            <img src={logo4} alt="logoImage" className='logoImage' />
            <img src={logo5} alt="logoImage" className='logoImage' />
            <img src={logo6} alt="logoImage" className='logoImage' />
        </span>
      </div>
      <span className="line"></span>
    </section>
  )
}

export default Intro
