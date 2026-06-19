import "../index.css"; // to load tailwind
import React from 'react';

const Div: React.FC = () => {
  return (
    <div className="bg-stone-600 shadow-md">
      Remote app 1: using host styles and <span className="text-2xl text-red-200">overriden styles</span>
    </div>
  );
};

export default Div;