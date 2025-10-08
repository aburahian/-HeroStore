import React from 'react';
import downloadIcon from '../../src/assets/icon-downloads.png'
import ratingIcon from '../../src/assets/icon-ratings.png' 
import { Link } from 'react-router';

const AppCards = ({app}) => {
    const {image,title,downloads,ratingAvg}=app
    return (
        <div>
            <Link to={`/app/${app.id}`}>
                 <div className='bg-white rounded-xl p-3 hover:scale-105 transition ease-in-out'>
                <div >
                    <img className='w-[20rem] h-[18rem]' src={image}/>
                </div>
                <h1 className='text-xl font-medium mt-4 mb-4'>{title}</h1>
                <div className='flex justify-between items-center'>
                    <p className='btn flex gap-4  text-[#00D390] bg-[#F1F5E8]'><img className='w-4 h-4' src={downloadIcon}/>{downloads}</p>  
                    <p className='btn flex gap-4 text-[#FF8811] bg-[#FFF0E1]'><img className='w-4 h-4' src={ratingIcon}/>{ratingAvg}</p>  
                    
                </div>
                
            </div>
            </Link>
        </div>
    );
};

export default AppCards;