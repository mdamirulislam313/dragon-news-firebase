import React from 'react';
import { FaFacebookF } from 'react-icons/fa';
import { FaInstagram, FaTwitter } from 'react-icons/fa6';

const FindUs = () => {
    return (
        <div>
            fin us
            <div className="">
                <div className="join join-vertical w-full">
  <button className="btn bg-base-100 justify-start join-item"><FaFacebookF/> Facebook</button>
  <button className="btn bg-base-100 justify-start join-item"> <FaTwitter/> Twitter</button>
  <button className="btn bg-base-100 justify-start join-item"><FaInstagram/> Instagram</button>
</div>
            </div>
        </div>
    );
};

export default FindUs;