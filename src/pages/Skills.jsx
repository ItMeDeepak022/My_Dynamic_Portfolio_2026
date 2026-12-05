import apiClient from '../services/apiClient';
import React, { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import useScrollDirection from '../hooks/useScrollDirection'
import { fadeVariants, staggerContainer, popVariants, scrollViewport } from '../hooks/scrollVariants'

export default function Skills() {
  let [Skills, setSkills] = useState([])
  const direction = useScrollDirection()

  let getmySKills = () => {

    apiClient.get('/skill-data')
      .then((res) => res.data)
      .then((finalRes) => {
        // console.log(finalRes);
        setSkills(finalRes.data)
      })
  }

  useEffect(() => {
    getmySKills()
  }, [])



  const randomColors = useMemo(() => {
    return Skills.map(() => {
      const r = Math.floor(Math.random() * 210);
      const g = Math.floor(Math.random() * 190);
      const b = Math.floor(Math.random() * 220);

      return `rgba(${r}, ${g}, ${b},1)`;
    });
  }, [Skills]);

  return (
    <section id="Skills" className="w-full sm:py-8 py-9 bg-gray-100 text-black overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 py-5 text-center">

        {/* Heading */}
        <motion.h2
          variants={fadeVariants(direction, 40)}
          initial="hidden"
          whileInView="show"
          viewport={scrollViewport(0.6)}
          className="text-3xl sm:text-4xl text-[#F36541] mb-12"
        >
          My Skills
        </motion.h2>

        {/* Skills / Keywords */}
        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={scrollViewport(0.5)}
          className="flex flex-wrap justify-center md:justify-start md:gap-7 gap-5"
        >
          {Skills.map((obj, index) => {
            return (
              <motion.span
                key={index}
                variants={popVariants(direction, 16)}
                whileHover={{ scale: 1.12, y: -3 }}
                style={{
                  backgroundColor: randomColors[index],
                }}
                className={`px-3 py-1 rounded-full text-sm text-white`}
              >
                {obj.skill}
              </motion.span>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}
