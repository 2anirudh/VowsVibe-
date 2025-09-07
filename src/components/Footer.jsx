import React from 'react';

const Footer = () => {
  return (
    <footer style={{ 
      width: '100%', 
      backgroundColor: '#f3f4f6', 
      marginTop: '48px' 
    }}>
      {/* Main Footer Content */}
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '48px 24px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '32px'
      }}>
        
        {/* Quick Links Column */}
        <div>
          <h4 style={{
            color: '#dc2626',
            fontSize: '16px',
            fontWeight: '600',
            marginBottom: '16px',
            fontFamily: 'inherit'
          }}>
            Quick Links
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              Customer Reviews
            </li>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              Our Blogs
            </li>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              Store Locator
            </li>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              Jewellery Care
            </li>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              Join Us
            </li>
          </ul>
        </div>

        {/* Details Column 1 */}
        <div>
          <h4 style={{
            color: '#dc2626',
            fontSize: '16px',
            fontWeight: '600',
            marginBottom: '16px',
            fontFamily: 'inherit'
          }}>
            Details
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              Shipping & Returns
            </li>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              Privacy Policy
            </li>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              International Shipping
            </li>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              FAQ's and Support
            </li>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              Terms of Service
            </li>
          </ul>
        </div>

        {/* Details Column 2 */}
        <div>
          <h4 style={{
            color: '#dc2626',
            fontSize: '16px',
            fontWeight: '600',
            marginBottom: '16px',
            fontFamily: 'inherit'
          }}>
            Details
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              Shipping & Returns
            </li>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              Privacy Policy
            </li>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              International Shipping
            </li>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              FAQ's and Support
            </li>
            <li style={{
              fontSize: '14px',
              color: '#4b5563',
              marginBottom: '8px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.color = '#dc2626'}
            onMouseOut={(e) => e.target.style.color = '#4b5563'}
            >
              Terms of Service
            </li>
          </ul>
        </div>

        {/* Contact Us Column */}
        <div>
          <h4 style={{
            color: '#dc2626',
            fontSize: '16px',
            fontWeight: '600',
            marginBottom: '16px',
            fontFamily: 'inherit'
          }}>
            Contact Us
          </h4>
          <div style={{
            fontSize: '14px',
            color: '#4b5563',
            lineHeight: '1.5'
          }}>
            <p style={{ margin: '0 0 8px 0', fontWeight: '500' }}>
              Elegant Jewels
            </p>
            <p style={{ margin: '0 0 8px 0' }}>
              SF-11, Ansal Fortune Arcade, K Block, K-27,
            </p>
            <p style={{ margin: '0 0 16px 0' }}>
              Sector 18, Noida, Uttar Pradesh 201301
            </p>
            
            <p style={{ margin: '0 0 8px 0' }}>
              For any suggestions, queries or
            </p>
            <p style={{ margin: '0 0 16px 0' }}>
              complaints please contact us:
            </p>
            
            <p style={{ margin: '0 0 8px 0', fontWeight: '500' }}>
              Elegantjewel Private Limited
            </p>
            
            <p style={{ 
              margin: '0 0 8px 0',
              color: '#dc2626',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.textDecoration = 'underline'}
            onMouseOut={(e) => e.target.style.textDecoration = 'none'}
            >
              contact@elegantjewels.com
            </p>
            
            <p style={{ 
              margin: '0 0 16px 0',
              color: '#dc2626',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.textDecoration = 'underline'}
            onMouseOut={(e) => e.target.style.textDecoration = 'none'}
            >
              +1 (555) 123-4567
            </p>
          </div>
        </div>
      </div>

      {/* Social Links Section */}
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 24px 32px 24px'
      }}>
        <div>
          <h4 style={{
            color: '#4b5563',
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '12px',
            fontFamily: 'inherit'
          }}>
            Our Social Links:
          </h4>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{
              width: '32px',
              height: '32px',
              backgroundColor: '#dc2626',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '16px',
              color: 'white'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#b91c1c'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#dc2626'}
            >
              in
            </div>
            <div style={{
              width: '32px',
              height: '32px',
              backgroundColor: '#dc2626',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '16px',
              color: 'white'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#b91c1c'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#dc2626'}
            >
              f
            </div>
            <div style={{
              width: '32px',
              height: '32px',
              backgroundColor: '#dc2626',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '16px',
              color: 'white'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#b91c1c'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#dc2626'}
            >
              📷
            </div>
          </div>
        </div>
      </div>

      {/* Pink Copyright Strip */}
      <div style={{
        width: '100%',
        backgroundColor: '#CA8787',
        color: 'white',
        textAlign: 'center',
        padding: '12px 16px',
        fontSize: '14px',
        fontFamily: 'inherit'
      }}>
        © 2024 Elegant Jewels. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;