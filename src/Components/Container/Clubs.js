import React from 'react';
import './Clubs.css';
import photo5 from '../../assets/images/photo5.jpg'
import photo6 from '../../assets/images/photo6.jpg'
import photo7 from '../../assets/images/photo7.jpg'
import photo77 from '../../assets/images/photo77.jpg'
import photo10 from '../../assets/images/photo10.jpg'
import photo11 from '../../assets/images/photo11.jpg'
import photo12 from '../../assets/images/photo12.jpg'
import photo13 from '../../assets/images/photo13.jpg'
import photo14 from '../../assets/images/photo14.jpg'
import photo15 from '../../assets/images/photo15.jpg'
import photo16 from '../../assets/images/photo16.jpg'
import photo18 from '../../assets/images/photo18.jpg'
import photo20 from '../../assets/images/phot20.jpg'
import photo21 from '../../assets/images/photo21.jpg'
const Clubs = () => {
    return (
 <div>
    <section id="about" class="about">
        <div class="about-content">
            <h2>Club informatique</h2>
        </div>
        <div class="image">
             <img src={photo6} alt="img"/>  
        </div>
        <div class="image">
            <img src={photo5} alt="img"/>  
       </div>
    </section>
    <section id="about" class="about">
        <div class="about-content">
            <h2>Club des beaux-arts</h2>
        </div>
        <div class="image">
             <img src={photo77} alt="img"/>  
        </div>
        <div class="image">
            <img src={photo7} alt="img"/>  
       </div>
    </section>
    <section id="about" class="about">
        <div class="about-content">
            <h2>Club de journalisme citoyen</h2>
        </div>
        <div class="image">
             <img src={photo10} alt="img"/>  
        </div>
        <div class="image">
            <img src={photo11} alt="img"/>  
       </div>
    </section>
    <section id="about" class="about">
        <div class="about-content">
            <h2>Club de jeux</h2>
        </div>
        <div class="image">
             <img src={photo12} alt="img"/>  
        </div>
        <div class="image">
            <img src={photo13} alt="img"/>  
       </div>
    </section>
    <section id="about" class="about">
        <div class="about-content">
            <h2>Club expression corporelle</h2>
        </div>
        <div class="image">
             <img src={photo14} alt="img"/>  
        </div>
        <div class="image">
            <img src={photo15} alt="img"/>  
       </div>
    </section>
    <section id="about" class="about">
        <div class="about-content">
            <h2>Club de sport</h2>
        </div>
        <div class="image">
             <img src={photo16} alt="img"/>  
        </div>
        <div class="image">
            <img src={photo18} alt="img"/>  
       </div>
    </section>
    <section id="about" class="about">
        <div class="about-content">
            <h2>Club de musique</h2>
        </div>
        <div class="image">
             <img src={photo20} alt="img"/>  
        </div>
        <div class="image">
            <img src={photo21} alt="img"/>  
       </div>
    </section>
</div>
             )
}

export default Clubs
