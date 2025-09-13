"use client";
import React, { useState } from 'react'



function Faqs() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs = [
    {
      title: "What is your return policy?",
      details: "You can return any item within 30 days of purchase for a full refund. The item must be in its original condition."
    },
    {
      title: "How long does shipping take?",
      details: "Shipping typically takes 5-7 business days, but expedited shipping options are available at checkout."
    },
    {
      title: "Do you offer international shipping?",
      details: "Yes, we ship to over 50 countries worldwide. Shipping fees and delivery times may vary depending on the destination."
    },
    {
      title: "Can I track my order?",
      details: "Yes, once your order has shipped, you will receive a tracking number via email to track your package."
    },
    {
      title: "What payment methods do you accept?",
      details: "We accept all major credit cards, PayPal, and Apple Pay."
    }
  ];

  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div>
      <div className="container max-w-7xl mx-auto">
        <div className="mt-10 sm:mt-20">
          <div className="bg-white rounded-xl border border-gray-300">
            {faqs.map((item, index) => (
              <div key={index} className={`border-b border-gray-300 ${index === faqs.length - 1 ? 'last:border-0' : ''}`}>
                <div
                  className="p-7 bg-transparent flex items-center justify-between cursor-pointer rounded-3"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="text-black-600 font-medium medium-base">{item.title}</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${activeIndex === index ? 'rotate-180' : ''}`}
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path
                      fillRule="evenodd"
                      d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                    />
                  </svg>
                </div>
                {activeIndex === index && (
                  <div className="bg-transparent px-7 pb-7">
                    <div className="text-black-600 font-normal text-sm">{item.details}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Faqs;
