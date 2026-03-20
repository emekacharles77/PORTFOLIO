import React, { useState } from 'react'
import './navbar.css'
import contactImg from '../../assets/contact.png'
import {Link} from 'react-scroll';
import hamburger from '../../assets/hamburger menu icon.png'

const Navbar = () => {

  const [showMenu, setShowMenu] = useState(false);
  return (
    <nav className='navbar'>
    <h1 onClick={()=> {
      document.getElementById('intro').scrollIntoView({behavior: "smooth"});
    }}>CH.</h1> 
    <div className='desktopMenu'>
      <Link activeClass='active' to="intro" spy={true} smooth={true} offset={-100} duration={500} className='desktopMenuList'>Home</Link>
      <Link activeClass='active' to="skills" spy={true} smooth={true} offset={-80} duration={500} className='desktopMenuList'>About</Link>
      <Link activeClass='active' to="works" spy={true} smooth={true} offset={-80} duration={500} className='desktopMenuList'>Portfolio</Link>
      <Link activeClass='active' to="clients" spy={true} smooth={true} offset={-80} duration={500} className='desktopMenuList'>Clients</Link>
    </div>
  <button className='desktopBtn' onClick={() => {
    document.getElementById('contact').scrollIntoView({behavior: "smooth"});
  }}>
    <img src={contactImg} alt="" className='desktopmenuImg'/>Contact Me</button>

  <img src={hamburger} alt="menu" className='mobmenu' onClick={()=>setShowMenu(!showMenu)}/> 
  <div className='navMenu'style={{display: showMenu ? 'flex' : 'none'}}>
  <Link activeClass='active' to="intro" spy={true} smooth={true} offset={-100} duration={500} className='MenuList'onClick={()=>setShowMenu(false)}>Home</Link>
  <Link activeClass='active' to="skills" spy={true} smooth={true} offset={-80} duration={500} className='MenuList'onClick={()=>setShowMenu(false)}>About</Link>
  <Link activeClass='active' to="works" spy={true} smooth={true} offset={-80} duration={500} className='MenuList'onClick={()=>setShowMenu(false)}>Portfolio</Link>
  <Link activeClass='active' to="clients" spy={true} smooth={true} offset={-80} duration={500} className='MenuList'onClick={()=>setShowMenu(false)}>clients</Link>
  <Link activeClass='active' to="contact" spy={true} smooth={true} offset={-80} duration={500} className='MenuList'onClick={()=>setShowMenu(false)}>Contact</Link>
  </div>
  </nav>
  )
}

export default Navbar
