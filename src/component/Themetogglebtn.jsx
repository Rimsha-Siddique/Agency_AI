import React, { useEffect } from 'react'
import assets from '../assets/assets'

const Themetogglebtn = ({ theme, setTheme }) => {
    useEffect(() => {
        const prefersDarkMode = window.matchMedia('(prefer-color-scheme :dark)').matches;
        setTheme(theme || (prefersDarkMode ? 'dark' : 'light'))
    }, [])
    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark')
        }
        else {
            document.documentElement.classList.remove('dark')
        }
        localStorage.setItem('theme', theme)
    }, [theme])
    return (
        <>
            <button>
                {theme === 'dark' ? (
                    <img onClick={() => setTheme('light')} src={assets.sun_icon} alt="" className='size-8.5 border p-1.5 border-gray-500 rounded-full' />
                ) :
                    (
                        <img onClick={() => setTheme('dark')} src={assets.moon_icon} className='size-8.5 border p-1.5 border-gray-500 rounded-full' />
                    )}
            </button>
        </>
    )
}

export default Themetogglebtn