import React, { useState } from 'react';

const faqs = [
  {
    question: 'What is the Learnfree ?',
    answer: `The Learnfree is an initiative taken by Learnfree, where we offer 1000+ free online courses in cutting-edge technologies and have successfully enrolled a whopping 5 Million+ learners across all domains. Learnfree covers courses on Data Science, Machine Learning, Artificial Intelligence, Cloud Computing, Software Development, Sales and Business Development, Digital Marketing, Big Data, and many more.`,
  },
  {
    question: 'Why should I choose Great Learning Academy for free courses with certificates ?',
    answer: `Great Learning Academy is an excellent choice for free courses with certificates because of the high quality of the learning content. The courses are well-crafted, offer a great learning experience, and are interactive and engaging, making them ideal for learners in identifying what works best for their career goals.`,
  },
  {
    question: 'How many free courses can I enroll in at the same time?',
    answer: `You can simultaneously enroll in multiple courses at Learnfree.`,
  },
  {
    question: 'How can I enroll in these free online courses?',
    answer: `You can click on the “Sign Up” button at the top-right of the page and register with your email address, or you can sign up using your Google Account.`,
  },
  {
    question: 'What are the most popular free courses offered by Learnfree ?',
    answer: (
      <>
        Learnfree focuses on in-demand concepts and skills, where learners can develop industry-relevant knowledge in their chosen sector. It provides a wide range of courses in prestigious fields, assisting learners across the globe in achieving their professional goals.
        <p className="mt-2">Some of the most popular free courses offered by Learnfree that are in high demand today include:</p>
        <ul className="list-disc list-inside mt-1">
          <li>Free Data Science Courses</li>
          <li>Free Artificial Intelligence Courses</li>
          <li>Free Software Courses</li>
          <li>Free Cloud Computing Courses</li>
        </ul>
      </>
    ),
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="py-10 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold">Frequently Asked Questions</h1>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-300 rounded shadow-sm">
              <button
                onClick={() => toggle(index)}
                className={`w-full text-left px-4 py-3 font-medium text-gray-800 flex justify-between items-center ${
                  openIndex === index ? 'bg-orange-100' : 'bg-gray-100'
                }`}
              >
                {faq.question}
                <span>{openIndex === index ? '-' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="px-4 py-3 text-gray-700 bg-white transition-all duration-300">
                  {typeof faq.answer === 'string' ? <p>{faq.answer}</p> : faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
