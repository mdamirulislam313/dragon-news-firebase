import React from 'react';
import swimming from './../../../assets/swimming.png';
import classImage from './../../../assets/class.png';
import playImage from './../../../assets/playground.png';
 
const QZone = () => {
    return (
        <div className='bg-base-200 p-3'>
            <h1 className='font-bold mb-5'>Q-Zone</h1>
            <div className='space-y-5'>
                <img className='w-full' src={swimming} alt="" />
                <img className='w-full' src={classImage} alt="" />
                <img className='w-full' src={playImage} alt="" />
            </div>
        </div>
    );
};

export default QZone;