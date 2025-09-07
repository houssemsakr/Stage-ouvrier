import React from 'react';
import './Evenements.css'
import {Card} from '../index';
import Photo1 from '../../assets/images/photo1.jpg';
import photo4 from '../../assets/images/photo4.jpg';
import event2 from '../../assets/images/event2.jpg';
const Evenements = () => {
 return (
                <section className="product" id="product">
    <h1 className="title"> all Our <span>events</span></h1>
    <div className="events-product">
        <div className="inner-events-row">
            <Card Photo={Photo1} date='17/06/2023' event='Un forum régional des créateurs de contenus à Gafsa'/>
            {/* <div className="inner-events-col">
                <img src={Photo1} alt=""/>
                <div className="events-price">
                </div>
                <div className="events-star">
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                </div>
                <h2>17/06/2023</h2>
                <h3>Un forum régional des créateurs de contenus à Gafsa</h3>
            </div>
            <div className="inner-events-col">
                <img src={photo4} alt=""/>
                <div className="events-price">
                </div>
                <div className="events-star">
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                </div>
                <h2>02/06/2023</h2>
                <h3>Journée de sensibilisation à l'autonomisation économique et à l'entreprenariat</h3>
            </div>
            <div className="inner-events-col">
                <img src={event2} alt=""/>
                <div className="events-price">
                    
                </div>
                <div className="events-star">
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                    <i className="fa fa-star" aria-hidden="true"></i>
                </div>
                <h2>13/05/2023</h2>
                <h3>Panorama patrimonial</h3>
            </div> */}
        </div>
    </div>
</section>
)
}

export default Evenements
