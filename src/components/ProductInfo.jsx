// import React, { useState } from 'react';

// const ProductInfo = () => {
//   const [pincode, setPincode] = useState('');

//   return (
//     <div style={{ 
//       display: 'flex', 
//       maxWidth: '1280px', 
//       margin: '0 auto', 
//       padding: '40px 24px 40px 24px',
//       gap: '40px',
//       alignItems: 'flex-start'
//     }}>
//       {/* Product Image Section */}
//       <div style={{ flex: '1', maxWidth: '500px' }}>
//         <div style={{ position: 'relative' }}>
//           {/* Main Image */}
//           <div style={{
//             width: '100%',
//             height: '400px',
//             backgroundColor: '#f3f4f6',
//             borderRadius: '8px',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             marginBottom: '20px'
//           }}>
//             <div style={{
//               width: '60px',
//               height: '60px',
//               backgroundColor: '#9ca3af',
//               borderRadius: '8px',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               color: 'white',
//               fontSize: '24px'
//             }}>
//               ▶
//             </div>
//           </div>

//           {/* Navigation Arrows */}
//           <button style={{
//             position: 'absolute',
//             left: '16px',
//             top: '50%',
//             transform: 'translateY(-50%)',
//             backgroundColor: 'white',
//             border: '1px solid #e5e7eb',
//             borderRadius: '50%',
//             width: '40px',
//             height: '40px',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             cursor: 'pointer',
//             boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
//           }}>
//             ‹
//           </button>
//           <button style={{
//             position: 'absolute',
//             right: '16px',
//             top: '50%',
//             transform: 'translateY(-50%)',
//             backgroundColor: 'white',
//             border: '1px solid #e5e7eb',
//             borderRadius: '50%',
//             width: '40px',
//             height: '40px',
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             cursor: 'pointer',
//             boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
//           }}>
//             ›
//           </button>
//         </div>
//       </div>

//       {/* Product Details Section */}
//       <div style={{ flex: '1', maxWidth: '500px', marginLeft: 'auto' }}>
//         {/* Product Title */}
//         <h1 style={{
//           fontSize: '28px',
//           fontWeight: 'bold',
//           color: '#111827',
//           marginBottom: '8px',
//           lineHeight: '1.3'
//         }}>
//           Gold-Plated Pearls Necklace
//         </h1>
//         <h2 style={{
//           fontSize: '18px',
//           color: '#9ca3af',
//           marginBottom: '16px'
//         }}>
//           Made with 925 Silver
//         </h2>

//         {/* Rating */}
//         <div style={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: '8px',
//           marginBottom: '16px'
//         }}>
//           <div style={{
//             backgroundColor: '#22c55e',
//             color: 'white',
//             padding: '4px 8px',
//             borderRadius: '4px',
//             fontSize: '14px',
//             fontWeight: '600',
//             display: 'flex',
//             alignItems: 'center',
//             gap: '4px'
//           }}>
//             4.1 ★
//           </div>
//           <span style={{ color: '#6b7280', fontSize: '14px' }}>(23)</span>
//         </div>

//         {/* Price */}
//         <div style={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: '12px',
//           marginBottom: '24px'
//         }}>
//           <span style={{
//             fontSize: '32px',
//             fontWeight: 'bold',
//             color: '#111827'
//           }}>
//             ₹ 1,600
//           </span>
//           <span style={{
//             fontSize: '18px',
//             color: '#9ca3af',
//             textDecoration: 'line-through'
//           }}>
//             ₹2,000
//           </span>
//           <span style={{
//             color: '#22c55e',
//             fontSize: '16px',
//             fontWeight: '600'
//           }}>
//             (20% off)
//           </span>
//         </div>

