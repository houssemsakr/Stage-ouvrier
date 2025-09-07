import React from 'react';
import './Card.css'
import Photo1 from '../assets/images/photo1.jpg';
import photo4 from '../assets/images/photo4.jpg';
import event2 from '../assets/images/event2.jpg';

const Card = (props) => {
  return (
  
    <div className="inner-events-col">
                <img src={props.Photo} alt=""/>
                <div className="events-price">
                </div>
                <div className="events-star">
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                </div>
                <h2>{props.date}</h2>
                <h3>{ props.event}</h3>
            </div>
   
      //  <div className="inner-events-col">
      //           <img src={Photo1} alt=""/>
      //           <div className="events-price">
      //           </div>
      //           <div className="events-star">
      //               <i className="fa fa-star" aria-hidden="true"></i>
      //               <i className="fa fa-star" aria-hidden="true"></i>
      //               <i className="fa fa-star" aria-hidden="true"></i>
      //               <i className="fa fa-star" aria-hidden="true"></i>
      //               <i className="fa fa-star" aria-hidden="true"></i>
      //           </div>
      //           <h2>17/06/2023</h2>
      //           <h3>Un forum régional des créateurs de contenus à Gafsa</h3>
      //       </div>
   
  )
}

export default Card
