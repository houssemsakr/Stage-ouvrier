import React from 'react';
import './SallesActivites.css';
import photo5 from '../../assets/images/photo5.jpg';
import photo7 from '../../assets/images/photo7.jpg';
import photo14 from '../../assets/images/photo14.jpg';
import photo16 from '../../assets/images/photo16.jpg';
import photo8 from '../../assets/images/photo8.jpg';

const SallesActivites = () => {
  return(
                    <section class="expert" id="Salles d'activités">
    <div class="titre">
        <h1 class="titre-texte"> <span>S</span>alles d'activités</h1>
    </div>
    <div class="contenu">
        <div class="box">
            <div class="imbox">
                <img src={photo5}alt=""/>
            </div>
            <div class="text">
                <h2>salle informatique</h2>
            </div>
        </div>
        <div class="box">
            <div class="imbox">
                <img src={photo7} alt=""/>
            </div>
            <div class="text">
                <h2>salle de beaux-arts </h2>
            </div>
        </div>
        <div class="box">
            <div class="imbox">
                <img src={photo14} alt=""/>
            </div>
            <div class="text">
                <h2>salle polyvalents</h2>
            </div>
        </div>
        <div class="box">
            <div class="imbox">
                <img src={photo16} alt=""/>
            </div>
            <div class="text">
                <h2>salle de sport</h2>
            </div>
        </div>
        <div class="box">
            <div class="imbox">
                <img src={photo8} alt=""/>
            </div>
            <div class="text">
                <h2>salle de musique</h2>
            </div>
        </div>
      
  </div>
</section>
    
)
}

export default SallesActivites
