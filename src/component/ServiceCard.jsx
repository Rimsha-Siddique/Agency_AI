import React, { useRef, useState } from 'react'
import { motion } from "motion/react"
const ServiceCard = ({ service, index }) => {
    const [position, setPosition] = useState({ x: 0, y: 0 })
    const [visble, setVisble] = useState(false)
    const divRef = useRef(null)
    const handleMouse = (e) => {
        const bonuds = divRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - bonuds.left, y: e.clientY - bonuds.top })
    }
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className=' relative overflow-hidden max-w-lg m-2 sm:m-2 border border-gray-200 rounded-xl dark:border-gray-700 shadow-2xl shadow-gray-100 dark:shadow-white/10' onMouseEnter={() => setVisble(true)} onMouseLeave={() => setVisble(false)} ref={divRef} onMouseMove={handleMouse}>

            <div className={`pointer-events-none blur-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 w-[300px] h-[300px] absolute z-0 transition-opacity duration-500 mix-blend-lighten ${visble ? 'opacity - 70' : 'opacity-0'} `} style={{ top: position.y - 150, left: position.x - 150 }} />

            <div className=' flex items-center gap-10 p-8 hover:p-7.5 hover:m-0.5 transition-all rounded-[10px] bg-white dark:bg-gray-900 z-10 relative cursor-pointer'>
                <div className='bg-gray-100 dark:bg-gray-700 rounded-full'>
                    <img src={service.icon} alt="" className='max-w-24 bg-white dark:bg-gray-900 rounded-full m-2' />
                </div>
                <div className='flex-1'>
                    <h3 className='font-bold'>{service.title}</h3>
                    <p className='text-sm mt-2'>{service.discription}</p>
                </div>
            </div>

        </motion.div >
    )
}

export default ServiceCard