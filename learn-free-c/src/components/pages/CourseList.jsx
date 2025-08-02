
// eslint-disable-next-line no-unused-vars
import React from 'react';
import useCourses from '../../hooks/useCourses';

import Courses from '../Home/Courses';

const CourseList = () => {
  const { backgroundImage, title, breadcrumbs } = useCourses();

  return (
    <>
    <header
      className="relative flex items-center justify-center h-[40vh] bg-cover bg-center text-center text-white"
      style={{ backgroundImage }}
    >
      {/* Dark Blue Overlay */}
      <div className="absolute inset-0 bg-[#1a1d3a] opacity-80"></div>

      {/* Content */}
      <div className="relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-2">{title}</h1>

        {/* Breadcrumb Navigation */}
        <nav aria-label="breadcrumb">
          <ol className="flex items-center justify-center text-base">
            {breadcrumbs.map((crumb, index) => (
              <React.Fragment key={index}>
                {crumb.href ? (
                  <li>
                    <a href={crumb.href} className="hover:underline">
                      {crumb.name}
                    </a>
                  </li>
                ) : (
                  <li className="text-gray-300" aria-current="page">
                    {crumb.name}
                  </li>
                )}
                {index < breadcrumbs.length - 1 && (
                  <li className="mx-2" aria-hidden="true">/</li>
                )}
              </React.Fragment>
            ))}
          </ol>
        </nav>
      </div>
     
    </header>
     <Courses/>
    </>
  );
};

export default CourseList;
