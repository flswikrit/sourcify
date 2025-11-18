import Image from 'next/image'

export default function ServicesContent({ service, activeService }) {
  // For business-plans service, use the specific content from the spec
  const isBusinessPlan = activeService === 'business-plans'
  
  if (isBusinessPlan) {
    return (
      <div 
        className="flex flex-col flex-1"
        style={{
          gap: '40px',
        }}
      >
        {/* Rich Text Block 1 */}
        <div 
          className="flex flex-col w-full"
          style={{
            gap: '10px',
          }}
        >
          {/* Main Heading */}
          <h2 
            className="w-full"
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontSize: '40px',
              fontWeight: 700,
              lineHeight: '1.2',
              color: '#0f1115',
              paddingBottom: '24px',
              paddingTop: '0px',
            }}
          >
            On-Demand Talent Sourcing: Empowering Your Workforce with Flexibility and Expertise
          </h2>
          
          {/* Image */}
          <div 
            className="w-full relative overflow-hidden"
            style={{
              aspectRatio: '825/322.087',
              borderRadius: '10px',
            }}
          >
            <Image
              src="/professional-man-with-headphones-working.jpg"
              alt="On-Demand Talent Sourcing"
              fill
              className="object-cover"
            />
          </div>
          
          {/* Body Content */}
          <p 
            className="w-full"
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: '1.5',
              color: '#000000',
              paddingTop: '24px',
              paddingBottom: '24px',
            }}
          >
            At Sourcify, we specialize in providing on-demand talent sourcing to help businesses find and engage skilled professionals exactly when they need them—and for as long as they need them. Whether you're scaling up for a new project, responding to fluctuating market demands, or seeking expertise for a specific skill set, our solution offers flexibility and precision in talent acquisition.
          </p>
        </div>
        
        {/* Divider */}
        <div 
          className="relative"
          style={{
            width: '100%',
            height: '1px',
            backgroundColor: '#000000',
          }}
        ></div>
        
        {/* Rich Text Block 2 */}
        <div 
          className="flex flex-col w-full"
          style={{
            gap: '10px',
          }}
        >
          {/* Section Title */}
          <h3 
            className="w-full"
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontSize: '40px',
              fontWeight: 700,
              lineHeight: '1.2',
              color: '#0f1115',
              paddingBottom: '24px',
              paddingTop: '0px',
            }}
          >
            What We Offer:
          </h3>
          
          {/* Image */}
          <div 
            className="w-full relative overflow-hidden"
            style={{
              aspectRatio: '825/322.087',
              borderRadius: '10px',
            }}
          >
            <Image
              src="/professional-man-with-headphones-working.jpg"
              alt="What We Offer"
              fill
              className="object-cover"
            />
          </div>
          
          {/* Services List */}
          <ul 
            className="flex flex-col flex-1"
            style={{
              marginLeft: '24px',
              gap: '16px',
              paddingTop: '24px',
              paddingBottom: '16px',
            }}
          >
            <li 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#000000',
              }}
            >
              <span style={{ lineHeight: '1.5' }}>
                Tailored Talent Match: Our in-depth understanding of your industry ensures that we source candidates who not only have the technical skills but are also a cultural fit for your business.
              </span>
            </li>
            <li 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#000000',
              }}
            >
              <span style={{ lineHeight: '1.5' }}>
                Scalable Solutions: Whether you're looking for a single expert for a short-term project or need to scale up a team quickly, we provide flexible talent solutions that grow with your business.
              </span>
            </li>
            <li 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#000000',
              }}
            >
              <span style={{ lineHeight: '1.5' }}>
                Payroll Compliance: We collaborate with trusted payroll providers to manage the complexity of payroll and compliance, ensuring that every on-demand hire is properly compensated and compliant with Australian labor laws.
              </span>
            </li>
            <li 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#000000',
              }}
            >
              <span style={{ lineHeight: '1.5' }}>
                Visa Support and Advisory: For international talent, Sourcify supports the journey from temporary work arrangements to permanent placements, providing expert guidance on visa and compliance requirements to ensure smooth transitions.
              </span>
            </li>
            <li 
              style={{
                fontFamily: 'Roboto, sans-serif',
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: '1.5',
                color: '#000000',
              }}
            >
              <span style={{ lineHeight: '1.5' }}>
                Cost Efficiency: Accessing on-demand talent allows you to optimize your workforce without the overheads of full-time employment, while still maintaining high levels of expertise and productivity.
              </span>
            </li>
          </ul>
        </div>
      </div>
    )
  }
  
  // Fallback for other services
  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-4xl font-bold mb-6 text-gray-900">{service.content.mainTitle || service.title}</h2>
        <p className="text-gray-700 leading-relaxed text-lg mb-8">
          {service.content.overview}
        </p>
        <div className="w-full h-96 bg-gray-200 rounded-lg overflow-hidden">
          <img 
            src="/professional-person-working-at-desk.jpg"
            alt={service.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="border-t pt-8">
        <h3 className="text-3xl font-bold mb-6 text-gray-900">What We Offer:</h3>
        <div className="space-y-6">
          {service.content.whatWeOffer?.map((offer, index) => (
            <div key={index} className="flex gap-4">
              <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  src="/professional-services.jpg"
                  alt={`Offer ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 mb-2">• {offer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
