import React from 'react';
import HeroSlider from '../hero/HeroSlider';
import WhyChooseUs from '../WhyChooseUs';
import WhatWeOffer from '../WhatWeOffer';
import RequestFreeTrial from '../RequestFreeTrial ';
import SubjectCategories from '../SubjectCategories';
// import ClientTestimonials from '../ClientTestimonials';
import AvailableSessions from '../AvailableSessions';
// import OurClientsSay from '../OurClientsSay';

const Home = () => {
  return (
    <div>
      <HeroSlider></HeroSlider>
      <AvailableSessions/>
      <WhyChooseUs/>
      <WhatWeOffer/>
      <RequestFreeTrial/>
      <SubjectCategories/>
      {/* <OurClientsSay/> */}
      {/* <ClientTestimonials/> */}
     </div>
  );
};

export default Home;