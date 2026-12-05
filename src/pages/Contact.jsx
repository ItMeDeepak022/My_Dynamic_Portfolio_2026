import  { useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import { motion } from 'framer-motion'
import useScrollDirection from '../hooks/useScrollDirection'
import { fadeVariants, staggerContainer, scrollViewport } from '../hooks/scrollVariants'
import axios from 'axios'

export default function Contact() {

    let [loader, setloader] = useState(false)
    const direction = useScrollDirection()


   
  
    

    let getTouch = (e) => {

        setloader(true)
        e.preventDefault()

        let obj = {
            "email": e.target.email.value,
            "mobileNo": e.target.mobileNo.value,
            "name": e.target.name.value,
            "message": e.target.message.value
        }

        axios.post(`${import.meta.env.VITE_API_ContactUrl}/Info`, obj)   
            .then((res) => res.data)
            .then((finalRes) => {

                console.log(finalRes)
                if (finalRes.status) {
                    setloader(false)
                    toast.success(finalRes.message)
                    e.target.reset()
                }
 
            })
    }



    return (

        <>
            <Toaster position="top-right" />

            <div id='Contact' className="w-full py-12 md:py-16 bg-white overflow-hidden">
                <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">

                    <motion.div
                        variants={fadeVariants(direction, 60, 0.7)}
                        initial="hidden"
                        whileInView="show"
                        viewport={scrollViewport(0.3)}
                        className='bg-white hidden md:flex items-center justify-center p-4'
                    >
                        <img
                            src="https://media.istockphoto.com/id/1314928089/vector/usability-testing-abstract-concept-vector-illustration.jpg?s=612x612&w=0&k=20&c=r2nllU7Oqcs1jJr6uzWAGW7WhwOjzo_onKXi7P6B9Ks="
                            alt=""
                            className='max-h-[460px] w-full object-contain'
                        />
                    </motion.div>

                    <motion.div
                        variants={fadeVariants(direction, 60, 0.7)}
                        initial="hidden"
                        whileInView="show"
                        viewport={scrollViewport(0.3)}
                        className="bg-white shadow-xl border border-gray-200 rounded-2xl p-6 sm:p-8 w-full max-w-lg mx-auto"
                    >

                        {/* Heading */}
                        <h1 className="sm:text-4xl text-3xl text-[#F36541] mb-5 text-center">
                        Get in Touch
                    </h1>

                    {/* Form */}
                    <motion.form
                        variants={staggerContainer(0.1, 0.1)}
                        initial="hidden"
                        whileInView="show"
                        viewport={scrollViewport(0.3)}
                        className="space-y-5"
                        onSubmit={getTouch}
                    >

                        {/* Name */}
                        <motion.div variants={fadeVariants(direction, 25, 0.5)}>
                            <label className="block text-sm font-semibold text-[#3D63A4] mb-1">
                                Name
                            </label>
                            <input
                                type="text"
                                name='name'
                                placeholder="Your Name"
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg 
                     focus:ring-2 focus:ring-cyan-500 focus:border-transparent 
                     outline-none bg-white text-[#3D63A4] transition-shadow duration-300"
                                required
                            />
                        </motion.div>

                        {/* Email */}
                        <motion.div variants={fadeVariants(direction, 25, 0.5)}>
                            <label className="block text-sm font-semibold text-[#3D63A4] mb-1">
                                Email
                            </label>
                            <input
                                type="email"
                                name='email'
                                placeholder="your@email.com"
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg 
                     focus:ring-2 focus:ring-cyan-500 focus:border-transparent 
                     outline-none bg-white text-[#3D63A4] transition-shadow duration-300"
                                required
                            />
                        </motion.div>

                        {/* Mobile */}
                        <motion.div variants={fadeVariants(direction, 25, 0.5)}>
                            <label className="block text-sm font-semibold text-[#3D63A4] mb-1">
                                Mobile No
                            </label>
                            <input
                                type="tel"
                                name='mobileNo'
                                placeholder="+91 9876543210"
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg 
                     focus:ring-2 focus:ring-cyan-500 focus:border-transparent 
                     outline-none bg-white text-[#3D63A4] transition-shadow duration-300"
                                required
                            />
                        </motion.div>

                        {/* Message */}
                        <motion.div variants={fadeVariants(direction, 25, 0.5)}>
                            <label className="block text-sm font-semibold text-[#3D63A4] mb-1">
                                Message
                            </label>
                            <textarea
                                placeholder="Your message..."
                                rows="5"
                                name='message'
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg 
                     focus:ring-2 focus:ring-cyan-500 focus:border-transparent 
                     outline-none resize-none bg-white text-[#3D63A4] transition-shadow duration-300"
                                required
                            />
                        </motion.div>

                        {/* Button */}
                        <motion.button
                            variants={fadeVariants(direction, 25, 0.5)}
                            whileHover={{ scale: 1.02, boxShadow: "0 8px 20px rgba(243,101,65,0.4)" }}
                            whileTap={{ scale: 0.97 }}
                            type="submit"
                            className="w-full flex justify-center items-center gap-5 cursor-pointer bg-[#F36541] md:bg-[#3D63A4] hover:bg-[#3D63A4] md:hover:bg-[#F36541] text-white 
                   py-3 px-4 rounded-lg 
                   transition-colors duration-300 shadow-md "
                        >
                            Send Message
                            {
                                loader && (
                                    <div className="w-8 h-8 rounded-full animate-spin
                    border-5 border-dotted  border-white border-t-transparent"></div>
                                )
                            }

                        </motion.button>

                    </motion.form>
                </motion.div>

                </div>
            </div>

        </>
    )
}
