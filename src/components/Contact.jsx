import React from "react";
import { contactItems } from "../constant/data";
import { RiGithubFill, RiLinkedinBoxFill, RiCodeSSlashLine, RiTrophyLine } from "@remixicon/react";

//motion
import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Contact = () => {
  return (
    <section className="py-20" id="contact">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container grid gap-10 md:grid-cols-2 md:divide-x md:divide-neutral-800"
      >
        {/* Content */}
        <motion.div variants={variants.fadeIn}>
          <h2 className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Get In Touch</h2>
          <p className="mt-3.5 mb-7 leading-relaxed">
            Ready to collaborate on your next full-stack project? Let's discuss how I can help bring your ideas to life 
            with modern web technologies and scalable solutions.
          </p>

          {/* list */}
          <ul className="space-y-4 mb-8">
            {contactItems.map((item) => (
              <li key={item.id} className="flex items-center gap-3 p-3 bg-neutral-800/30 rounded-lg border border-neutral-700 hover:border-indigo-500/50 transition-colors">
                <p className="text-white font-semibold min-w-max">{item.label}</p>
                {item.href ? (
                  <a 
                    href={item.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-indigo-400 hover:text-indigo-300 transition-colors break-all"
                  >
                    {item.link}
                  </a>
                ) : (
                  <span className="text-gray-300">{item.link}</span>
                )}
              </li>
            ))}
          </ul>

          {/* Social profiles */}
          <div className="space-y-4">
            <p className="text-white font-semibold">Connect with me:</p>
            <div className="flex items-center gap-4">
              <a 
                href="https://www.linkedin.com/in/aditya-upadhyay-dev/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-blue-500/25"
                title="LinkedIn Profile"
              >
                <RiLinkedinBoxFill size={24} className="text-white" />
              </a>
              <a 
                href="https://github.com/2D-array" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-gray-600 p-3 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-gray-500/25"
                title="GitHub Profile"
              >
                <RiGithubFill size={24} className="text-white" />
              </a>
              <a 
                href="https://leetcode.com/u/2d-array/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-orange-600 hover:bg-orange-700 p-3 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-orange-500/25"
                title="LeetCode Profile"
              >
                <RiCodeSSlashLine size={24} className="text-white" />
              </a>
              <a 
                href="https://codeforces.com/profile/twoD_Array" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-red-600 hover:bg-red-700 p-3 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-red-500/25"
                title="Codeforces Profile"
              >
                <RiTrophyLine size={24} className="text-white" />
              </a>
            </div>
          </div>
        </motion.div>
        
        {/* Form */}
        <motion.form
          variants={variants.fadeIn}
          action=""
          className="grid gap-5 bg-neutral-800/20 p-8 rounded-lg border border-neutral-700"
        >
          <h3 className="text-xl font-semibold text-white mb-4">Send me a message</h3>
          
          {/* Input field */}
          <div className="grid gap-2">
            <label htmlFor="name" className="text-white font-medium">Name *</label>
            <input
              type="text"
              id="name"
              placeholder="Your name"
              required
              className="input bg-neutral-800 border-neutral-600 text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none transition-colors rounded-lg"
            />
          </div>
          
          {/* Input field */}
          <div className="grid gap-2">
            <label htmlFor="email" className="text-white font-medium">Email *</label>
            <input
              type="email"
              id="email"
              placeholder="your.email@example.com"
              required
              className="input bg-neutral-800 border-neutral-600 text-white placeholder-gray-400 focus:border-indigo-500 focus:outline-none transition-colors rounded-lg"
            />
          </div>
          
          {/* Text area */}
          <div className="grid gap-2">
            <label htmlFor="message" className="text-white font-medium">Message *</label>
            <textarea
              id="message"
              placeholder="Tell me about your project or just say hello!"
              className="h-32 w-full border border-neutral-600 bg-neutral-800 text-white placeholder-gray-400 p-4 resize-none focus:border-indigo-500 focus:outline-none transition-colors rounded-lg"
              required
            />
          </div>

          <button 
            type="submit"
            className="primary-btn max-w-max bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 border-none shadow-lg hover:shadow-indigo-500/25 transition-all duration-200"
          >
            Send Message
          </button>
        </motion.form>
      </motion.div>
    </section>
  );
};

export default Contact;