import React, { useState, useEffect } from 'react';

import carousel1 from '../../assets/carousel1.png';
import carousel2 from '../../assets/carousel2.png';
import carousel3 from '../../assets/carousel3.png';

import logo1 from '../../assets/logo1.png';
import logo2 from '../../assets/logo2.png';
import logo3 from '../../assets/logo3.png';
import logo4 from '../../assets/logo4.png';
import logo5 from '../../assets/logo5.png';

const Carousel = () => {
  const carouselItems = [
    {
      id: 1,
      image: carousel1,
      quote: "The volunteer walking app revolutionized our ground game. We knocked 40% more doors with the same number of volunteers.",
      author: "Michael Thompson",
      role: "County Commissioner",
    },
    {
      id: 2,
      image: carousel2,
      quote: "Campaign Butler's digital strategy helped us reach 3x more voters online than our previous campaign.",
      author: "Sarah Johnson",
      role: "State Senator",
    },
    {
      id: 3,
      image: carousel3,
      quote: "Their analytics dashboard gave us real-time insights that helped us allocate resources more effectively.",
      author: "Robert Chen",
      role: "Mayoral Campaign Manager",
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % carouselItems.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [carouselItems.length]);

  const getVisibleItems = () => {
    const result = [];
    const totalItems = carouselItems.length;
    
    for (let i = -1; i <= 1; i++) {
      let index = activeIndex + i;
      
      if (index < 0) {
        index = totalItems + index;
      } else if (index >= totalItems) {
        index = index - totalItems;
      }
      
      result.push({
        ...carouselItems[index],
        index: index,
        isActive: i === 0,
        position: i
      });
    }
    
    return result;
  };

  const visibleItems = getVisibleItems();

  return (
    <div className="w-full">
      <div className="h-[33vh] bg-gradient-to-b from-pink-50 to-white flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900">
              Trusted by Winning Candidates
            </h2>
          </div>
        </div>
      </div>
      
      <div className="h-[40vh] relative overflow-visible">
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-white"></div>
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#1a1f2e]"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 relative">
            <div className="flex justify-center items-center relative" style={{ height: '450px' }}>
              {visibleItems.map((item) => {
                const isActive = item.isActive;
                const position = item.position;
                
                return (
                  <div
                    key={item.id}
                    className={`
                      absolute rounded-2xl overflow-hidden shadow-2xl transition-all duration-500
                      ${isActive ? 'z-30' : 'z-10'}
                    `}
                    style={{
                      width: isActive ? '700px' : '550px',
                      height: isActive ? '450px' : '350px',
                      left: position === 0 ? '50%' : 
                            position === -1 ? '20%' : 
                            '80%',
                      transform: `translateX(-50%) ${isActive ? 'scale(1)' : 'scale(0.85)'}`,
                      opacity: isActive ? 1 : 0.8,
                    }}
                  >
                    <div className={`relative w-full h-full ${!isActive ? 'grayscale' : ''}`}>
                      <img 
                        src={item.image} 
                        alt={`Testimonial ${item.id}`}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                  
                      {isActive ? (
                        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
                      ) : (
                        <div className="absolute inset-0 bg-black/40"></div>
                      )}
                    </div>
                    
                    {isActive && (
                      <>
                        <div className="absolute inset-0 flex items-center justify-center z-20">
                          <button 
                            className="group w-16 h-16 bg-gray-800/70 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110"
                            aria-label="Play video"
                          >
                            <svg 
                              className="w-8 h-8 text-red-500 ml-1 group-hover:scale-110 transition-transform" 
                              viewBox="0 0 24 24" 
                              fill="currentColor"
                            >
                              <path d="M8 5v14l11-7z"/>
                            </svg>
                          </button>
                        </div>
                        
                        <div className="absolute top-8 right-28 z-20 flex flex-col items-center">
                          <svg 
                            className="w-10 h-10 text-red-500 mb-2" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="1.5"
                          >
                            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                            <polyline points="17 6 23 6 23 12"></polyline>
                          </svg>
                          <div className="text-4xl font-bold text-gray-300">40%</div>
                        </div>
                        
                        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                          <p className="text-xl mb-6 leading-relaxed">
                            "{item.quote}"
                          </p>
                          <div className="border-t border-white/30 pt-4">
                            <p className="text-lg">
                              <span className="font-semibold">{item.author}</span>
                              <span className="mx-2">|</span>
                              <span className="text-gray-300">{item.role}</span>
                            </p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
              
              <button 
                onClick={() => setActiveIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length)}
                className="absolute left-1/2 -translate-x-[380px] top-1/2 -translate-y-1/2 z-50 text-white text-4xl bg-red-600 hover:bg-red-500 rounded-md w-10 h-14 flex items-center justify-center shadow-lg transition-colors"
                aria-label="Previous"
              >
                ‹
              </button>
              
              <button 
                onClick={() => setActiveIndex((prev) => (prev + 1) % carouselItems.length)}
                className="absolute left-1/2 translate-x-[380px] top-1/2 -translate-y-1/2 z-50 text-white text-4xl bg-red-600 hover:bg-red-500 rounded-md w-10 h-14 flex items-center justify-center shadow-lg transition-colors"
                aria-label="Next"
              >
                ›
              </button>
            </div>
            
            <div className="flex justify-center mt-8 gap-2 relative z-20">
              {carouselItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`
                    h-3 rounded-full transition-all duration-300
                    ${idx === activeIndex 
                      ? 'bg-red-500 w-8' 
                      : 'bg-gray-400 w-3 hover:bg-gray-300'
                    }
                  `}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="h-[27vh] bg-[#1a1f2e] flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-16">
            <div className="opacity-60 hover:opacity-100 transition-opacity">
              <img 
                src={logo1} 
                alt="Logo 1" 
                className="h-16 w-auto object-contain"
              />
            </div>
            
            <div className="opacity-60 hover:opacity-100 transition-opacity">
              <img 
                src={logo2} 
                alt="Logo 2" 
                className="h-16 w-auto object-contain"
              />
            </div>
            
            <div className="opacity-60 hover:opacity-100 transition-opacity">
              <img 
                src={logo3} 
                alt="Logo 3" 
                className="h-16 w-auto object-contain"
              />
            </div>
            
            <div className="opacity-60 hover:opacity-100 transition-opacity">
              <img 
                src={logo4} 
                alt="Logo 4" 
                className="h-16 w-auto object-contain"
              />
            </div>
            
            <div className="opacity-60 hover:opacity-100 transition-opacity">
              <img 
                src={logo5} 
                alt="Logo 5" 
                className="h-16 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carousel;