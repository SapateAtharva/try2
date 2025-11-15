import React from 'react';
import { AlertTriangleIcon } from './icons';

interface WarningBannerProps {
  message: string;
}

const WarningBanner: React.FC<WarningBannerProps> = ({ message }) => {
  return (
    <div className="bg-amber-100 border-l-4 border-amber-500 text-amber-900 p-4 rounded-md mb-6 shadow-md" role="alert">
      <div className="flex">
        <div className="py-1">
          <AlertTriangleIcon className="h-6 w-6 text-amber-500 mr-4" />
        </div>
        <div>
          <p className="font-bold">Configuration Needed</p>
          <p className="text-sm">{message}</p>
        </div>
      </div>
    </div>
  );
};

export default WarningBanner;