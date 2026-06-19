import { lazy, Suspense, useState } from 'react';

const RemoteDiv = lazy(() => import('remote_app/Div'));
const RemoteButton = lazy(() => import('remote_app/Button'));

const LoadingSpinner = () => (
  <div className="flex justify-center p-4">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
  </div>
);


function App() {

  const [count, setCount] = useState(0);

  return (
    <div className="p-4 gap-y-2">
      <button onClick={() => setCount(prev => prev - 1)}>Host app: press me to decrement ({count})</button>

      <div className="space-y-1 my-2">
        <Suspense fallback={<LoadingSpinner />}>
          <RemoteDiv />
        </Suspense>

        <Suspense fallback={<LoadingSpinner />}>
          <RemoteButton count={count} setCount={setCount} />
        </Suspense>
      </div>
    </div>
  )
}

export default App
