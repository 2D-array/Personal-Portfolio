import React from "react";
import { heroIcons } from "../constant/data";
import Button from "./Button";
import { BackgroundGradient } from "./ui/BackgroundGradient";

//motion
import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Hero = () => {
  return (
    <section className="py-28 lg:pt-40" id="home">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container flex flex-col items-center"
      >
        {/* Image */}
        <motion.div variants={variants.fadeIn}>
          <BackgroundGradient className="w-70 h-70 lg:w-80 lg:h-80 rounded-full  bg-zinc-900">
            <figure className="rounded-full overflow-hidden">
              <img
                src="/images/hero-img.jpg"
                alt="Aditya Upadhyay"
                width={452}
                height={452}
              />
            </figure>
          </BackgroundGradient>
        </motion.div>
        {/* Content */}
        <div className="text-center mt-8">
          <motion.h1
            variants={variants.fadeInUp}
            className="text-3xl lg:text-5xl mb-1.5 font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent"
          >
            Hi, I'm Aditya Upadhyay
          </motion.h1>
          <motion.h2 
            variants={variants.fadeInUp}
            className="text-xl lg:text-2xl text-gray-300 font-medium"
          >
            Full Stack Developer
          </motion.h2>
          <motion.p
            variants={variants.fadeInUp}
            className="max-w-[820px] mx-auto mt-4 mb-6 text-gray-400 leading-relaxed"
          >
            Full Stack Developer with hands-on experience in building scalable and responsive web applications using GoLang and MERN stack. 
            Skilled in RESTful API design, containerization (Docker, Kubernetes), and cloud platforms (Azure, AWS, GCP). 
            Passionate about contributing to high-impact products in fast-paced startup environments.
          </motion.p>

          {/* Wrapper */}
          <motion.div
            variants={variants.fadeInUp}
            className="flex items-center gap-5 justify-center"
          >
            {heroIcons.map((icon) => (
              <a
                href={icon.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-400 transition-colors transform hover:scale-110 duration-200"
                key={icon.id}
              >
                <icon.icon size={30} />
              </a>
            ))}
          </motion.div>

          {/* btn wrapper */}
          <motion.div
            variants={variants.fadeInUp}
            className="mt-10 flex items-center gap-5 justify-center flex-wrap"
          >
            <Button label="Download Resume" classes="primary-btn" icon />
            <Button label="Let's Collaborate" classes="secondary-btn" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;