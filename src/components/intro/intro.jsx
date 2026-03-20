import React from 'react'
import './intro.css';
import image from '../../assets/portfolio-image2.png';
import {Link} from 'react-scroll';

const Intro = () => {
  return (
    <section id='intro'>
    <div className="introContent">
     <span className="hello">Hello,</span>
     <span className="introText">I'm <span className="introName">Charles</span><br />A Web Developer </span>
     <p className="introPara">I am a skilled web developer with experience in creating <br />visually appealing and user -friendly websites.</p>
     <Link><button className="btn"> Hire Me</button></Link>
    </div>
    <img src={image} alt="profile" className='image'/>
    
    </section>
  )
}

export default Intro