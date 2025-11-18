export default function SuccessMetrics() {
  return (
    <section 
      className="w-full flex flex-col items-center"
      style={{
        backgroundColor: '#ffffff',
        paddingLeft: '64px',
        paddingRight: '64px',
        paddingTop: '112px',
        paddingBottom: '112px'
      }}
    >
      <div className="max-w-[1280px] w-full flex flex-col items-center gap-20">
        {/* Content Section - Two Columns */}
        <div className="w-full flex flex-row gap-20">
          {/* Left Column */}
          <div className="flex-grow basis-0 flex flex-col">
            {/* Tagline */}
            <div className="flex items-center gap-4">
              <div 
                style={{
                  width: '40.013px',
                  height: '1.387px',
                  backgroundColor: '#2e6cbc',
                  borderRadius: '1px'
                }}
              />
              <p 
                style={{
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 600,
                  color: '#2e6cbc',
                  lineHeight: 1.5
                }}
              >
                Our Success
              </p>
            </div>

            {/* Heading */}
            <h2 
              className="w-full text-left"
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '40px',
                fontWeight: 700,
                lineHeight: 1.2,
                color: '#000000',
                marginTop: '24px'
              }}
            >
              Empowering business through top international talent on-shore or from overseas.
            </h2>
          </div>

          {/* Right Column */}
          <div className="flex-grow basis-0 flex flex-col">
            <p 
              className="w-full text-left"
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: 1.5,
                color: '#000000'
              }}
            >
              Our team supports your business transformation by identifying, qualifying, and sourcing top-tier talent with full tech capabilities and the legal right to work in Australia. We focus on candidates who are not only skilled but also forward thinking—ready to help your business thrive in today's fast-evolving landscape.
            </p>
          </div>
        </div>

        {/* Stats Cards Section */}
        <div className="w-full flex flex-row" style={{ gap: '48px' }}>
          {/* Stat Card 1 */}
          <div 
            className="flex-grow basis-0 flex flex-col"
            style={{
              borderLeft: '1px solid #000000',
              paddingLeft: '32px',
              paddingRight: '0px',
              paddingTop: '0px',
              paddingBottom: '0px',
              gap: '8px'
            }}
          >
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '80px',
                fontWeight: 700,
                lineHeight: 1.3,
                color: '#2e6cbc'
              }}
            >
              100%
            </p>
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '20px',
                fontWeight: 700,
                lineHeight: 1.4,
                color: '#000000'
              }}
            >
              Satisfied Clients
            </p>
          </div>

          {/* Stat Card 2 */}
          <div 
            className="flex-grow basis-0 flex flex-col"
            style={{
              borderLeft: '1px solid #000000',
              paddingLeft: '32px',
              paddingRight: '0px',
              paddingTop: '0px',
              paddingBottom: '0px',
              gap: '8px'
            }}
          >
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '80px',
                fontWeight: 700,
                lineHeight: 1.3,
                color: '#2e6cbc'
              }}
            >
              100%
            </p>
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '20px',
                fontWeight: 700,
                lineHeight: 1.4,
                color: '#000000'
              }}
            >
              Industry Recognitions
            </p>
          </div>

          {/* Stat Card 3 */}
          <div 
            className="flex-grow basis-0 flex flex-col"
            style={{
              borderLeft: '1px solid #000000',
              paddingLeft: '32px',
              paddingRight: '0px',
              paddingTop: '0px',
              paddingBottom: '0px',
              gap: '8px'
            }}
          >
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '80px',
                fontWeight: 700,
                lineHeight: 1.3,
                color: '#2e6cbc'
              }}
            >
              100%
            </p>
            <p 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '20px',
                fontWeight: 700,
                lineHeight: 1.4,
                color: '#000000'
              }}
            >
              Successful Projects
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

