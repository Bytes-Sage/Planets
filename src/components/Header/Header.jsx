import React from 'react';

export const Header = () => {
  return (
    <div className="mb-4 text-center px-4">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
        Solar System Explorer
      </h1>
      <p className="text-sm sm:text-base text-slate-400">
        Click on planets to learn more
      </p>
    </div>
  );
};