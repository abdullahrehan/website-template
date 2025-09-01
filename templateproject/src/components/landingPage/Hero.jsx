import Link from 'next/link';
import React from 'react';

// You can replace this with your actual image import
const heroImage = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop';

function Hero() {
    return (
        // Main section container
        <section className="cotainer bg-gray-100" style={{ height: `calc(100vh - 4rem)` }}>
            <div className=" mx-auto flex flex-col md:flex-row items-center h-full px-6 py-12">
                
                {/* Left Column: Content */}
                <div className="md:w-1/2 flex flex-col justify-center items-start text-center md:text-left mb-10 md:mb-0">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight mb-4">
                        Build Your Next Idea Faster
                    </h1>
                    <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                        Our platform provides the tools and resources you need to turn your vision into a reality. Focus on your product, we'll handle the rest.
                    </p>
                    <Link href="/login" className="bg-blue-500 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-600 transition duration-300 ease-in-out transform hover:scale-105">
                        Get Started
                    </Link>
                </div>

                {/* Right Column: Image */}
                <div className="md:w-1/2 flex justify-center items-center">
                    <img src={heroImage} alt="A team collaborating on a project" className="rounded-lg shadow-2xl w-full max-w-md"/>
                </div>

            </div>
        </section>
    );
}

export default Hero;