//         {/* Features */}
//         <div style={{
//           display: 'grid',
//           gridTemplateColumns: '1fr 1fr',
//           gap: '16px',
//           marginBottom: '24px'
//         }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//             <div style={{ width: '20px', height: '20px', backgroundColor: '#e5e7eb', borderRadius: '4px' }}></div>
//             <span style={{ fontSize: '14px', color: '#374151' }}>Easy 30 Day Return</span>
//           </div>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//             <div style={{ width: '20px', height: '20px', backgroundColor: '#e5e7eb', borderRadius: '4px' }}></div>
//             <span style={{ fontSize: '14px', color: '#374151' }}>925 Silver Plating</span>
//           </div>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//             <div style={{ width: '20px', height: '20px', backgroundColor: '#e5e7eb', borderRadius: '4px' }}></div>
//             <span style={{ fontSize: '14px', color: '#374151' }}>6- Month Warranty</span>
//           </div>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
//             <div style={{ width: '20px', height: '20px', backgroundColor: '#e5e7eb', borderRadius: '4px' }}></div>
//             <span style={{ fontSize: '14px', color: '#374151' }}>Premium Gold</span>
//           </div>
//         </div>

//         {/* Buttons */}
//         <div style={{
//           display: 'flex',
//           gap: '12px',
//           marginBottom: '24px'
//         }}>
//           <button style={{
//             flex: '1',
//             backgroundColor: 'white',
//             border: '2px solid #fb7185',
//             color: '#fb7185',
//             padding: '12px 24px',
//             borderRadius: '6px',
//             fontSize: '16px',
//             fontWeight: '600',
//             cursor: 'pointer'
//           }}>
//             ADD TO CART
//           </button>
//           <button style={{
//             flex: '1',
//             backgroundColor: '#fb7185',
//             border: 'none',
//             color: 'white',
//             padding: '12px 24px',
//             borderRadius: '6px',
//             fontSize: '16px',
//             fontWeight: '600',
//             cursor: 'pointer'
//           }}>
//             BUY NOW
//           </button>
//         </div>

//         {/* Estimated Delivery Time */}
//         <div style={{ marginBottom: '24px' }}>
//           <h3 style={{
//             fontSize: '16px',
//             fontWeight: '600',
//             color: '#111827',
//             marginBottom: '12px'
//           }}>
//             Estimated Delivery Time
//           </h3>
//           <div style={{
//             display: 'flex',
//             gap: '8px'
//           }}>
//             <input
//               type="text"
//               placeholder="Enter Pincode"
//               value={pincode}
//               onChange={(e) => setPincode(e.target.value)}
//               style={{
//                 flex: '1',
//                 padding: '10px 12px',
//                 border: '1px solid #d1d5db',
//                 borderRadius: '4px',
//                 fontSize: '14px'
//               }}
//             />
//             <button style={{
//               backgroundColor: 'white',
//               border: '1px solid #fb7185',
//               color: '#fb7185',
//               padding: '10px 16px',
//               borderRadius: '4px',
//               fontSize: '14px',
//               fontWeight: '500',
//               cursor: 'pointer'
//             }}>
//               Check
//             </button>
//           </div>
//         </div>

//         {/* Offers */}
//         <div style={{ marginBottom: '32px' }}>
//           <div style={{
//             display: 'flex',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//             marginBottom: '8px'
//           }}>
//             <h3 style={{
//               fontSize: '16px',
//               fontWeight: '600',
//               color: '#111827'
//             }}>
//               Offers
//             </h3>
//             <div style={{
//               display: 'flex',
//               alignItems: 'center',
//               gap: '4px'
//             }}>
//               <span style={{ fontSize: '14px', color: '#9ca3af' }}>2 available</span>
//               <button style={{
//                 backgroundColor: 'white',
//                 border: '1px solid #fb7185',
//                 color: '#fb7185',
//                 padding: '4px 12px',
//                 borderRadius: '4px',
//                 fontSize: '12px',
//                 fontWeight: '500',
//                 cursor: 'pointer'
//               }}>
//                 Check
//               </button>
//             </div>
//           </div>
//           <p style={{
//             fontSize: '14px',
//             color: '#6b7280',
//             fontStyle: 'italic'
//           }}>
//             Coupon can be applied at checkout
//           </p>
//         </div>

