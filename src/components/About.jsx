import React from "react";
import { aboutItems } from "../constant/data";

//motion
import { motion } from "motion/react";
import * as variants from "../motion/animation";

const About = () => {
  return (
    <section className="section bg-secondary-clr" id="about">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        <motion.h2 variants={variants.fadeInUp}>About me</motion.h2>
        <motion.p variants={variants.fadeInUp} className="mt-3 mb-9 leading-relaxed">
          I'm a Full Stack Developer with hands-on experience building scalable 
          and responsive web applications using GoLang and MERN stack (MongoDB, Express.js, React.js, Node.js). 
          I specialize in RESTful API design, containerization with Docker and Kubernetes, 
          and deploying applications on cloud platforms like Azure, AWS, and GCP. 
          
          <br /><br />
          With a strong foundation in both SQL and NoSQL databases, CI/CD pipelines, 
          and microservices architecture, I'm passionate about creating high-impact 
          products in fast-paced startup environments. Currently pursuing my Bachelor's 
          in Computer Science at Jain University, Bengaluru.
        </motion.p>

        {/* Skills */}
        <div className="">
          <motion.p
            variants={variants.fadeInUp}
            className="font-semibold text-white text-xl mb-3"
          >
            Technical Skills:
          </motion.p>

          <div className="grid md:grid-cols-2 gap-4">
            {aboutItems.map((item, index) => (
              <motion.div 
                variants={variants.fadeInUp} 
                key={item.id}
                className="bg-neutral-800/50 p-4 rounded-lg border border-neutral-700 hover:border-indigo-500/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-green-400 text-sm">✓</span>
                  <p className="text-gray-300">{item.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;