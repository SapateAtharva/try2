
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from './ui/card';
import Button from './ui/button';

interface ErrorCardProps {
  error: string;
  onRetry: () => void;
}

const ErrorCard: React.FC<ErrorCardProps> = ({ error, onRetry }) => {
  const isPermissionError = error.includes("permission denied");

  return (
    <Card className="bg-destructive/10 border-destructive text-destructive-foreground">
      <CardHeader>
        <CardTitle>Error Loading Data</CardTitle>
        <CardDescription className="text-destructive/90">
          There was a problem fetching data from the database.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-sm p-4 bg-destructive/10 rounded-md">
           <p className="font-semibold">Details:</p>
           <p>{error}</p>
           {isPermissionError && (
              <p className="mt-2 font-semibold">
                This looks like a Firestore permissions issue. Please ensure your Firestore security rules allow read access to the 'db', 'db2', and 'no_of_post_found' collections.
              </p>
           )}
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="secondary" onClick={onRetry}>
          Retry
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ErrorCard;