//         {/* Product Description */}
//         <div>
//           <h3 style={{
//             fontSize: '16px',
//             fontWeight: '600',
//             color: '#111827',
//             marginBottom: '12px'
//           }}>
//             Product Description
//           </h3>
//           <div style={{ fontSize: '14px', color: '#374151', lineHeight: '1.6' }}>
//             <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '6px' }}>
//               <span style={{ color: '#22c55e', fontSize: '16px' }}>✓</span>
//               <span><strong>Material:</strong> 925 Sterling Silver</span>
//             </div>
//             <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '6px' }}>
//               <span style={{ color: '#22c55e', fontSize: '16px' }}>✓</span>
//               <span><strong>Plating:</strong> 18K Gold</span>
//             </div>
//             <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '6px' }}>
//               <span style={{ color: '#22c55e', fontSize: '16px' }}>✓</span>
//               <span><strong>Weight:</strong> 10grams</span>
//             </div>
//             <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '16px' }}>
//               <span style={{ color: '#22c55e', fontSize: '16px' }}>✓</span>
//               <span><strong>Stone Type:</strong> Premium Jerkin</span>
//             </div>
//           </div>

//           {/* Shipping */}
//           <div style={{ marginTop: '20px', marginBottom: '32px' }}>
//             <h4 style={{
//               fontSize: '16px',
//               fontWeight: '600',
//               color: '#111827',
//               marginBottom: '8px'
//             }}>
//               Shipping
//             </h4>
//             <p style={{ fontSize: '14px', color: '#374151' }}>
//               Get it by <span style={{ color: '#fb7185', fontWeight: '500' }}>25 Sept</span>
//             </p>
//           </div>

//           {/* Customer Ratings */}
//           <div>
//             <h3 style={{
//               fontSize: '16px',
//               fontWeight: '600',
//               color: '#111827',
//               marginBottom: '20px'
//             }}>
//               Customer Ratings
//             </h3>

//             {/* Review 1 */}
//             <div style={{
//               borderBottom: '1px solid #e5e7eb',
//               paddingBottom: '20px',
//               marginBottom: '20px'
//             }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 marginBottom: '12px'
//               }}>
//                 <div style={{
//                   width: '24px',
//                   height: '24px',
//                   borderRadius: '50%',
//                   backgroundColor: '#8b5cf6',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   fontSize: '12px',
//                   color: 'white',
//                   fontWeight: '600'
//                 }}>
//                   👤
//                 </div>
//                 <div>
//                   <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>
//                     Anu
//                   </div>
//                   <div style={{ fontSize: '12px', color: '#9ca3af' }}>
//                     10/08/24
//                   </div>
//                 </div>
//               </div>

//               <p style={{
//                 fontSize: '14px',
//                 color: '#374151',
//                 lineHeight: '1.5',
//                 marginBottom: '12px'
//               }}>
//                 Such a gorgeous necklace. Got many compliments as well. Absolutely loved it
//               </p>

//               <div style={{ display: 'flex', gap: '8px' }}>
//                 <div style={{
//                   width: '60px',
//                   height: '60px',
//                   backgroundColor: '#e5e7eb',
//                   borderRadius: '6px',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   fontSize: '18px',
//                   color: '#9ca3af'
//                 }}>
//                   📷
//                 </div>
//                 <div style={{
//                   width: '60px',
//                   height: '60px',
//                   backgroundColor: '#e5e7eb',
//                   borderRadius: '6px',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   fontSize: '18px',
//                   color: '#9ca3af'
//                 }}>
//                   📷
//                 </div>
//               </div>
//             </div>

//             {/* Review 2 */}
//             <div>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '8px',
//                 marginBottom: '12px'
//               }}>
//                 <div style={{
//                   width: '24px',
//                   height: '24px',
//                   borderRadius: '50%',
//                   backgroundColor: '#8b5cf6',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   fontSize: '12px',
//                   color: 'white',
//                   fontWeight: '600'
//                 }}>
//                   👤
//                 </div>
//                 <div>
//                   <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>
//                     Anu
//                   </div>
//                   <div style={{ fontSize: '12px', color: '#9ca3af' }}>
//                     10/08/24
//                   </div>
//                 </div>
//               </div>

//               <p style={{
//                 fontSize: '14px',
//                 color: '#374151',
//                 lineHeight: '1.5',
//                 marginBottom: '12px'
//               }}>
//                 Looks beautiful ❤️❤️❤️ Go for it girls ❤️😍❤️ the quality is good ..
//               </p>

//               <div style={{
//                 width: '60px',
//                 height: '60px',
//                 backgroundColor: '#e5e7eb',
//                 borderRadius: '6px',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 fontSize: '18px',
//                 color: '#9ca3af'
//               }}>
//                 📷
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductInfo;

