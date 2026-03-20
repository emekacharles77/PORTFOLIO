import React from 'react'
import "./contact.css";
// import facebook from '../../assets/facebook_logo.png';
import walmart from '../../assets/logo-walmart-vector.png'
import microsoft from '../../assets/microsoft.png'
import gitupIcon from '../../assets/gitup_logo_2.png'
import instagramIcon from '../../assets/instagram_logo.png'

const Contact = () => {
  return (
    <div>
      <section className="contactPage">
      <div className="clients">
       <h1 className="clientPageTitle">My Clients</h1>
       <p className="clientDescription">i have had the opportunity to work with divers group of companies.
        some of the notable companies i have worked with includes
       </p>
       <div className="clientImgs">
        {/* <img src={facebook} alt="client" className="clientImg facebook" /> */}
        <img src={walmart} alt="client" className="clientImg" />
        <img src={microsoft} alt="client" className="clientImg" />

       </div>
      </div>
      <div id="contact">
          <hi className="clientPageTitle">Contact Me</hi>
          <p className="contactDesc">Please fill out the form below to discuss any work opportunities</p> 
          <form className='contactForm'>
            <input type="text" className="name" placeholder='Your Name'/>
            <input type="text" className="email" placeholder='Your Name' />
            <textarea className='msg' name="message" rows="5" placeholder='Your Message'></textarea>
             <button type='submit' value="send" className="submitbtn">submit</button>
             <div className="links">
              <img src={gitupIcon} alt="" className="link git" />
              <img src={instagramIcon} alt="" className="link" />
             </div>
          </form>
         
      </div>
      </section>
    </div>
  )
}

export default Contact
