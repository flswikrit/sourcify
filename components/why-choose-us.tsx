export default function WhyChooseUs() {
  return (
    <section 
      className="w-full"
      style={{
        backgroundColor: '#f9f9f9',
        paddingLeft: '64px',
        paddingRight: '64px',
        paddingTop: '112px',
        paddingBottom: '112px',
      }}
    >
      <div 
        className="mx-auto"
        style={{
          maxWidth: '1280px',
        }}
      >
        {/* Two Column Layout */}
        <div 
          className="flex flex-col md:flex-row"
          style={{
            gap: '80px',
          }}
        >
          {/* Left Column - Tagline and Heading */}
          <div 
            className="flex flex-col"
            style={{
              flex: '0 0 auto',
              width: 'auto',
              paddingLeft: '64px',
            }}
          >
            {/* Tagline */}
            <div 
              className="flex items-center mb-4"
              style={{
                gap: '16px',
                marginBottom: '24px',
              }}
            >
              <div 
                style={{
                  width: '40.013px',
                  height: '1.387px',
                  backgroundColor: '#2e6cbc',
                  borderRadius: '1px',
                }}
              />
              <p 
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 600,
                  lineHeight: '1.5',
                  color: '#2e6cbc',
                }}
              >
                About Us
              </p>
            </div>
            
            {/* Section Heading */}
            <h2 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '48px',
                fontWeight: 700,
                lineHeight: '1.2',
                color: '#0f1115',
              }}
            >
              Why Choose Us?
            </h2>
          </div>
          
          {/* Right Column - Paragraph and Statistics */}
          <div 
            className="flex flex-col"
            style={{
              flex: '1 1 0%',
              gap: '32px',
            }}
          >
            {/* Paragraph */}
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#0f1115',
              }}
            >
              "We specialize in bridging the gap between global talent and opportunity by connecting skilled candidates with forward thinking employers. Through tailored recruitment and seamless migration support, we empower businesses to grow and individuals to thrive – across borders and beyond expectations."
            </p>
            
            {/* Statistics - Side by Side */}
            <div 
              className="flex flex-row"
              style={{
                gap: '80px',
              }}
            >
              <div 
                className="flex flex-col"
                style={{
                  paddingTop: '8px',
                  paddingBottom: '8px',
                  paddingLeft: '0px',
                  paddingRight: '0px',
                  gap: '8px',
                }}
              >
                <div 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '48px',
                    fontWeight: 700,
                    lineHeight: '1.2',
                    color: '#0f1115',
                  }}
                >
                  100%
                </div>
                <p 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '16px',
                    fontWeight: 400,
                    lineHeight: '1.5',
                    color: '#0f1115',
                  }}
                >
                  Immigration Process Responsibility
                </p>
              </div>
              
              <div 
                className="flex flex-col"
                style={{
                  paddingTop: '8px',
                  paddingBottom: '8px',
                  paddingLeft: '0px',
                  paddingRight: '0px',
                  gap: '8px',
                }}
              >
                <div 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '48px',
                    fontWeight: 700,
                    lineHeight: '1.2',
                    color: '#0f1115',
                  }}
                >
                  100%
                </div>
                <p 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '16px',
                    fontWeight: 400,
                    lineHeight: '1.5',
                    color: '#0f1115',
                  }}
                >
                  Faster & Reliable Executivity
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
