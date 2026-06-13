import {Tilt} from 'react-tilt';
import { motion} from 'framer-motion';
import { styles } from '../styles';
import { Link } from '../assets';
import { SectionWrapper } from '../hoc';
import { certificats } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import { desc } from 'framer-motion/client';

const CertificationsCard = ({index, name, description, tags, image, source_code_link}) => {
return (
    <motion.div
      variants={fadeIn("up", "spring", (index % 4) * 0.2, 0.75)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      
      <Tilt 
          options={{
            max:45,
            scale:1,
            speed:450
          }}
          className="bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full"
      >
          <div className='relative w-full h-[230px]'>
              <img 
              src={image}
              alt={name}
              className='w-full h-full object-cover rounded-2xl'

              />

          <div className='absolute inset-0 flex justify-end m-3 card-img_hover'>

            <div 
            onClick={() => window.open(source_code_link, "_blank")}
            className='white-gradient w-10 h-10 
            rounded-full flex justify-center 
            items-center cursor-pointer'>
              <img 
              src={Link} 
              alt="Certificate Link"
              className="w-1/2 h-1/2 object-contain"
              />

             </div>

          </div>
            
          </div>
                <div className='mt-5'>
                  <h3 className='text-white font-bold text-[24px]'>
                    {name}
                  </h3>
                  <p className='mt-2 text-secondary text-[14px]'>
                    {description}
                  </p>
                  </div>
                  <div className='mt-4 flex flex-wrap gap-2'>
                        {tags.map((tag) => (
                          <p key={tag.name} className={`text-[14px] ${tag.color}`}>
                            #{tag.name}

                          </p>
                        ))}
                  </div>

      </Tilt>

    </motion.div>
  )



}

const Certifications = () => {
  return (
          <>
             <motion.div variants={textVariant()}>
                <p className={styles.sectionSubText}>
                 My Certifications
                </p>
                <h2 className={styles.sectionHeadText}>
                 Certifications & Specializations.
                  </h2>
        </motion.div>
          <div className='w-full flex'>
            <motion.p
             variants={fadeIn("","",0.1,1)}
              className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
            >
            </motion.p>
    
          </div>
          <div className='mt-20 flex flex-wrap gap-7'>
          {certificats.map((project, index) => (
              <CertificationsCard  key={`project-${index}`}
              index={index}
              {...project}
              
              />
    
          ))}
          </div>
          </>
  )
}

export default SectionWrapper(Certifications, "about")