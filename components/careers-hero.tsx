export default function CareersHero() {
  return (
    <div className="relative h-80 bg-cover bg-center" style={{ backgroundImage: 'url(/placeholder.svg?height=320&width=1400&query=office workspace team collaboration)' }}>
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative h-full flex flex-col items-center justify-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
          Career at Sourcify
        </h1>
        <p className="text-white text-center max-w-2xl text-lg">
          We know that finding a meaningful and rewarding job can be a long journey. Our goal is to make that process as easy as possible for you, and to create a work environment that's satisfying - one where you'll look forward to coming to every day. Start your journey with us by browsing available jobs.
        </p>
      </div>
    </div>
  );
}
