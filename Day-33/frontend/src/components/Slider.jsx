import React, { useEffect, useState } from 'react'
import images from '../constants/Images'

function Slider() {
    const [index, setIndex] = useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);
    return (

        <div className='relative right-1 h-90 w-full md:top-25 '>
            <img src={images[index].src} alt={images[index].alt} className='w-full h-full rounded-2xl' />
        </div>
    )
}

export default Slider

