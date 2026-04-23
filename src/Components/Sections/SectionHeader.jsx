import React from 'react';

const SectionHeader = ({ eyebrow, title, description }) => {
  return (
    <div className="text-center mb-12 md:mb-16">
      <span className="text-[#c9a84c] text-xs font-semibold tracking-wider uppercase">
        {eyebrow}
      </span>
      <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#0a1628] mt-2 mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-gray-500 max-w-lg mx-auto">{description}</p>
      )}
      <div className="w-12 h-0.5 bg-[#c9a84c] rounded-full mx-auto mt-5"></div>
    </div>
  );
};

export default SectionHeader;