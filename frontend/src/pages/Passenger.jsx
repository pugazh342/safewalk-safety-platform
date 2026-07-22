import React from 'react';
import LiveMap from '../components/LiveMap';

const Passenger = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            SafeWalk <span className="text-blue-600">Passenger View</span>
          </h1>
          <p className="text-gray-500">Waiting for volunteer location data...</p>
        </div>
        <LiveMap />
      </div>
    </div>
  );
};

export default Passenger;