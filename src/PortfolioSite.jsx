import React from 'react';
import { motion } from 'framer-motion';

export default function PortfolioSite(){
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
        <h1 className="text-xl font-bold">Alishan Kazmi</h1>
        <nav className="flex gap-4 text-sm">
          <a href="#portfolio" className="hover:underline">Portfolio</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <a href="/Alishan_Kazmi_CV_2025.pdf" download className="px-3 py-1 border rounded">Download CV</a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-6">
        <section className="text-center py-12">
          <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-3xl font-bold">
            Motion Graphic Designer & 2D Animator
          </motion.h2>
          <p className="mt-3 text-gray-600">Creating explainer videos, promos, and animations that bring stories to life.</p>
        </section>

        <section id="portfolio" className="py-12">
          <h3 className="text-2xl font-semibold">Portfolio</h3>
          <p className="mt-2 text-gray-600">View my full portfolio on Behance:</p>
          <a href="https://www.behance.net/gallery/204705441/2D-Motion-Portfolio-2024" target="_blank" rel="noopener noreferrer"
            className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white rounded">
            Open Behance Portfolio
          </a>
        </section>

        <section id="about" className="py-12">
          <h3 className="text-2xl font-semibold">About Me</h3>
          <div className="mt-4 flex flex-col md:flex-row gap-6 items-start">
            <img src="https://media.licdn.com/dms/image/D4D03AQG-LinkedInProfilePic" 
                 alt="Ali Shan" className="w-40 h-40 object-cover rounded-lg"/>
            <div>
              <p className="text-gray-700">Creative and detail-oriented Motion Graphic Designer & 2D Animator with 4+ years of experience in animations, explainer videos, and motion graphics. Skilled in Adobe Creative Suite and visual storytelling. Working remotely with top Saudi brands since 2025.</p>
              <a href="/Alishan_Kazmi_CV_2025.pdf" download className="mt-4 inline-block px-4 py-2 border rounded">
                Download CV
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="py-12">
          <h3 className="text-2xl font-semibold">Contact</h3>
          <p className="mt-2">Email: <a href="mailto:shan41248@gmail.com" className="underline">shan41248@gmail.com</a></p>
          <p className="mt-1">WhatsApp: <a href="https://wa.me/923430207794" className="underline">+92 343 0207794</a></p>
          <p className="mt-1">LinkedIn: <a href="https://www.linkedin.com/in/alishan-kazmi-423743268" className="underline">View Profile</a></p>
        </section>
      </main>

      <footer className="text-center text-sm text-gray-600 py-6 border-t">
        © {new Date().getFullYear()} Alishan Kazmi — Motion Graphics
      </footer>
    </div>
  );
}