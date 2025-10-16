import React from 'react'
import {Tilt} from 'react-tilt';
import {motion} from 'framer-motion';
import { styles } from '../styles';
import { services } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc';

const ServiceCard = ({index, title, icon}) => {
  return (
    <Tilt className="xs:w-[250px] w-full">
      <motion.div 
      variants={fadeIn("right", "spring",0.5 * index, 0.75)}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
      >
          <div 
          options={{
            max:45,
            scale:1,
            speed:450
          }}
          className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280] flex
          justify-evenly items-center flex-col"
          >
            <img src={icon} alt={title} className="w-16 h-16 object-contain"/>
            <h3 className="text-white text-[20px] font-bold text-center">{title}</h3>

          </div>

      </motion.div>
      </Tilt>
  )
}
const About = () => {
  return (
<>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>
        Introduction
      </p>
      <h2 className={styles.sectionHeadText}>Overview.</h2>
    </motion.div>

    <motion.p variants={fadeIn("","", 0.1, 1)}  className="mt-4 text-secondary text-[17px] 
    max-w-3xl leading-[30px] whitespace-pre-line"
    >
        {`As a Computer Science Engineer with multidisciplinary expertise, I specialize in developing solutions for modern technological challenges. My approach focuses on adapting to emerging technologies that address the evolving needs of our society.

        With comprehensive experience across various domains of computer science, I bring versatile skills in:

        • Machine Learning Engineering & AI Solutions
        • Mobile Development across Multiple Platforms
        • Web Development & Modern Frameworks
        • Cyber Security & Threat Analysis

        My primary focus lies in artificial intelligence, particularly Large Language Models (LLMs). I'm passionate about contributing to the evolution of AI systems working to transform current Artificial Narrow Intelligence towards more generalized and sophisticated approaches that can solve complex, multifaceted problems across various domains.`}
    </motion.p>


    <div className="mt-20 flex flex-wrap gap-10">
      {services.map((service, index) => (
        <ServiceCard key={service.title} index={index} {...service} />
      ))}
    </div>

</>


  )
}

export default SectionWrapper(About, "about")