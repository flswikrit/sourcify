export default function CareersHero() {
  return (
    <div 
      className="relative bg-cover bg-center"
      style={{ 
        backgroundImage: 'url(/team-collaboration-workspace.png)',
      }}
    >
      {/* Overlay with 50% black (rgba(0,0,0,0.5)) */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}></div>
      
      {/* Container: max-w-7xl (1280px), centered, padding 64px horizontal × 112px vertical, gap 80px */}
      <div className="relative max-w-7xl mx-auto px-16 py-28 flex flex-col items-center gap-20">
        {/* Content area: max-w-3xl (768px), centered column */}
        <div className="w-full max-w-3xl flex flex-col items-center">
          {/* Heading: 56px Roboto Bold, white, line-height 1.2, full width, centered */}
          <h1 
            className="w-full text-center text-white font-bold leading-[1.2]"
            style={{ 
              fontSize: '56px',
              fontFamily: 'Roboto, sans-serif',
            }}
          >
            Career at Sourcify
          </h1>
          
          {/* Description: 18px Roboto Regular, white, line-height 1.5, centered, 24px gap from heading */}
          <p 
            className="text-white text-center leading-[1.5]"
            style={{ 
              fontSize: '18px',
              fontFamily: 'Roboto, sans-serif',
              marginTop: '24px',
            }}
          >
            We know that finding a meaningful and rewarding job can be a long journey. Our goal is to make that process as easy as possible for you, and to create a work environment that's satisfying - one where you'll look forward to coming to every day. Start your journey with us by browsing available jobs.
          </p>
        </div>
      </div>
    </div>
  );
}
