import React from 'react';
import profileImg from '../assets/profile.jpg';

function About() {
  return (
    <div className="text-center p-8">
      <h2 className="text-2xl font-bold mb-4">À propos de moi</h2>
      <img
        src={profileImg}
        alt="Moi"
        className="w-40 h-40 rounded-full mx-auto mb-4 object-cover"
      />
      <p>Je suis développeur passionné, prêt à créer des projets incroyables !</p>
    </div>
  );
}

export default About;

