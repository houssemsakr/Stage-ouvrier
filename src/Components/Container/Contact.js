import React from 'react';
import './Contact.css';
import photo30 from '../../assets/images/photo30.jpg'
const Contact = () => {
return (
                <footer class="contact" id="contact">
                         
                         <div class="call-contact-row">
                                 <div class="call-contact-col">
                                     <img src={photo30} alt="img" class="images"/>
                                 </div>
                             <div class="call-contact-col">
                             <h1>Contact Us</h1>
                             <div class="social">
                                  <i class="fab fa-facebook"></i>
                                  <i class="fab fa-instagram"></i>
                                  <i class="fab fa-pinterest"></i>
                             </div>
                             <p>Cité Ennour 2190 Sned, Gafsa,Tunisia  <br/>76 290 105</p>
                             <p>We want to hear from you, write us:</p>
                             <form id="formdetails" method="get">
                                 <input type="text" name="name" id="name" placeholder="Please Enter Your Name" required/>
                                 <input type="text" name="email" id="email" placeholder="Please Enter Your E-mail" required/>
                                 <input type="text" name="mobile" id="mobile" placeholder="Please Enter Your Mobile No." required/>
                                 <textarea row="8" col="10" name="msg" placeholder="Give Your Opinion"></textarea>
                                 <button class="btn">Submit<i class="fas fa-angle-right"></i></button>
                             </form>
                         </div>
                     </div>
                     </footer>
             )
}

export default Contact
