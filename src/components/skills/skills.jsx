import React from 'react'
import './Skills.css';
import web from '../../assets/web-logo.jpg'
// import app from '../../assets/app-logo.jpeg'

const Skills = () => {
  return (
    <section id='skills'>
        <span className="skillTitle">About Me</span>
        <span className="desc">I am a skilled fullstack Web Developer with a proven track record in creating dynamic and visually stunning web applications. Proficient in HTML, CSS, JAVASCRIPT, REACT.JS and NODE.JS, I bring a passion for clean and efficient code, coupled with a keen eye for design. With a commitment to staying abreast of the latest industry trends and technologies, I am dedicated to delivering high-quality and user-friendly digital experiences.</span>
        <div className="skillbars">
            <div className="skillbar">
                <img src={web} alt="WebDesign" className="skillbarImg" />
                <div className="skillbarText">
                    <h1>Website Development</h1>
                    <p>As a seasoned website developer, I am passionate about transforming ideas into captivating and functional online experiences. With a proven track record in HTML, CSS, JAVASCRIPT, REACT.JS and NODE.JS, I specialize in creating seamless, responsive, and user-friendly websites that leave a lasting impression.</p>
                </div>
            </div>
            {/* <div className="skillbar">
                <img src={app} alt="AppDesign" className="skillbarImg" />
                <div className="skillbarImg">
                    <h1>App Development</h1>
                    <h3>Welcome to Charles App Development Hub</h3>
                    <p>Embark on a journey of innovation and seamless functionality with [Your Name], your go-to app developer. With a passion for turning ideas into intuitive and feature-rich mobile applications, I specialize in creating apps that stand out in today's dynamic digital landscape.</p>
                </div>
            </div> */}
            <div className="skillbarSection">
     <div className="mySkills">
        <div className="mySkill">
            <div className="skillName">
             <p>HTML & CSS</p>
            </div> 
         <div className="line"><hr  style={{width:"60%"}}/></div>
        </div>
        <div className="mySkill">
    <div className="skillName">
     <p>JAVASCRIPT</p>
    </div>  
    <div className="line"><hr  style={{width:"75%"}}/></div>
    </div>
        <div className="mySkill">
        <div className="skillName">
             <p>REACT JS</p>
         </div>  
            <div className="line"><hr  style={{width:"65%"}}/></div>
        </div>
        <div className="mySkill">
            <div className="skillName">
              <p>NODE JS</p>
           </div>  
            <div className="line"><hr  style={{width:"70%"}}/></div>
        </div>
     </div>
     </div>
     <div className="mySkillAchievements">
        <div className="mySkillAchiement">
            <h1>2+</h1>
            <p>YEARS OF EXPERIENCE</p>
        </div>
        <hr />
        <div className="mySkillAchiement">
            <h1>10+</h1>
             <p>PROJECTS COMPLETED</p>
        </div>
     </div>
        </div>
    </section>
  )
}

export default Skills
