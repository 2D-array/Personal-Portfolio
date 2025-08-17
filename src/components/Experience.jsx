import React from "react";
import { ResumeItems } from "../constant/data";

//motion
import { motion } from "motion/react";
import * as variants from "../motion/animation";

const Experience = () => {
  return (
    <section className="section" id="resume">
      <motion.div
        variants={variants.staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="container"
      >
        <motion.h2 variants={variants.fadeInUp} className="text-center mb-12">My Resume</motion.h2>
        {/* Wrapper */}
        <div className="grid gap-10 lg:gap-20 lg:grid-cols-1">
          {ResumeItems.map((item) => (
            <motion.div
              variants={variants.fadeInUp}
              key={item.id}
              className="divide-y divide-neutral-800"
            >
              {/* title */}
              <h3 className="text-2xl font-semibold mt-8 pb-3 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">{item.title}</h3>
              {/* list */}
              <div className="mt-10 space-y-6">
                {item.list.map((listItem, index) => (
                  <div
                    key={index}
                    className="bg-neutral-800/30 p-6 rounded-lg border border-neutral-700 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10"
                  >
                    <div className="flex justify-between items-start flex-wrap gap-6">
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold text-white mb-2">{listItem.role}</h4>
                        <p className="text-indigo-400 font-medium mb-2">{listItem.label}</p>
                        {listItem.description && (
                          <p className="text-gray-400 text-sm leading-relaxed">{listItem.description}</p>
                        )}
                      </div>
                      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                        {listItem.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;