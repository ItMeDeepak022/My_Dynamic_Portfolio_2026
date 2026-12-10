import apiClient from '../services/apiClient'
import React, { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import useScrollDirection from '../hooks/useScrollDirection'
import { fadeVariants, staggerContainer, popVariants, scrollViewport } from '../hooks/scrollVariants'
import toast from 'react-hot-toast'

export default function About() {
    let [data, setdata] = useState([])
    const direction = useScrollDirection()
    let profileData = useCallback(() => {
        apiClient.get('/profile-data')
            .then((res) => res.data)
            .then((finalRes) => {
                return setdata(finalRes.data)
            }).catch((err) => {
                toast.error(err.message)
            })
    }, [])

    useEffect(() => {
        profileData()
    }, [profileData])
    return (

        <>
            <section id='About' className="w-full py-9 sm:py-12  text-black overflow-hidden" style={{ background: "linear-gradient(160deg, #fff1e8, #f7f9ff 50%, #dfe9fb)" }}>
                <motion.h2
                    variants={fadeVariants(direction, 40)}
                    initial="hidden"
                    whileInView="show"
                    viewport={scrollViewport(0.6)}
                    className="text-center text-4xl sm:m-10 mt-9 mb-9 text-[#F36541]"
                >
                    About Me
                </motion.h2>
                <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center gap-8 md:gap-12">

                    {/* Left Side - Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={scrollViewport(0.3)}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="w-full md:w-auto flex justify-center shrink-0"
                    >
                        {
                            (data.length > 0) ?


                                data.map((obj, index) => {
                                    let { profileImg } = obj
                                    return (
                                        <motion.div
                                            key={index}
                                            className="relative w-57 h-57 sm:w-68 sm:h-68 md:w-72 md:h-72 lg:w-75 lg:h-75 rounded-full border-2 border-[#3D63A4]  hover:border-[#F36541] transition-colors duration-300 overflow-hidden bg-gray-100 flex items-start justify-center"
                                        >
                                            <img
                                                src={profileImg}
                                                alt="Profile"
                                                 className="md:w-full md:h-full w-[237px] h-[237px] object-cover md:object-cover  absolute md:top-[0px] top-[-12px] "
                                            />
                                        </motion.div>
                                    )
                                })


                                :

                                <motion.div
                                    className="relative w-60 h-60 sm:w-68 sm:h-68 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full border-2 border-[#3D63A4]  hover:border-[#F36541] transition-colors duration-300 overflow-hidden bg-gray-100 flex items-start justify-center"
                                >
                                    <img
                                        src={'/fallbackImg.webp'}
                                        alt="Profile"
                                        className="w-full object-contain object-top absolute top-[0px]]"
                                    />
                                </motion.div>
                        }

                    </motion.div>

                    {/* Right Side - About Content */}
                    <motion.div
                        variants={fadeVariants(direction, 60, 0.7)}
                        initial="hidden"
                        whileInView="show"
                        viewport={scrollViewport(0.3)}
                        className="w-full md:flex-1 p-2 text-base md:text-lg text-justify"
                    >

                        <p className="text-[#3D63A4] sm:leading-relaxed mb-3 ">
                            Hi, I'm <span className="text-[#F36541] font-semibold">Deepak Kushwaha</span>,
                            a passionate <span className="text-[#F36541]">Frontend Developer</span>,
                            <span className="text-[#F36541]"> MERN Stack Developer</span>, and
                            <span className="text-[#F36541]"> Web Developer</span>.
                            I specialize in building responsive, modern, and user-friendly web applications
                            using technologies like React.js, JavaScript, Tailwind CSS, Node.js, Express, and MongoDB.
                        </p>

                        <p className="text-[#3D63A4] mb-4">
                            I have strong experience in <span className="text-[#F36541] font-medium">API Integration </span>
                            and working with <span className="text-[#F36541] font-medium">REST APIs</span>, connecting frontend
                            with backend to create dynamic and real-time applications. I focus on clean UI,
                            smooth user experience, and performance optimization.
                        </p>

                        <p className="text-[#3D63A4] mb-6">
                            I am continuously improving my skills in full-stack development, problem-solving,
                            and modern web technologies. I enjoy building real-world projects and turning ideas
                            into scalable applications.
                        </p>

                        {/* Skills / Keywords */}
                        <motion.div
                            variants={staggerContainer(0.06)}
                            initial="hidden"
                            whileInView="show"
                            viewport={scrollViewport(0.5)}
                            className="flex flex-wrap justify-center md:justify-start gap-3"
                        >
                            {[
                                ["Frontend Developer", "bg-blue-600 text-white"],
                                ["MERN Stack", "bg-purple-600 text-white"],
                                ["React.js", "bg-green-600 text-white"],
                                ["Next.js", "bg-orange-600 text-white"],
                                ["React Native", "bg-sky-600 text-white"],
                                ["API Integration", "bg-pink-600 text-white"],
                                ["JavaScript", "bg-yellow-400 text-black"],
                                ["Tailwind CSS", "bg-indigo-600 text-white"],
                                ["Node.js", "bg-red-500 text-white"],
                                ["MongoDB", "bg-gray-500 text-white"],
                                ["SEO", "bg-green-500 text-white"],

                            ].map(([label, cls]) => (
                                <motion.span
                                    key={label}
                                    variants={popVariants(direction, 16)}
                                    whileHover={{ scale: 1.12, y: -3 }}
                                    className={`px-3 py-1 ${cls} rounded-full text-sm`}
                                >
                                    {label}
                                </motion.span>
                            ))}
                        </motion.div>

                    </motion.div>

                </div>

            </section>
        </>



    )
}
