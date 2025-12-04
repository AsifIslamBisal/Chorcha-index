import React from 'react';
import { FaStar } from 'react-icons/fa6';
import image1 from '../assets/image1.png'
const Banner = () => {
    return (
        <div className='bg-[#F1F1F1] w-[1100px] h-[2795px]'>
            <div className='flex justify-between items-center bg-[#FFFFFF] ml-25 mr-24'>
            <div className='border border-gray-300'>
                <img className='w-3xs' src= {image1} alt="" />
            </div>
            <div className='w-72'>
                <p className='text-gray-400'>Outfit  Shoe & Sliooers</p>
                <h1 className='text-xl font-bold'>Adidas Samba</h1>
                <span className='flex items-center'><FaStar className='text-yellow-300'/><p>4.5/5 (459 Reviews)</p></span>
                <p>Originally a soccer trainer, the Adidas Samba has evolved into a streetwear icon known for its classic low-profile silhouette and distinctive T-toe design...<span className='text-green-600'>See more</span></p>
            </div>
            <div>
                <p>Delivery information</p>
            </div>
        </div>
        </div>
    );
};

export default Banner;