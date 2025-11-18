import { ArrowUpRight } from 'lucide-react'

export default function AboutSourcify() {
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
                About Sourcify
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
              Connecting Talent with Opportunities
            </h2>

            {/* Body Text - 3 Paragraphs */}
            <div className="flex flex-col" style={{ marginTop: '24px', gap: '24px' }}>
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
                At Sourcify, we proudly connect talented professionals with leading Australian employers, creating pathways to fulfilling and impactful careers. Headquartered in Sydney Australia, we support both local and international candidates in navigating the job market with confidence and clarity. Our mission is to align the right people with the right opportunities, creating a pathway for right working visas or a migration plan as necessary ensuring a smooth and successful placement experience for all.
              </p>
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
                For international applicants, while our core expertise is in connecting you with Employers here in Australia who require qualified talent, we work closely with trusted migration specialists to guide you through the visa process. This collaborative approach ensures a streamlined, stress-free relocation journey—so you can focus on what matters most: building your future in Australia.
              </p>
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
                We understand that finding the right opportunity is just the beginning. Our comprehensive support extends beyond placement, offering ongoing guidance and resources to help you succeed in your new role and integrate seamlessly into the Australian workforce.
              </p>
            </div>

            {/* Button */}
            <div className="w-full" style={{ marginTop: '24px' }}>
              <button 
                className="w-full flex items-center justify-center gap-2"
                style={{
                  backgroundColor: '#2e6cbc',
                  borderRadius: '10px',
                  paddingLeft: '24px',
                  paddingRight: '24px',
                  paddingTop: '12px',
                  paddingBottom: '12px',
                  fontFamily: 'Roboto, sans-serif',
                  fontSize: '16px',
                  fontWeight: 700,
                  color: '#f9f9f9',
                  lineHeight: 1.5
                }}
              >
                Know Us More
                <ArrowUpRight size={20} />
              </button>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="flex-grow basis-0 relative self-stretch" style={{ borderRadius: '10px', overflow: 'hidden' }}>
            <img 
              src="/About-us/temp1.png"
              alt="About Sourcify"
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
