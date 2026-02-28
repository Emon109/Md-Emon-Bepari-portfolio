import React from 'react';
import { Link } from 'react-router-dom';
import myPic from '../assets/mypic.jpeg';
import "../styles/home.css";

const Home = () => {
  return (
    <main className="hero-section">
      <div className="text-content">
        <p className="greeting">EMON BEPARI</p>
        <p className="title">Software Developer</p>
        <p className="bio">
          I’m a Software Developer committed to delivering clean code, smooth
          user experiences, and meaningful solutions.
        </p>
        <br/>
        <Link to="/about"><button className="btn-1">Know me more</button></Link>
      </div>
      <div className="images">
        <img src={myPic} alt="Md Emon Bepari" className="profile-image" />
      </div>
    </main>
  );
};

export default Home;