// import React, { useRef } from 'react';

// const products = [
//   { 
//     id: 1, 
//     name: 'Rose Gold Earrings with alloy', 
//     price: 1999, 
//     originalPrice: 2999,
//     rating: 4
//   },
//   { 
//     id: 2, 
//     name: 'Rose Gold Earrings with alloy', 
//     price: 1999, 
//     originalPrice: 2999,
//     rating: 4
//   },
//   { 
//     id: 3, 
//     name: 'Rose Gold Earrings with alloy', 
//     price: 1999, 
//     originalPrice: 2999,
//     rating: 4
//   },
//   { 
//     id: 4, 
//     name: 'Rose Gold Earrings with alloy', 
//     price: 1999, 
//     originalPrice: 2999,
//     rating: 4
//   },
//   { 
//     id: 5, 
//     name: 'Rose Gold Earrings with alloy', 
//     price: 1999, 
//     originalPrice: 2999,
//     rating: 4
//   },
//   { 
//     id: 6, 
//     name: 'Rose Gold Earrings with alloy', 
//     price: 1999, 
//     originalPrice: 2999,
//     rating: 4
//   },
// ];

// const Carousel = ({ title }) => {
//   const scrollRef = useRef(null);

//   const scroll = (direction) => {
//     const container = scrollRef.current;
//     if (container) {
//       const scrollAmount = 320; // Width of one card + gap
//       container.scrollBy({ 
//         left: direction === 'left' ? -scrollAmount : scrollAmount, 
//         behavior: 'smooth' 
//       });
//     }
//   };

//   return (
//     <div style={{ 
//       width: '100%', 
//       backgroundColor: 'white', 
//       padding: '32px 0',
//       borderRadius: '8px'
//     }}>
//       {/* Title */}
//       <h2 style={{ 
//         fontSize: '24px', 
//         fontWeight: '600', 
//         color: '#374151', 
//         textAlign: 'center', 
//         marginBottom: '32px',
//         fontFamily: 'inherit'
//       }}>
//         {title}
//       </h2>

//       {/* Carousel Container */}
//       <div style={{ position: 'relative', maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
        
//         {/* Left Navigation Button */}
//         <button
//           onClick={() => scroll('left')}
//           style={{
//             position: 'absolute',
//             left: '0',
//             top: '50%',
//             transform: 'translateY(-50%)',
//             width: '40px',
//             height: '40px',
//             backgroundColor: 'white',
//             border: '1px solid #d1d5db',
//             borderRadius: '50%',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
//             cursor: 'pointer',
//             zIndex: 10,
//             fontSize: '18px',
//             color: '#4b5563'
//           }}
//           onMouseOver={(e) => {
//             e.target.style.borderColor = '#9ca3af';
//             e.target.style.boxShadow = '0 6px 8px rgba(0, 0, 0, 0.15)';
//           }}
//           onMouseOut={(e) => {
//             e.target.style.borderColor = '#d1d5db';
//             e.target.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
//           }}
//         >
//           &#8249;
//         </button>

//         {/* Products Container */}
//         <div
//           ref={scrollRef}
//           style={{
//             display: 'flex',
//             gap: '20px',
//             overflowX: 'auto',
//             padding: '16px 48px',
//             scrollbarWidth: 'none',
//             msOverflowStyle: 'none'
//           }}
//         >
//           {products.map((product) => (
//             <div 
//               key={product.id} 
//               style={{
//                 minWidth: '280px',
//                 backgroundColor: 'white',
//                 borderRadius: '8px',
//                 boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
//                 border: '1px solid #e5e7eb',
//                 overflow: 'hidden',
//                 flexShrink: 0
//               }}
//             >
//               {/* Image Section */}
//               <div style={{
//                 position: 'relative',
//                 backgroundColor: '#f3f4f6',
//                 height: '200px',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center'
//               }}>
//                 {/* BestSeller Badge */}
//                 <div style={{
//                   position: 'absolute',
//                   top: '12px',
//                   left: '12px',
//                   backgroundColor: '#dc2626',
//                   color: 'white',
//                   fontSize: '12px',
//                   fontWeight: '500',
//                   padding: '4px 12px',
//                   borderRadius: '3px',
//                   zIndex: 10
//                 }}>
//                   BestSeller
//                 </div>
                
//                 {/* Heart Icon */}
//                 <div style={{
//                   position: 'absolute',
//                   top: '12px',
//                   right: '12px',
//                   width: '32px',
//                   height: '32px',
//                   backgroundColor: 'white',
//                   borderRadius: '50%',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
//                   cursor: 'pointer',
//                   zIndex: 10,
//                   fontSize: '16px',
//                   color: '#9ca3af'
//                 }}>
//                   ♡
//                 </div>
                
