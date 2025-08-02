import React from "react";
import useCourses from '../../hooks/useCourses';

const teamMembers = [

  {
    name: "Subha Dutta",
    title: "Founder & CEO",
    image:
      "https://image.cdn2.seaart.me/temp-convert-webp/png/2023-10-31/21412690989680645/05ed41fc9067a22cf9cfac7da52c78e22c7f3bab_low.webp",
    linkedin: "#",
    email: "#",
    github: "#",
  },
  {
    name: "Dibyendu Pramanik",
    title: "Head Of Trainer",
    image:
      "https://imgv3.fotor.com/images/gallery/anime-male-avatar-with-a-pair-of-glasses-made-in-fotor-ai-anime-avatar-creator_2023-06-25-054224_ybzr.jpg",
    linkedin: "#",
    email: "#",
    github: "#",
  },
  {
    name: "Riya Sen",
    title: "Marketing Lead",
    image: "https://api.dicebear.com/7.x/adventurer-neutral/svg?seed=Riya",
    linkedin: "#",
    email: "#",
    github: "#",
  },
  {
    name: "Ankit Sharma",
    title: "Full Stack Developer",
    image: "https://api.dicebear.com/7.x/adventurer/svg?seed=Ankit",
    linkedin: "#",
    email: "#",
    github: "#",
  },
  {
    name: "Priya Gupta",
    title: "UI/UX Designer",
    image: "https://api.dicebear.com/7.x/adventurer-neutral/svg?seed=Priya",
    linkedin: "#",
    email: "#",
    github: "#",
  },
  {
    name: "Raj Patel",
    title: "DevOps Engineer",
    image: "https://api.dicebear.com/7.x/adventurer/svg?seed=Raj",
    linkedin: "#",
    email: "#",
    github: "#",
  },
];

const Team = () => {
      const { backgroundImage, title, breadcrumbs } = useCourses();
  return (

    <>
     <header
            className="relative flex items-center justify-center h-[40vh] bg-cover bg-center text-center text-white"
            style={{ backgroundImage }}
          >
            {/* Overlay */}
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
                        <li className="mx-2" aria-hidden="true">
                          /
                        </li>
                      )}
                    </React.Fragment>
                  ))}
                </ol>
              </nav>
            </div>
          </header>
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center text-orange-500 mb-16">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {teamMembers.map((member, i) => (
            <div
              key={i}
              className="group bg-gray-100 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-2 hover:scale-[1.03] cursor-pointer hover:bg-[#fb873f]"
            >
              <div className="flex justify-center pt-8">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-64 w-48 rounded-lg object-cover shadow-md"
                />
              </div>

              <div className="flex justify-center -mt-8">
                <div className="flex space-x-4 bg-white rounded-full px-5 py-2 shadow-md group-hover:bg-[#e8772f] transition-colors duration-300">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0A66C2] group-hover:text-white text-lg"
                    aria-label="LinkedIn"
                  >
                    <i className="fab fa-linkedin"></i>
                  </a>
                  <a
                    href={member.email}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D44638] group-hover:text-white text-lg"
                    aria-label="Email"
                  >
                    <i className="fa fa-envelope"></i>
                  </a>
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-800 group-hover:text-white text-lg"
                    aria-label="GitHub"
                  >
                    <i className="fab fa-github"></i>
                  </a>
                </div>
              </div>

              <div className="text-center py-6 px-6">
                <h5 className="text-xl font-semibold mb-1 text-gray-900 group-hover:text-white transition-colors duration-300">
                  {member.name}
                </h5>
                <p className="text-gray-600 group-hover:text-white text-sm transition-colors duration-300">
                  {member.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
};

export default Team;
