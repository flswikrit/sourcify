export default function AboutHero() {
  return (
    <section 
      className="relative w-full flex items-center justify-center"
      style={{
        minHeight: '100vh',
        paddingLeft: '64px',
        paddingRight: '64px',
        paddingTop: '112px',
        paddingBottom: '112px',
        isolation: 'isolate'
      }}
    >
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url('/About-us/temp1.png')`,
          backgroundSize: 'cover',
          backgroundPosition: '50% 50%',
          backgroundRepeat: 'no-repeat',
          zIndex: -2
        }}
      />
      
      {/* Overlay */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: -1
        }}
      />

      {/* Inner Container */}
      <div className="relative z-10 max-w-[1280px] w-full mx-auto flex items-center justify-center">
        {/* Content Column */}
        <div className="max-w-[768px] w-full flex flex-col items-center text-center">
          {/* Headline */}
          <h1 
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontWeight: 700,
              fontSize: '56px',
              lineHeight: 1.2,
              color: '#ffffff',
              textShadow: 'rgba(0, 0, 0, 0.25) 0px 4px 4px',
              margin: 0,
              padding: 0,
              width: '100%',
              textAlign: 'center'
            }}
          >
            About Us
          </h1>
          
          {/* Description Text */}
          <p 
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontWeight: 400,
              fontSize: '18px',
              lineHeight: 1.5,
              color: '#ffffff',
              marginTop: '24px',
              marginBottom: 0,
              width: '100%',
              textAlign: 'center'
            }}
          >
            Empowering your career journey by bridging skilled talent with leading organizations, ensuring you secure roles that match your strengths and long-term ambitions.
          </p>
        </div>
      </div>
    </section>
  )
}
