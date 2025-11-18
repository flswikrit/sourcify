export default function ServicesSidebar({ services, activeService, onSelectService }) {
  return (
    <div 
      className="flex flex-col"
      style={{
        width: '375px',
        height: '550px',
        backgroundColor: '#f2f2f2',
        borderRadius: '10px',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '40px',
        paddingBottom: '40px',
        gap: '48px',
      }}
    >
      {/* Section 1: Our Labour Market */}
      <div 
        className="flex flex-col"
        style={{
          gap: '32px',
        }}
      >
        <h2 
          style={{
            fontFamily: 'Roboto, sans-serif',
            fontSize: '18px',
            fontWeight: 700,
            lineHeight: '1.2',
            color: '#000000',
          }}
        >
          Our Labour Market
        </h2>
        <ul 
          className="flex flex-col"
          style={{
            gap: '16px',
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
            Customized LMT Strategies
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
            Market Analysis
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
            Regulatory Compliance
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
            Reporting and Documentation
          </li>
        </ul>
      </div>
      
      {/* Divider */}
      <div 
        style={{
          width: '100%',
          height: '1px',
          backgroundColor: '#000000',
        }}
      ></div>
      
      {/* Section 2: Why Choose Us? */}
      <div 
        className="flex flex-col"
        style={{
          gap: '32px',
        }}
      >
        <h2 
          style={{
            fontFamily: 'Roboto, sans-serif',
            fontSize: '18px',
            fontWeight: 700,
            lineHeight: '1.2',
            color: '#000000',
          }}
        >
          Why Choose Us?
        </h2>
        <ul 
          className="flex flex-col"
          style={{
            gap: '16px',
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
            Customized LMT Strategies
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
            Market Analysis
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
            Regulatory Compliance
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
            Reporting and Documentation
          </li>
        </ul>
      </div>
    </div>
  )
}