//                 {/* Placeholder Image */}
//                 <div style={{
//                   width: '80%',
//                   height: '80%',
//                   backgroundColor: '#e5e7eb',
//                   borderRadius: '4px',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   color: '#9ca3af',
//                   fontSize: '14px'
//                 }}>
//                   Image
//                 </div>
//               </div>
              
//               {/* Content Section */}
//               <div style={{ padding: '16px' }}>
//                 <h4 style={{
//                   fontSize: '14px',
//                   fontWeight: 'normal',
//                   color: '#374151',
//                   marginBottom: '8px',
//                   lineHeight: '1.4'
//                 }}>
//                   {product.name}
//                 </h4>
                
//                 {/* Price Section */}
//                 <div style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: '8px',
//                   marginBottom: '12px'
//                 }}>
//                   <span style={{
//                     fontSize: '18px',
//                     fontWeight: '600',
//                     color: '#111827'
//                   }}>
//                     ₹ {product.price}
//                   </span>
//                   <span style={{
//                     fontSize: '14px',
//                     color: '#6b7280',
//                     textDecoration: 'line-through'
//                   }}>
//                     ₹ {product.originalPrice}
//                   </span>
//                 </div>
                
//                 {/* Rating */}
//                 <div style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: '4px',
//                   marginBottom: '16px',
//                   fontSize: '14px',
//                   color: '#6b7280'
//                 }}>
//                   <span>({product.rating})</span>
//                 </div>
                
//                 {/* Add to Cart Button */}
//                 <button 
//                   style={{
//                     width: '100%',
//                     backgroundColor: '#f87171',
//                     color: 'white',
//                     fontSize: '14px',
//                     fontWeight: '500',
//                     padding: '10px 16px',
//                     border: 'none',
//                     borderRadius: '4px',
//                     cursor: 'pointer',
//                     transition: 'background-color 0.2s'
//                   }}
//                   onMouseOver={(e) => e.target.style.backgroundColor = '#ef4444'}
//                   onMouseOut={(e) => e.target.style.backgroundColor = '#f87171'}
//                 >
//                   Add to Cart
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Right Navigation Button */}
//         <button
//           onClick={() => scroll('right')}
//           style={{
//             position: 'absolute',
//             right: '0',
//             top: '50%',
//             transform: 'translateY(-50%)',
//             width: '40px',
//             height: '40px',
//             backgroundColor: 'white',
//             border: '1px solid #d1d5db',
//             borderRadius: '50%',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
//             cursor: 'pointer',
//             zIndex: 10,
//             fontSize: '18px',
//             color: '#4b5563'
//           }}
//           onMouseOver={(e) => {
//             e.target.style.borderColor = '#9ca3af';
//             e.target.style.boxShadow = '0 6px 8px rgba(0, 0, 0, 0.15)';
//           }}
//           onMouseOut={(e) => {
//             e.target.style.borderColor = '#d1d5db';
//             e.target.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
//           }}
//         >
//           &#8250;
//         </button>
//       </div>

//       {/* Dots Indicator */}
//       <div style={{
//         display: 'flex',
//         justifyContent: 'center',
//         alignItems: 'center',
//         gap: '8px',
//         marginTop: '24px'
//       }}>
//         <div style={{
//           width: '8px',
//           height: '8px',
//           borderRadius: '50%',
//           backgroundColor: '#374151'
//         }}></div>
//         <div style={{
//           width: '8px',
//           height: '8px',
//           borderRadius: '50%',
//           backgroundColor: '#d1d5db'
//         }}></div>
//         <div style={{
//           width: '8px',
//           height: '8px',
//           borderRadius: '50%',
//           backgroundColor: '#d1d5db'
//         }}></div>
//       </div>
//     </div>
//   );
// };

// export default Carousel;

import React, { useRef, useState, useEffect } from 'react';

const products = [
  { 
    id: 1, 
    name: 'Rose Gold Earrings with alloy', 
    price: 1999, 
    originalPrice: 2999,
    rating: 4
  },
  { 
    id: 2, 
    name: 'Rose Gold Earrings with alloy', 
    price: 1999, 
    originalPrice: 2999,
    rating: 4
  },
  { 
    id: 3, 
    name: 'Rose Gold Earrings with alloy', 
    price: 1999, 
    originalPrice: 2999,
    rating: 4
  },
  { 
    id: 4, 
    name: 'Rose Gold Earrings with alloy', 
    price: 1999, 
    originalPrice: 2999,
    rating: 4
  },
  { 
    id: 5, 
    name: 'Rose Gold Earrings with alloy', 
    price: 1999, 
    originalPrice: 2999,
    rating: 4
  },
  { 
    id: 6, 
    name: 'Rose Gold Earrings with alloy', 
    price: 1999, 
    originalPrice: 2999,
    rating: 4
  },
];

