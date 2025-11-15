import React, { useRef } from "react";
// Fix: Use ReputationData type as SocialMediaPost is not exported from types.
import type { ReputationData } from "../types";
// import { MOCK_DATA } from "../services/dataProcessor"; // MOCK_DATA is not exported, commenting out.
import { UploadIcon, DocumentIcon } from "./icons";
import Button from "./ui/button";

interface DataLoaderProps {
  // Fix: Use ReputationData type.
  onDataLoaded: (data: ReputationData[]) => void;
  onDataError: (error: string) => void;
}

const DataLoader: React.FC<DataLoaderProps> = ({ onDataLoaded, onDataError }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const data = JSON.parse(text);

        // ✅ Updated validation to match Firestore schema
        // Fix: Update validation to match ReputationData interface properties.
        if (
          !Array.isArray(data) ||
          data.some((item) => !item.sentiment || !item.rank || !item.domain)
        ) {
          throw new Error(
            "Invalid JSON structure. Expected an array of objects with sentiment, rank, and domain keys."
          );
        }

        onDataLoaded(data);
      } catch (error) {
        if (error instanceof Error) {
          onDataError(`Failed to parse JSON file: ${error.message}`);
        } else {
          onDataError("An unknown error occurred while parsing the file.");
        }
      }
    };

    reader.onerror = () => {
      onDataError("Failed to read the file.");
    };

    reader.readAsText(file);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  /* Fix: Commenting out sample data functionality as MOCK_DATA is not defined.
  const handleLoadSampleData = () => {
    onDataLoaded(MOCK_DATA);
  };
  */

  return (
    <div className="bg-card p-4 sm:p-6 rounded-lg border">
      <h2 className="text-lg font-semibold text-card-foreground">Load Data</h2>
      <p className="text-sm text-muted-foreground mt-1">
        Upload a JSON file or use sample data to populate the dashboard.
      </p>
      <div className="mt-4 flex flex-col sm:flex-row gap-3">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".json"
          className="hidden"
        />
        <Button
          onClick={handleUploadClick}
          className="flex-1"
        >
          <UploadIcon className="h-5 w-5 mr-2" />
          Upload JSON File
        </Button>
        {/* Fix: Commenting out sample data button.
        <button
          onClick={handleLoadSampleData}
          className="flex-1 inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md text-foreground border border-border bg-secondary hover:bg-muted transition-colors"
        >
          <DocumentIcon className="h-5 w-5 mr-2" />
          Load Sample Data
        </button>
        */}
      </div>
    </div>
  );
};

export default DataLoader;