import React from 'react'
import './work.css'
import portfolio1 from '../../assets/my-portfolio1.jpg';
import portfolio2 from '../../assets/my-portfolio2.jpg';
import portfolio3 from '../../assets/my-portfolio3.jpg';
import portfolio4 from '../../assets/my-portfolio4.jpg';

const Work = () => {
  return (
    <div className='works'>
      <h2 className="workTitle">My Portfolio</h2>
      <p>Welcome to my web development portfolio, I am a passionate and creative web developer with a keen eye for detail and a love for crafting user-centric digital experiences. My journey in the world of web development has been driven by a commitment to excellence and a relentless pursuit of innovation.</p>
      <div className="workImgs">
        <img src={portfolio1} alt="" className='workImg' />
        <img src={portfolio2} alt="" className='workImg' />
        <img src={portfolio3} alt="" className='workImg' />
        <img src={portfolio4} alt="" className='workImg' />
      </div>
      <button className="workBtn">See More</button>
    </div>
  )
}

export default Work
