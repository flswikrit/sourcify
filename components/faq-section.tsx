'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

export default function FaqSection() {
  const [expandedIndex, setExpandedIndex] = useState(3)

  const faqs = [
    { question: 'Question text goes here' },
    { question: 'Question text goes here' },
    { question: 'Question text goes here' },
    { 
      question: 'What is Recruitment Process Outsourcing (RPO)? What is Recruitment Process Outsourcing (RPO)? What is Recruitment',
      answer: 'Recruitment Process Outsourcing (RPO) involves outsourcing the entire recruitment process to an external provider like Sourcify. We handle everything according to timelines, compliance support and onboarding, tailored to your business needs.'
    }
  ]

  return (
    <section 
      className="w-full"
      style={{
        backgroundColor: '#f2f2f2',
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
        <div 
          className="mb-12"
          style={{
            marginBottom: '80px',
          }}
        >
          <div 
            className="flex items-center mb-4"
            style={{
              gap: '16px',
              marginBottom: '16px',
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
              FAQs
            </p>
          </div>
          <h2 
            style={{
              fontFamily: 'Roboto, sans-serif',
              fontSize: '48px',
              fontWeight: 700,
              lineHeight: '1.2',
              color: '#0f1115',
            }}
          >
            Frequently Asked Questions
          </h2>
        </div>
        
        <div 
          className="flex flex-col"
          style={{
            gap: '24px',
          }}
        >
          {faqs.map((faq, index) => {
            const isExpanded = expandedIndex === index
            
            return (
              <button
                key={index}
                onClick={() => setExpandedIndex(isExpanded ? -1 : index)}
                className="w-full text-left rounded-[10px] transition-all"
                style={{
                  backgroundColor: isExpanded ? '#2961a9' : '#f9f9f9',
                  border: isExpanded ? 'none' : '1px solid #2e6cbc',
                  padding: '24px',
                  borderRadius: '10px',
                }}
              >
                <div 
                  className="flex items-center justify-between"
                  style={{
                    gap: '24px',
                  }}
                >
                  <span 
                    style={{
                      fontFamily: 'Roboto, sans-serif',
                      fontSize: '18px',
                      fontWeight: 700,
                      lineHeight: '1.5',
                      color: isExpanded ? '#f9f9f9' : '#374151',
                    }}
                  >
                    {faq.question}
                  </span>
                  <div 
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      backgroundColor: isExpanded ? '#2961a9' : '#f9f9f9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {isExpanded ? (
                      <Minus size={20} style={{ color: '#f9f9f9' }} />
                    ) : (
                      <Plus size={20} style={{ color: '#2e6cbc' }} />
                    )}
                  </div>
                </div>
                {isExpanded && faq.answer && (
                  <>
                    <div 
                      style={{
                        height: '1px',
                        backgroundColor: '#F3F4F6',
                        width: '100%',
                        marginTop: '24px',
                        marginBottom: '24px',
                      }}
                    />
                    <p 
                      style={{
                        fontFamily: 'Roboto, sans-serif',
                        fontSize: '16px',
                        fontWeight: 400,
                        lineHeight: '1.5',
                        color: '#f9f9f9',
                        maxWidth: '768px',
                      }}
                    >
                      {faq.answer}
                    </p>
                  </>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
