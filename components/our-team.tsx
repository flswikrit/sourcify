export default function OurTeam() {
  return (
    <section 
      className="w-full flex flex-col items-center"
      style={{
        backgroundColor: '#f9f9f9',
        paddingLeft: '64px',
        paddingRight: '64px',
        paddingTop: '112px',
        paddingBottom: '112px'
      }}
    >
      <div className="max-w-[1280px] w-full flex flex-col items-center gap-20">
        {/* Two Column Layout */}
        <div className="w-full flex flex-row gap-20 items-start">
          {/* Left Column - Content */}
          <div className="flex-grow basis-0 flex flex-col gap-6">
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
                Our Team
              </p>
            </div>

            {/* Main Heading */}
            <h2 
              className="w-full text-left"
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '48px',
                fontWeight: 700,
                lineHeight: 1.2,
                color: '#000000',
                marginTop: '16px'
              }}
            >
              Our Team
            </h2>

            {/* Body Text */}
            <p 
              className="w-full text-left whitespace-pre-wrap"
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '18px',
                fontWeight: 400,
                lineHeight: 1.5,
                color: '#000000',
                marginTop: '24px'
              }}
            >
              With a strong foundation in Risk and Compliance, Suvarna Kandel brings a strategic and regulatory lens to the co-founding of Sourcify, a global recruitment and migration solutions company established in Sydney in 2025. Leveraging over a decade of experience in managing risk frameworks, governance structures, and international compliance standards, Suvarna plays a pivotal role in ensuring the business operates with integrity, transparency, and operational excellence across all markets. A strong advocate for ethical global mobility, Suvarna combines their analytical mindset with a deep understanding of global labor trends, immigration frameworks, and business integrity. Together our  vision is to create a trusted bridge between talent and opportunity — helping businesses grow while supporting individuals in building new futures.
            </p>
          </div>

          {/* Right Column - Image */}
          <div className="flex-grow basis-0 relative self-stretch" style={{ borderRadius: '10px', overflow: 'hidden' }}>
            <img 
              src="/professional-person-working-at-desk-with-headphone.jpg"
              alt="Our Team"
              className="absolute inset-0 w-full h-full"
              style={{
                objectFit: 'cover',
                objectPosition: '50% 50%',
                pointerEvents: 'none'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