import React, { useState, useEffect } from 'react';

const ProductInfo = () => {
  const [pincode, setPincode] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      maxWidth: '1280px',
      margin: '0 auto',
      padding: isMobile ? '16px' : '40px 24px',
      gap: isMobile ? '24px' : '40px',
      alignItems: 'flex-start'
    }}>
      
      {/* Mobile: Back Button & Product Details Header */}
      {isMobile && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '16px'
        }}>
          <button style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            backgroundColor: 'transparent',
            border: 'none',
            color: '#6b7280',
            cursor: 'pointer',
            fontSize: '16px'
          }}>
            <span>←</span>
            <span>Product Details</span>
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button style={{
              width: '24px',
              height: '24px',
              backgroundColor: 'transparent',
              border: 'none',
              color: '#6b7280',
              cursor: 'pointer',
              fontSize: '18px'
            }}>♡</button>
            <button style={{
              width: '24px',
              height: '24px',
              backgroundColor: 'transparent',
              border: 'none',
              color: '#6b7280',
              cursor: 'pointer',
              fontSize: '18px'
            }}>⚏</button>
          </div>
        </div>
      )}

      {/* Product Image Section */}
      <div style={{
        width: '100%',
        maxWidth: isMobile ? '100%' : '500px',
        flex: isMobile ? 'none' : '1'
      }}>
        <div style={{ position: 'relative' }}>
          {/* Main Image */}
          <div style={{
            width: '100%',
            height: isMobile ? '300px' : '400px',
            backgroundColor: '#f3f4f6',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px'
          }}>
            <div style={{
              width: isMobile ? '48px' : '60px',
              height: isMobile ? '48px' : '60px',
              backgroundColor: '#9ca3af',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: isMobile ? '20px' : '24px'
            }}>
              ▶
            </div>
          </div>

          {/* Navigation Arrows - Hidden on Mobile */}
          {!isMobile && (
            <>
              <button style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                ‹
              </button>
              <button style={{
                position: 'absolute',
                right: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                ›
              </button>
            </>
          )}
        </div>
      </div>

      {/* Product Details Section */}
      <div style={{
        width: '100%',marginLeft: 'auto',
        maxWidth: isMobile ? '100%' : '500px',
        flex: isMobile ? 'none' : '1'
      }}>
        {/* Product Title */}
        <h1 style={{
          fontSize: isMobile ? '24px' : '28px',
          fontWeight: 'bold',
          color: '#111827',
          marginBottom: '8px',
          lineHeight: '1.3'
        }}>
          Gold-Plated Pearls Necklace
        </h1>
        <h2 style={{
          fontSize: isMobile ? '16px' : '18px',
          color: '#9ca3af',
          marginBottom: '16px'
        }}>
          Made with 925 Silver
        </h2>

        {/* Rating */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '16px'
        }}>
          <div style={{
            backgroundColor: '#22c55e',
            color: 'white',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '14px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            4.1 ★
          </div>
          <span style={{ color: '#6b7280', fontSize: '14px' }}>(23)</span>
        </div>

        {/* Price */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '24px'
        }}>
          <span style={{
            fontSize: isMobile ? '28px' : '32px',
            fontWeight: 'bold',
            color: '#111827'
          }}>
            ₹ 1,600
          </span>
          <span style={{
            fontSize: isMobile ? '16px' : '18px',
            color: '#9ca3af',
            textDecoration: 'line-through'
          }}>
            ₹2,000
          </span>
          <span style={{
            color: '#22c55e',
            fontSize: '16px',
            fontWeight: '600'
          }}>
            (20% off)
          </span>
        </div>

        {/* Features */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          gap: '16px',
          marginBottom: '24px'
        }}>
          {[
            'Easy 30 Day Return',
            '925 Silver Plating',
            '6- Month Warranty',
            'Premium Gold'
          ].map((feature, index) => (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '20px', height: '20px', backgroundColor: '#e5e7eb', borderRadius: '4px' }}></div>
              <span style={{ fontSize: '14px', color: '#374151' }}>{feature}</span>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: '12px',
          marginBottom: '24px'
        }}>
          <button style={{
            width: '100%',
            backgroundColor: 'white',
            border: '2px solid #fb7185',
            color: '#fb7185',
            padding: '12px 24px',
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            ADD TO CART
          </button>
          <button style={{
            width: '100%',
            backgroundColor: '#fb7185',
            border: 'none',
            color: 'white',
            padding: '12px 24px',
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            BUY NOW
          </button>
        </div>

        {/* Estimated Delivery Time */}
        <div style={{ marginBottom: '24px' }}>
          <h3 style={{
            fontSize: '16px',
            fontWeight: '600',
            color: '#111827',
            marginBottom: '12px'
          }}>
            Estimated Delivery Time
          </h3>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              placeholder="Enter Pincode"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              style={{
                flex: '1',
                padding: '10px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
            <button style={{
              backgroundColor: 'white',
              border: '1px solid #fb7185',
              color: '#fb7185',
              padding: '10px 16px',
              borderRadius: '4px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer'
            }}>
              Check
            </button>
          </div>
        </div>

        {/* Offers */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '8px'
          }}>
            <h3 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#111827'
            }}>
              Offers
            </h3>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <span style={{ fontSize: '14px', color: '#9ca3af' }}>2 available</span>
              <button style={{
                backgroundColor: 'white',
                border: '1px solid #fb7185',
                color: '#fb7185',
                padding: '4px 12px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: '500',
                cursor: 'pointer'
              }}>
                Check
              </button>
            </div>
          </div>
          <p style={{
            fontSize: '14px',
            color: '#6b7280',
            fontStyle: 'italic'
          }}>
            Coupon can be applied at checkout
          </p>
        </div>

        {/* Product Description */}
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{
            fontSize: '16px',
            fontWeight: '600',
            color: '#111827',
            marginBottom: '12px'
          }}>
            Product Description
          </h3>
          <div style={{ fontSize: '14px', color: '#374151', lineHeight: '1.6' }}>
            {[
              { label: 'Material', value: '925 Sterling Silver' },
              { label: 'Plating', value: '18K Gold' },
              { label: 'Weight', value: '10grams' },
              { label: 'Stone Type', value: 'Premium Jerkin' }
            ].map((item, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '6px' }}>
                <span style={{ color: '#22c55e', fontSize: '16px' }}>✓</span>
                <span><strong>{item.label}:</strong> {item.value}</span>
              </div>
            ))}
          </div>

          {/* Shipping */}
          <div style={{ marginTop: '20px', marginBottom: '32px' }}>
            <h4 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#111827',
              marginBottom: '8px'
            }}>
              Shipping
            </h4>
            <p style={{ fontSize: '14px', color: '#374151' }}>
              Get it by <span style={{ color: '#fb7185', fontWeight: '500' }}>25 Sept</span>
            </p>
          </div>

          {/* Customer Ratings */}
          <div>
            <h3 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#111827',
              marginBottom: '20px'
            }}>
              Customer Ratings
            </h3>

            {/* Reviews */}
            {[
              {
                name: 'Anu',
                date: '10/08/24',
                text: 'Such a gorgeous necklace. Got many compliments as well. Absolutely loved it',
                images: 2
              },
              {
                name: 'Anu',
                date: '10/08/24',
                text: 'Looks beautiful ❤️❤️❤️ Go for it girls ❤️😍❤️ the quality is good ..',
                images: 1
              }
            ].map((review, index) => (
              <div key={index} style={{
                borderBottom: index === 0 ? '1px solid #e5e7eb' : 'none',
                paddingBottom: '20px',
                marginBottom: index === 0 ? '20px' : '0'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '12px'
                }}>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: '#8b5cf6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    color: 'white',
                    fontWeight: '600'
                  }}>
                    A
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>
                      {review.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#9ca3af' }}>
                      {review.date}
                    </div>
                  </div>
                </div>

                <p style={{
                  fontSize: '14px',
                  color: '#374151',
                  lineHeight: '1.5',
                  marginBottom: '12px'
                }}>
                  {review.text}
                </p>

                <div style={{ display: 'flex', gap: '8px' }}>
                  {Array.from({ length: review.images }, (_, i) => (
                    <div key={i} style={{
                      width: '60px',
                      height: '60px',
                      backgroundColor: '#e5e7eb',
                      borderRadius: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px',
                      color: '#9ca3af'
                    }}>
                      📷
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;