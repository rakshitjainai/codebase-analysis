import React from "react";
import GlobalFAQ from "../global/GlobalFAQ";

// FAQ data
const FAQ_DATA = [
  {
    id: 1,
    question: "What are digital credentials?",
    answer: "Digital credentials are like digital versions of certificates or documents that prove your qualifications or achievements. They are easy to share and can be quickly verified for authenticity. This makes them valuable for both the person who earns them and the people who need to verify their qualifications."
  },
  {
    id: 2,
    question: "What is a digital badge?",
    answer: "A digital badge is an indicator of accomplishment or skill that can be displayed, accessed, and verified online. Digital badges can be earned in various learning environments, such as online courses, training programs, certifications, etc. Digital badges are a highly tangible form of digital credential that shows proof of some kind of qualification, completion, clearance, or competence². Digital badges can help learners showcase their achievements and skills to potential employers, educators, or peers."
  },
  {
    id: 3,
    question: "What are open badges?",
    answer: "Open Badges are a type of digital badge that is verifiable, portable, and packed with information about skills and achievements. They can be used to display and verify certifications, achievements and awards. Unlike regular digital badges that are just images, Open Badges are compliant with a standard that allows them to have important metadata linked to them in a hidden format. This metadata can be verified by anyone who views the badge to check its authenticity and validity."
  },
  {
    id: 4,
    question: "Can I add my logo to a digital badge?",
    answer: "Yes, you can add your logo to a digital badge. Certopus allows you to customize your badges with your own branding and design. You can upload your logo and choose from different shapes, colors and fonts to create a unique and professional badge. You can also preview your badge before issuing it to your recipients."
  },
  {
    id: 5,
    question: "What are LinkedIn badges?",
    answer: "LinkedIn badges are digital credentials that you can display on LinkedIn profile to showcase skills, achievements and qualifications. LinkedIn badges help you stand out from the crowd and attract more opportunities on the world's largest professional network. Certopus issued credentials are easily shareable on LinkedIn and other social media platforms."
  },
  {
    id: 6,
    question: "How to create digital badges?",
    answer: "To create digital badges, you need a platform that allows you to design, issue and manage your badges. Certopus is one of the best platforms for creating digital badges. It is easy to use, secure and compatible with various standards and platforms. You can sign up for a free account on certopus.com and start creating your own badges in minutes."
  },
  {
    id: 7,
    question: "Where can I find badge templates?",
    answer: "You can find a wide range of professionally designed badge templates on Certopus. Certopus offers a variety of templates for different categories, such as education, business, sports, arts and more. You can browse through the templates and choose the one that suits your needs. You can also customize the templates with your own logo, colors and fonts. Alternatively, you can create your own badge from scratch using the badge designer tool on Certopus."
  }
];

function Faq() {
  return (
    <div className="bg-white">
      <GlobalFAQ faqs={FAQ_DATA} title="Frequently Asked Questions" />
    </div>
  );
}

export default Faq;