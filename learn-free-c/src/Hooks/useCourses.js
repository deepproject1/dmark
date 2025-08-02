// // useHeaderConfig.js
// const useCourses = () => {
//   return {
//     backgroundImage: "url('https://i.ibb.co/mg4y2GD/carousel-1.jpg')",
//     title: "Courses",
//     breadcrumbs: [
//       { name: "Home", href: "/" },
//       { name: "Courses", href: null }, // null means current page
//     ],
//   };
// };

// export default useCourses;

import { use } from 'react';
import { useLocation } from 'react-router-dom';

const useCourses = () => {
  const { pathname } = useLocation();

  if (pathname === '/about') {
    return {
      backgroundImage: "url('https://i.ibb.co/B29KgWwb/carousel-2.jpg')",
      title: "About Us",
      breadcrumbs: [
        { name: "Home", href: "/" },
        { name: "About Us", href: null },
      ],
    };
  }

  if (pathname === '/courses') {
    return {
      backgroundImage: "url('https://i.ibb.co/mg4y2GD/carousel-1.jpg')",
      title: "Courses",
      breadcrumbs: [
        { name: "Home", href: "/" },
        { name: "Courses", href: null },
      ],
    };
  }
  if (pathname === '/contact') {
    return {
      backgroundImage: "url('https://i.ibb.co/mg4y2GD/carousel-1.jpg')",
      title: "Contact",
      breadcrumbs: [
        { name: "Home", href: "/" },
        { name: "Contact", href: null },
      ],
    };
  }
  if (pathname === '/team') {
    return {
      backgroundImage: "url('https://i.ibb.co/mg4y2GD/carousel-1.jpg')",
      title: "Our Team",
      breadcrumbs: [
        { name: "Home", href: "/" },
        { name: "team", href: null },
      ],
    };
  }
  if (pathname === '/testimonial') {
    return {
      backgroundImage: "url('https://i.ibb.co/mg4y2GD/carousel-1.jpg')",
      title:"Testimonial",
      breadcrumbs: [
        { name: "Home", href: "/" },
        { name: "testimonial", href: null },
      ],
    };
  }
  if (pathname === '/privacy-policy') {
    return {
      backgroundImage: "url('https://i.ibb.co/mg4y2GD/carousel-1.jpg')",
      title:"Privacy Policy",
      breadcrumbs: [
        { name: "Home", href: "/" },
        { name: "privacy policy", href: null },
      ],
    };
  }
  if (pathname === '/terms&condition') {
    return {
      backgroundImage: "url('https://i.ibb.co/mg4y2GD/carousel-1.jpg')",
      title:"Terms & Conditions",
      breadcrumbs: [
        { name: "Home", href: "/" },
        { name: "terms&conditions", href: null },
      ],
    };
  }
  if (pathname === '/FAQs') {
    return {
      backgroundImage: "url('https://i.ibb.co/mg4y2GD/carousel-1.jpg')",
      title:"FAQs",
      breadcrumbs: [
        { name: "Home", href: "/" },
        { name: "faqs", href: null },
      ],
    };
  }
  if (pathname === '/refund-policy') {
    return {
      backgroundImage: "url('https://i.ibb.co/mg4y2GD/carousel-1.jpg')",
      title:"Refund Policy",
      breadcrumbs: [
        { name: "Home", href: "/" },
        { name: "refund policy", href: null },
      ],
    };
  }

  // Default fallback
  return {
    backgroundImage: "url('https://i.ibb.co/mg4y2GD/carousel-1.jpg')",
    title: "Learnfree",
    breadcrumbs: [{ name: "Home", href: "/" }],
  };
};

export default useCourses;
