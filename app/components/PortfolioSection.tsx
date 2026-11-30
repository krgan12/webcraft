// 'use client'

// import React from 'react'

// // Same CODE pasted here to add to home section

// // List of Completed Projects

'use client'

import React from 'react'

// List of Completed Projects
const projects = [
  {
    type: 'ChatGPT Clone',
    image: 'chatgpt.png',
    description: 'ChatGPT clone site that behaves and responds like the original.',
    link: 'https://chatgpt-clone-coral-chi.vercel.app/',
  },
  // {
  //   type: 'Sheridan College Bank App',
  //   image: 'bank.png',
  //   description: 'Enterprise application for Sheridan banking. Focused primarily on back-end.',
  //   link: 'https://bankofsheridan1.azurewebsites.net/',
  // },
  {
    type: 'Junk Removal Site',
    image: 'junk-removal-image.png',
    // description: 'JunkBGone is a responsive junk removal service website designed to connect customers with professional waste removal solutions across the Greater Oakville area. It features a modern, user-friendly interface showcasing available services, service areas, company information, and an integrated contact form that allows customers to conveniently request free quotes for residential and commercial junk removal.'
    description: 'A responsive junk removal website connecting customers with professional residential and commercial junk removal services. Features include service listings, service areas, company information, and a contact form for requesting free quotes.',
    link: 'https://junk-removal-site2.vercel.app/'
  },
  {
    type: 'Tulos E-commerce site',
    image: 'tulos.png',
    description: 'A full-stack e-commerce website designed for Tulos, a business client',
    link: 'https://tulos-v.vercel.app/',
  },
]

export default function PortfolioSection() {
  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col items-center justify-center py-12 px-4 md:px-8">
      {/* Page Title */}
      <h1 className="font-bold text-4xl md:text-5xl text-gray-900 mb-4 tracking-tight text-center">
        Our Recent Work
      </h1>

      {/* Page Description */}
      <p className="text-lg md:text-xl text-gray-500 mb-12 text-center max-w-2xl">
        Take a look at some of the websites we've created for our clients
      </p>

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, id) => (
          <div
            key={id}
            className="group relative flex flex-col rounded-xl shadow-sm border border-gray-200 bg-white overflow-hidden transition-transform hover:scale-[1.02] hover:shadow-md cursor-pointer duration-200 min-h-[420px] w-[320px] mx-auto"
          >
            {/* Image Section */}
            <div className="relative flex items-center justify-center bg-black h-48 md:h-56 border-b border-gray-200 overflow-hidden">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.type}
                  className="object-contain h-32 md:h-40 max-w-full rounded-md shadow-sm"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}

              {/* Shine effect */}
              <span className="shine-effect pointer-events-none" />
            </div>

            {/* Description Section */}
            <div className="flex-1 p-8 flex flex-col justify-between">
              <p className="text-gray-600 mb-4 font-bold">{project.type}</p>
              <p className="text-gray-600 mb-4 text-base">{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-gray-700 font-medium hover:underline group"
              >
                View Project
                <span className="ml-1 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Shining animation styles */}
      <style jsx>{`
        .shine-effect {
          position: absolute;
          top: 0;
          left: -100%;
          width: 200%;
          height: 100%;
          background: linear-gradient(
            120deg,
            rgba(255, 255, 255, 0) 30%,
            rgba(255, 255, 255, 0.6) 50%,
            rgba(255, 255, 255, 0) 70%
          );
          transform: skewX(-25deg);

          /* HIDE by default */
          opacity: 0;
        }

        /* On hover: reveal + animate */
        .group:hover .shine-effect {
          opacity: 1;
          animation: shine 0.8s ease-in-out forwards;
        }

        @keyframes shine {
          0% {
            left: -100%;
          }
          100% {
            left: 100%;
          }
        }
      `}</style>
    </div>
  )
}
