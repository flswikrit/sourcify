export default function MissionVision() {
  return (
    <section 
      className="w-full flex flex-col items-center"
      style={{
        backgroundColor: '#f2f2f2',
        paddingLeft: '64px',
        paddingRight: '64px',
        paddingTop: '112px',
        paddingBottom: '112px'
      }}
    >
      <div className="max-w-[1280px] w-full flex flex-col items-center">
        {/* Two Cards Layout */}
        <div className="w-full flex flex-row gap-8 items-start">
          {/* Mission Card */}
          <div 
            className="flex-grow basis-0 flex flex-col"
          >
            {/* Card Title */}
            <h2 
              className="w-full text-left"
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '32px',
                fontWeight: 700,
                lineHeight: 1.2,
                color: '#000000',
                marginBottom: '32px'
              }}
            >
              Our Mission
            </h2>

            {/* Quote Text */}
            <p 
              className="w-full text-left"
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: 1.5,
                color: '#000000',
                marginBottom: '32px'
              }}
            >
              To simplify global sourcing for Australian businesses by delivering transparent processes, ethical partnerships, and innovative solutions that ensure reliability, quality, and long-term value.
            </p>

            {/* Avatar Section */}
            <div className="flex items-center" style={{ gap: '16px' }}>
              {/* Avatar */}
              <img 
                src="/professional-person-working-at-desk.jpg"
                alt="Subarna K - Co-founder"
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '9999px',
                  objectFit: 'cover',
                  flexShrink: 0
                }}
              />
              
              {/* Name and Title */}
              <div className="flex flex-col" style={{ flexShrink: 0 }}>
                <p 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#000000',
                    lineHeight: 1.5,
                    margin: 0
                  }}
                >
                  Subarna K
                </p>
                <p 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '16px',
                    fontWeight: 400,
                    color: '#000000',
                    lineHeight: 1.5,
                    margin: 0
                  }}
                >
                  Co-founder
                </p>
              </div>

              {/* Vertical Divider */}
              <div 
                style={{
                  width: '1px',
                  height: '48px',
                  backgroundColor: '#000000',
                  flexShrink: 0
                }}
              />

              {/* Company Logo */}
              <div style={{ flexShrink: 0 }}>
                <img 
                  src="/sourcify-logo-2.png"
                  alt="Sourcify Logo"
                  style={{
                    width: '102.48px',
                    height: '48px',
                    display: 'block'
                  }}
                />
              </div>
            </div>
          </div>

          {/* Vision Card */}
          <div 
            className="flex-grow basis-0 flex flex-col"
          >
            {/* Card Title */}
            <h2 
              className="w-full text-left"
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '32px',
                fontWeight: 700,
                lineHeight: 1.2,
                color: '#000000',
                marginBottom: '32px'
              }}
            >
              Our Vision
            </h2>

            {/* Quote Text */}
            <p 
              className="w-full text-left"
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: 1.5,
                color: '#000000',
                marginBottom: '32px'
              }}
            >
              To empower Australian businesses with a trusted, transparent, and innovative sourcing ecosystem built on sustainable global connections.
            </p>

            {/* Avatar Section */}
            <div className="flex items-center" style={{ gap: '16px' }}>
              {/* Avatar */}
              <img 
                src="/professional-person-working-at-desk.jpg"
                alt="Co-founder"
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '9999px',
                  objectFit: 'cover',
                  flexShrink: 0
                }}
              />
              
              {/* Name and Title */}
              <div className="flex flex-col" style={{ flexShrink: 0 }}>
                <p 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#000000',
                    lineHeight: 1.5,
                    margin: 0
                  }}
                >
                  FirstName Last Name
                </p>
                <p 
                  style={{
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: '16px',
                    fontWeight: 400,
                    color: '#000000',
                    lineHeight: 1.5,
                    margin: 0
                  }}
                >
                  Co-founder
                </p>
              </div>

              {/* Vertical Divider */}
              <div 
                style={{
                  width: '1px',
                  height: '48px',
                  backgroundColor: '#000000',
                  flexShrink: 0
                }}
              />

              {/* Company Logo */}
              <div style={{ flexShrink: 0 }}>
                <img 
                  src="/sourcify-logo-2.png"
                  alt="Sourcify Logo"
                  style={{
                    width: '102.48px',
                    height: '48px',
                    display: 'block'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
