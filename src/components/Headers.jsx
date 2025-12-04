import React from 'react';
import { FaAngleDown } from "react-icons/fa6";
const Headers = () => {
    return (
        <div className='bg-white'>
            <div className='flex justify-around items-center '>
                <p>Phone</p>
                <p>Outfit</p>
                <p>Laptop</p>
                <p>Furniture</p>
                <p>Smart Gadgets</p>
                <p>DIY</p>
                <p>Kitchen</p>
                <p>Smart Tv</p>
                <p>Medicine</p>
                <p>Baby Product</p>
                <p className='flex items-center'>More+<FaAngleDown /></p>
            
            </div>
        </div>
    );
};

export default Headers;