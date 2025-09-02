import React from 'react';
import maPhoto from '../assets/profile.jpg'; // vérifie le nom exact de ton image

const About = () => {
  return (
    <section className="py-10 px-4">
      <h2 className="text-2xl font-bold mb-4">À propos de moi</h2>
      <div className="flex flex-col md:flex-row items-center">
        <img
          src={maPhoto}
          alt="Ma photo"
          className="w-40 h-40 rounded-full object-cover mb-4 md:mb-0 md:mr-6"
        />
        <p className="text-lg">
          Je suis un développeur passionné par la création d’applications web modernes.
        </p>
      </div>
    </section>
  );
};

export default About;


