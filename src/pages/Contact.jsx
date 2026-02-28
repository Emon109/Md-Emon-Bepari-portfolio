import React from 'react';
import '../styles/contact1.css';

const Contact = () => {
  return (
    <div className="contact-container">
      <h1 className="main-heading">Let's Get In Touch</h1>
      
      <div className="contact-info">
        <div className="info-item">
          <i className="fas fa-phone-alt"></i>
          <p>01316142150</p>
        </div>
        <div className="info-item">
          <i className="fas fa-envelope"></i>
          <p>enemon109@gmail.com</p>
        </div>
        <div className="info-item">
          <a href="https://www.linkedin.com/feed/"><i className="fab fa-linkedin"></i></a> &nbsp;  &nbsp;  &nbsp;
          <a href="https://web.facebook.com/"><i className="fab fa-facebook"></i></a>
        </div>
      </div>

      <h2 class="form-heading">Or fill out the form below</h2>

      <form className="contact-form">

         <div>
  <div className="form-row">
    <div className="form-group">
      <div className="input-icon-wrapper">
        <i className="fas fa-search" />
        <input type="text" id="full-name" placeholder="Enter your full name..." />
      </div>
    </div>
    <div className="form-group">
      <div className="input-icon-wrapper">
        <i className="fas fa-envelope" />
        <input type="email" id="inquiry-email" placeholder="Enter your email address..." required />
      </div>
    </div>
  </div> <br />
  <div className="form-row">
    <div className="form-group">
      <div className="input-icon-wrapper">
        <i className="fas fa-keyboard" />
        <input type="text" id=" Purpose" placeholder="Enter your  Purpose..." />
      </div>
    </div>
    <div className="form-group">
      <div className="input-icon-wrapper">
        <i className="fas fa-phone-alt" />
        <input type="tel" id="phone-number" placeholder="Enter your phone number..." />
      </div>
    </div>
  </div> <br />
  <div className="form-row message-row">
    <div className="form-group full-width">
      <div className="input-icon-wrapper textarea-wrapper">
        <i className="fas fa-comment-alt" />
        <textarea id="message" rows={5} placeholder="Enter your message here..." required defaultValue={""} />
      </div>
    </div>
  </div>
</div>


        <div className="submit-row">
          <button type="submit" className="submit-button">
            Submit Form <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </form>
    </div>
  );
};

export default Contact;