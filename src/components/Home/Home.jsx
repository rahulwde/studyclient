import React from 'react';
import HeroSlider from '../hero/HeroSlider';
import WhyChooseUs from '../WhyChooseUs';
import WhatWeOffer from '../WhatWeOffer';
import RequestFreeTrial from '../RequestFreeTrial ';
import SubjectCategories from '../SubjectCategories';

const Home = () => {
  return (
    <div>
      <HeroSlider></HeroSlider>
      <WhyChooseUs/>
      <WhatWeOffer/>
      <RequestFreeTrial/>
      <SubjectCategories/>
     </div>
  );
};

export default Home;