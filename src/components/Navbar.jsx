// import React from 'react';

// const Navbar = () => {
//   return (
//     <div style={{ width: '100%' }}>
//       {/* Top promotional banner */}
//       <div style={{ width: '100%',
//         backgroundColor: '#CA8787', 
//         color: 'white', 
//         textAlign: 'center', 
//         padding: '8px 16px',
//         fontSize: '14px',
//         font: 'Montserrat'
//       }}>
//         50% off on all items Only Limited Time Deal Offer ending in 03:34:15
//       </div>
      
//       {/* Main navigation */}
//       <nav style={{ 
//         backgroundColor: 'white', 
//         padding: '16px 24px',
//         boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
//       }}>
//         <div style={{ 
//           display: 'flex', 
//           justifyContent: 'space-between', 
//           alignItems: 'center',
//           maxWidth: '1280px',
//           margin: '0 auto'
//         }}>
//           {/* Logo */}
//           <div style={{ 
//             fontSize: '24px', 
//             fontWeight: 'bold', 
//             color: 'black',
//             letterSpacing: '0.05em'
//           }}>
//             LOGO
//           </div>
          
//           {/* Navigation Menu */}
//           <div style={{ 
//             display: 'flex', 
//             alignItems: 'center', 
//             gap: '32px'
//           }}>
//             <div style={{ 
//               display: 'flex', 
//               alignItems: 'center', 
//               gap: '4px',
//               color: '#374151',
//               cursor: 'pointer',
//               fontSize: '14px',
//               fontWeight: '500'
//             }}>
//               <span>Collections</span>
//               <span>▼</span>
//             </div>
//             <div style={{ 
//               display: 'flex', 
//               alignItems: 'center', 
//               gap: '4px',
//               color: '#374151',
//               cursor: 'pointer',
//               fontSize: '14px',
//               fontWeight: '500'
//             }}>
//               <span>Categories</span>
//               <span>▼</span>
//             </div>
//             <div style={{ 
//               color: '#374151',
//               cursor: 'pointer',
//               fontSize: '14px',
//               fontWeight: '500'
//             }}>
//               Hot Picks
//             </div>
//             <div style={{ 
//               color: '#374151',
//               cursor: 'pointer',
//               fontSize: '14px',
//               fontWeight: '500'
//             }}>
//               Gifts
//             </div>
//             <div style={{ 
//               color: '#374151',
//               cursor: 'pointer',
//               fontSize: '14px',
//               fontWeight: '500'
//             }}>
//               Shop All
//             </div>
//           </div>
          
//           {/* Login/Register Buttons */}
//           <div style={{ 
//             display: 'flex', 
//             alignItems: 'center', 
//             gap: '12px'
//           }}>
//             <button style={{ width: '150px',
//               backgroundColor: '#FF8F9D',
//               color: 'white',
//               padding: '8px 24px',
//               borderRadius: '4px',
//               border: 'none',
//               fontSize: '14px',
//               fontWeight: '500',
//               cursor: 'pointer'
//             }}>
//               LOGIN
//             </button>
//             <button style={{ width: '150px',
//               backgroundColor: 'white',
//               color: '#fb7185',
//               border: '1px solid #fb7185',
//               padding: '8px 24px',
//               borderRadius: '4px',
//               fontSize: '14px',
//               fontWeight: '500',
//               cursor: 'pointer'
//             }}>
//               REGISTER
//             </button>
//           </div>
//         </div>
//       </nav>
      
//       {/* Breadcrumb navigation */}
//       <div style={{ 
//         backgroundColor: '#f9fafb', 
//         padding: '12px 24px'
//       }}>
//         <div style={{ 
//           maxWidth: '1280px', 
//           margin: '0 auto'
//         }}>
//           <div style={{ 
//             display: 'flex', 
//             alignItems: 'center', 
//             gap: '8px',
//             fontSize: '14px',
//             color: '#6b7280'
//           }}>
//             <span style={{ cursor: 'pointer' }}>Home</span>
//             <span>›</span>
//             <span style={{ cursor: 'pointer' }}>Jewellery</span>
//             <span>›</span>
//             <span style={{ cursor: 'pointer' }}>Gifts</span>
//             <span>›</span>
//             <span style={{ cursor: 'pointer' }}>Necklace</span>
//             <span>›</span>
//             <span style={{ cursor: 'pointer' }}>Chains</span>
//             <span>›</span>
//             <span style={{ cursor: 'pointer' }}>Shining Diva...</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;








