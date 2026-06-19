import "../index.css"; // to load tailwind
import React, { useState, type Dispatch, type SetStateAction } from 'react';

interface ButtonProps {
  count: number;
  setCount: Dispatch<SetStateAction<number>>;
}

const Button: React.FC<ButtonProps> = ({ count, setCount }) => {

  const [remoteCount, setRemoteCount] = useState(count);

  return (
    <div className="flex flex-col gap-y-1">
      <button 
      onClick={() => setCount(prev => prev+1)}
      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded"
    >
      Remote app 2: host value is {count}
    </button>
    <button 
      onClick={() => setRemoteCount(prev => prev+1)}
      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded"
    >
      Remote app 2: my count is {remoteCount}
    </button>
    </div>
    
  );
};

export default Button;