const Carousel = ({ title }) => {
  const scrollRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (container) {
      const scrollAmount = isMobile ? 260 : 320;
      container.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  return (
    <div style={{
      width: '100%',
      backgroundColor: 'white',
      padding: isMobile ? '24px 0' : '32px 0',
      borderRadius: '8px'
    }}>
      {/* Title */}
      <h2 style={{
        fontSize: isMobile ? '20px' : '24px',
        fontWeight: '600',
        color: '#374151',
        textAlign: 'center',
        marginBottom: isMobile ? '24px' : '32px',
        fontFamily: 'inherit'
      }}>
        {title}
      </h2>

      {/* Carousel Container */}
      <div style={{ position: 'relative', maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
        
        {/* Left Navigation Button (Hidden on Mobile) */}
        {!isMobile && (
          <button
            onClick={() => scroll('left')}
            style={{
              position: 'absolute',
              left: '0',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '40px',
              height: '40px',
              backgroundColor: 'white',
              border: '1px solid #d1d5db',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              cursor: 'pointer',
              zIndex: 10,
              fontSize: '18px',
              color: '#4b5563'
            }}
          >
            &#8249;
          </button>
        )}

        {/* Products Container */}
        <div
          ref={scrollRef}
          style={{
            display: 'flex',
            gap: isMobile ? '12px' : '20px',
            overflowX: 'auto',
            padding: isMobile ? '16px 0' : '16px 48px',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {products.map((product) => (
            <div 
              key={product.id} 
              style={{
                minWidth: isMobile ? '240px' : '280px',
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                border: '1px solid #e5e7eb',
                overflow: 'hidden',
                flexShrink: 0
              }}
            >
              {/* Image Section */}
              <div style={{
                position: 'relative',
                backgroundColor: '#f3f4f6',
                height: isMobile ? '180px' : '200px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {/* BestSeller Badge */}
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  backgroundColor: '#dc2626',
                  color: 'white',
                  fontSize: '12px',
                  fontWeight: '500',
                  padding: '4px 12px',
                  borderRadius: '3px',
                  zIndex: 10
                }}>
                  BestSeller
                </div>
                
                {/* Heart Icon */}
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  width: '32px',
                  height: '32px',
                  backgroundColor: 'white',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
                  cursor: 'pointer',
                  zIndex: 10,
                  fontSize: '16px',
                  color: '#9ca3af'
                }}>
                  ♡
                </div>
                
                {/* Placeholder Image */}
                <div style={{
                  width: '80%',
                  height: '80%',
                  backgroundColor: '#e5e7eb',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#9ca3af',
                  fontSize: '14px'
                }}>
                  Image
                </div>
              </div>
              
              {/* Content Section */}
              <div style={{ padding: isMobile ? '12px' : '16px' }}>
                <h4 style={{
                  fontSize: '14px',
                  fontWeight: 'normal',
                  color: '#374151',
                  marginBottom: '8px',
                  lineHeight: '1.4'
                }}>
                  {product.name}
                </h4>
                
                {/* Price Section */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '12px'
                }}>
                  <span style={{
                    fontSize: isMobile ? '16px' : '18px',
                    fontWeight: '600',
                    color: '#111827'
                  }}>
                    ₹ {product.price}
                  </span>
                  <span style={{
                    fontSize: '14px',
                    color: '#6b7280',
                    textDecoration: 'line-through'
                  }}>
                    ₹ {product.originalPrice}
                  </span>
                </div>
                
                {/* Rating */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  marginBottom: '16px',
                  fontSize: '14px',
                  color: '#6b7280'
                }}>
                  <span>({product.rating})</span>
                </div>
                
                {/* Add to Cart Button */}
                <button 
                  style={{
                    width: '100%',
                    backgroundColor: '#f87171',
                    color: 'white',
                    fontSize: '14px',
                    fontWeight: '500',
                    padding: isMobile ? '8px 16px' : '10px 16px',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right Navigation Button (Hidden on Mobile) */}
        {!isMobile && (
          <button
            onClick={() => scroll('right')}
            style={{
              position: 'absolute',
              right: '0',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '40px',
              height: '40px',
              backgroundColor: 'white',
              border: '1px solid #d1d5db',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              cursor: 'pointer',
              zIndex: 10,
              fontSize: '18px',
              color: '#4b5563'
            }}
          >
            &#8250;
          </button>
        )}
      </div>
    </div>
  );
};

export default Carousel;