// import React, { useState, useEffect } from 'react';

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth < 768);
//       if (window.innerWidth >= 768) {
//         setIsMenuOpen(false); // Close mobile menu on desktop
//       }
//     };
    
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   return (
//     <div style={{ width: '100%' }}>
//       {/* Top promotional banner */}
//       <div style={{
//         width: '100%',
//         backgroundColor: '#fb7185',
//         color: 'white',
//         textAlign: 'center',
//         padding: isMobile ? '6px 12px' : '8px 16px',
//         fontSize: isMobile ? '12px' : '14px',
//         fontFamily: 'Montserrat'
//       }}>
//         50% off on all items Only Limited Time Deal Offer ending in 03:34:15
//       </div>
      
//       {/* Main navigation */}
//       <nav style={{
//         backgroundColor: 'white',
//         padding: isMobile ? '12px 16px' : '16px 24px',
//         boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
//       }}>
//         <div style={{
//           display: 'flex',
//           justifyContent: 'space-between',
//           alignItems: 'center',
//           maxWidth: '1280px',
//           margin: '0 auto'
//         }}>
//           {/* Mobile: Hamburger + Logo */}
//           <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
//             {/* Hamburger Menu (Mobile Only) */}
//             {isMobile && (
//               <button 
//                 onClick={() => setIsMenuOpen(!isMenuOpen)}
//                 style={{
//                   display: 'flex',
//                   flexDirection: 'column',
//                   gap: '3px',
//                   width: '24px',
//                   height: '24px',
//                   justifyContent: 'center',
//                   backgroundColor: 'transparent',
//                   border: 'none',
//                   cursor: 'pointer',
//                   padding: '0'
//                 }}
//               >
//                 <span style={{ width: '24px', height: '2px', backgroundColor: '#374151' }}></span>
//                 <span style={{ width: '24px', height: '2px', backgroundColor: '#374151' }}></span>
//                 <span style={{ width: '24px', height: '2px', backgroundColor: '#374151' }}></span>
//               </button>
//             )}
            
//             {/* Logo */}
//             <div style={{
//               fontSize: isMobile ? '18px' : '24px',
//               fontWeight: 'bold',
//               color: 'black',
//               letterSpacing: '0.05em'
//             }}>
//               LOGO
//             </div>
//           </div>
          
//           {/* Desktop Navigation Menu */}
//           {!isMobile && (
//             <div style={{
//               display: 'flex',
//               alignItems: 'center',
//               gap: '32px'
//             }}>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '4px',
//                 color: '#374151',
//                 cursor: 'pointer',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 <span>Collections</span>
//                 <span>▼</span>
//               </div>
//               <div style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '4px',
//                 color: '#374151',
//                 cursor: 'pointer',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 <span>Categories</span>
//                 <span>▼</span>
//               </div>
//               <div style={{
//                 color: '#374151',
//                 cursor: 'pointer',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 Hot Picks
//               </div>
//               <div style={{
//                 color: '#374151',
//                 cursor: 'pointer',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 Gifts
//               </div>
//               <div style={{
//                 color: '#374151',
//                 cursor: 'pointer',
//                 fontSize: '14px',
//                 fontWeight: '500'
//               }}>
//                 Shop All
//               </div>
//             </div>
//           )}
          
//           {/* Desktop Login/Register OR Mobile Icons */}
//           <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '16px' : '12px' }}>
//             {!isMobile ? (
//               <>
//                 <button style={{
//                   width: '150px',
//                   backgroundColor: '#fb7185',
//                   color: 'white',
//                   padding: '8px 24px',
//                   borderRadius: '4px',
//                   border: 'none',
//                   fontSize: '14px',
//                   fontWeight: '500',
//                   cursor: 'pointer'
//                 }}>
//                   LOGIN
//                 </button>
//                 <button style={{
//                   width: '150px',
//                   backgroundColor: 'white',
//                   color: '#fb7185',
//                   border: '1px solid #fb7185',
//                   padding: '8px 24px',
//                   borderRadius: '4px',
//                   fontSize: '14px',
//                   fontWeight: '500',
//                   cursor: 'pointer'
//                 }}>
//                   REGISTER
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button style={{
//                   width: '24px',
//                   height: '24px',
//                   backgroundColor: 'transparent',
//                   border: 'none',
//                   color: '#6b7280',
//                   cursor: 'pointer'
//                 }}>
//                   🔍
//                 </button>
//                 <button style={{
//                   width: '24px',
//                   height: '24px',
//                   backgroundColor: 'transparent',
//                   border: 'none',
//                   color: '#6b7280',
//                   cursor: 'pointer'
//                 }}>
//                   👤
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       </nav>

//       {/* Mobile Slide-out Menu */}
//       {isMenuOpen && (
//         <div style={{
//           position: 'fixed',
//           top: '0',
//           left: '0',
//           right: '0',
//           bottom: '0',
//           backgroundColor: '#fb7185',
//           color: 'white',
//           zIndex: 1000,
//           padding: '24px'
//         }}>
//           {/* Close button */}
//           <button 
//             onClick={() => setIsMenuOpen(false)}
//             style={{
//               position: 'absolute',
//               top: '16px',
//               right: '16px',
//               width: '32px',
//               height: '32px',
//               backgroundColor: 'transparent',
//               border: 'none',
//               color: 'white',
//               fontSize: '24px',
//               cursor: 'pointer'
//             }}
//           >
//             ×
//           </button>

//           {/* Menu Items */}
//           <div style={{ marginTop: '48px' }}>
//             {[
//               { icon: '+', text: 'Add Account' },
//               { icon: '⤷', text: 'Gold jewellery' },
//               { icon: '⤷', text: 'Silver Jewellery' },
//               { icon: '⤷', text: 'Trending Collection' },
//               { icon: '⤷', text: 'Gifts' },
//               { icon: '⤷', text: 'Shop by Occasion' }
//             ].map((item, index) => (
//               <div key={index} style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: '12px',
//                 padding: '16px 0',
//                 borderBottom: '1px solid rgba(255,255,255,0.2)',
//                 cursor: 'pointer'
//               }}>
//                 <span style={{ fontSize: '20px' }}>{item.icon}</span>
//                 <span style={{ fontSize: '16px' }}>{item.text}</span>
//               </div>
//             ))}
            
//             {/* Login/SignUp Button */}
//             <div style={{ marginTop: '32px' }}>
//               <button style={{
//                 width: '100%',
//                 backgroundColor: 'white',
//                 color: '#fb7185',
//                 padding: '12px 24px',
//                 borderRadius: '8px',
//                 border: 'none',
//                 fontSize: '16px',
//                 fontWeight: '500',
//                 cursor: 'pointer',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 gap: '12px'
//               }}>
//                 <span>👤</span>
//                 <span>Login / SignUp</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
      
//       {/* Breadcrumb navigation (Desktop only) */}
//       {!isMobile && (
//         <div style={{
//           backgroundColor: '#f9fafb',
//           padding: '12px 24px'
//         }}>
//           <div style={{
//             maxWidth: '1280px',
//             margin: '0 auto'
//           }}>
//             <div style={{
//               display: 'flex',
//               alignItems: 'center',
//               gap: '8px',
//               fontSize: '14px',
//               color: '#6b7280'
//             }}>
//               <span style={{ cursor: 'pointer' }}>Home</span>
//               <span>›</span>
//               <span style={{ cursor: 'pointer' }}>Jewellery</span>
//               <span>›</span>
//               <span style={{ cursor: 'pointer' }}>Gifts</span>
//               <span>›</span>
//               <span style={{ cursor: 'pointer' }}>Necklace</span>
//               <span>›</span>
//               <span style={{ cursor: 'pointer' }}>Chains</span>
//               <span>›</span>
//               <span style={{ cursor: 'pointer' }}>Shining Diva...</span>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Navbar;

import React, { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const mobileStyles = `
    @media (max-width: 767px) {
      .desktop-nav { display: none !important; }
      .mobile-nav { display: flex !important; }
      .desktop-buttons { display: none !important; }
      .mobile-icons { display: flex !important; }
      .breadcrumb { display: none !important; }
      .nav-container { padding: 12px 16px !important; }
      .logo { font-size: 18px !important; }
      .banner { padding: 6px 12px !important; font-size: 12px !important; }
    }
    @media (min-width: 768px) {
      .desktop-nav { display: flex !important; }
      .mobile-nav { display: none !important; }
      .desktop-buttons { display: flex !important; }
      .mobile-icons { display: none !important; }
      .breadcrumb { display: block !important; }
      .nav-container { padding: 16px 24px !important; }
      .logo { font-size: 24px !important; }
      .banner { padding: 8px 16px !important; font-size: 14px !important; }
    }
  `;

  return (
    <div style={{ width: '100%' }}>
      <style>{mobileStyles}</style>
      
      {/* Top promotional banner */}
      <div className="banner" style={{
        width: '100%',
        backgroundColor: '#fb7185',
        color: 'white',
        textAlign: 'center',
        fontFamily: 'Montserrat'
      }}>
        50% off on all items Only Limited Time Deal Offer ending in 03:34:15
      </div>
      
      {/* Main navigation */}
      <nav style={{
        backgroundColor: 'white',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
      }}>
        <div className="nav-container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1280px',
          margin: '0 auto'
        }}>
          {/* Mobile: Hamburger + Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Hamburger Menu */}
            <button 
              className="mobile-nav"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{
                display: 'none',
                flexDirection: 'column',
                gap: '3px',
                width: '24px',
                height: '24px',
                justifyContent: 'center',
                backgroundColor: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: '0'
              }}
            >
              <span style={{ width: '24px', height: '2px', backgroundColor: '#374151' }}></span>
              <span style={{ width: '24px', height: '2px', backgroundColor: '#374151' }}></span>
              <span style={{ width: '24px', height: '2px', backgroundColor: '#374151' }}></span>
            </button>
            
            {/* Logo */}
            <div className="logo" style={{
              fontWeight: 'bold',
              color: 'black',
              letterSpacing: '0.05em'
            }}>
              LOGO
            </div>
          </div>
          
          {/* Desktop Navigation Menu */}
          <div className="desktop-nav" style={{
            alignItems: 'center',
            gap: '32px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              color: '#374151',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              <span>Collections</span>
              <span>▼</span>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              color: '#374151',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              <span>Categories</span>
              <span>▼</span>
            </div>
            <div style={{
              color: '#374151',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              Hot Picks
            </div>
            <div style={{
              color: '#374151',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              Gifts
            </div>
            <div style={{
              color: '#374151',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              Shop All
            </div>
          </div>
          
          {/* Desktop Login/Register OR Mobile Icons */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {/* Desktop Buttons */}
            <div className="desktop-buttons" style={{ gap: '12px' }}>
              <button style={{
                width: '150px',
                backgroundColor: '#fb7185',
                color: 'white',
                padding: '8px 24px',
                borderRadius: '4px',
                border: 'none',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer'
              }}>
                LOGIN
              </button>
              <button style={{
                width: '150px',
                backgroundColor: 'white',
                color: '#fb7185',
                border: '1px solid #fb7185',
                padding: '8px 24px',
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer'
              }}>
                REGISTER
              </button>
            </div>

            {/* Mobile Icons */}
            <div className="mobile-icons" style={{ display: 'none', gap: '16px' }}>
              <button style={{
                width: '24px',
                height: '24px',
                backgroundColor: 'transparent',
                border: 'none',
                color: '#6b7280',
                cursor: 'pointer'
              }}>
                🔍
              </button>
              <button style={{
                width: '24px',
                height: '24px',
                backgroundColor: 'transparent',
                border: 'none',
                color: '#6b7280',
                cursor: 'pointer'
              }}>
                👤
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-out Menu */}
      {isMenuOpen && (
        <div style={{
          position: 'fixed',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          backgroundColor: '#fb7185',
          color: 'white',
          zIndex: 1000,
          padding: '24px'
        }}>
          {/* Close button */}
          <button 
            onClick={() => setIsMenuOpen(false)}
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              width: '32px',
              height: '32px',
              backgroundColor: 'transparent',
              border: 'none',
              color: 'white',
              fontSize: '24px',
              cursor: 'pointer'
            }}
          >
            ×
          </button>

          {/* Menu Items */}
          <div style={{ marginTop: '48px' }}>
            {[
              { icon: '+', text: 'Add Account' },
              { icon: '⤷', text: 'Gold jewellery' },
              { icon: '⤷', text: 'Silver Jewellery' },
              { icon: '⤷', text: 'Trending Collection' },
              { icon: '⤷', text: 'Gifts' },
              { icon: '⤷', text: 'Shop by Occasion' }
            ].map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px 0',
                borderBottom: '1px solid rgba(255,255,255,0.2)',
                cursor: 'pointer'
              }}>
                <span style={{ fontSize: '20px' }}>{item.icon}</span>
                <span style={{ fontSize: '16px' }}>{item.text}</span>
              </div>
            ))}
            
            {/* Login/SignUp Button */}
            <div style={{ marginTop: '32px' }}>
              <button style={{
                width: '100%',
                backgroundColor: 'white',
                color: '#fb7185',
                padding: '12px 24px',
                borderRadius: '8px',
                border: 'none',
                fontSize: '16px',
                fontWeight: '500',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px'
              }}>
                <span>👤</span>
                <span>Login / SignUp</span>
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Breadcrumb navigation */}
      <div className="breadcrumb" style={{
        backgroundColor: '#f9fafb',
        padding: '12px 24px'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '14px',
            color: '#6b7280'
          }}>
            <span style={{ cursor: 'pointer' }}>Home</span>
            <span>›</span>
            <span style={{ cursor: 'pointer' }}>Jewellery</span>
            <span>›</span>
            <span style={{ cursor: 'pointer' }}>Gifts</span>
            <span>›</span>
            <span style={{ cursor: 'pointer' }}>Necklace</span>
            <span>›</span>
            <span style={{ cursor: 'pointer' }}>Chains</span>
            <span>›</span>
            <span style={{ cursor: 'pointer' }}>Shining Diva...</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;