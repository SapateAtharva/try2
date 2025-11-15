
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import Label from './ui/label';
import Input from './ui/input';
import Select from './ui/select';
import Button from './ui/button';
import { Loader2 } from './icons';

interface FormData {
  person: string;
  topic: string;
  keyword: string;
  region: string;
}

interface QueryFormProps {
  onFormSubmit: (formData: FormData) => Promise<void>;
}

const QueryForm: React.FC<QueryFormProps> = ({ onFormSubmit }) => {
  const [formData, setFormData] = useState<FormData>({
    person: '',
    topic: '',
    keyword: '',
    region: 'us',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await onFormSubmit(formData);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Create New Impact Assessment</CardTitle>
        <CardDescription>
          Enter the details below to start a new assessment. The system will gather mentions and populate the dashboard.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="person">Person</Label>
            <Input 
              id="person" 
              placeholder="e.g., CEO Name, Public Figure" 
              value={formData.person}
              onChange={handleChange}
              required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="topic">Topic</Label>
            <Input 
              id="topic" 
              placeholder="e.g., Product Launch, Brand Campaign" 
              value={formData.topic}
              onChange={handleChange}
              required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="keyword">Keyword</Label>
            <Input 
              id="keyword" 
              placeholder="e.g., innovation, sustainability, customer service"
              value={formData.keyword}
              onChange={handleChange}
              required
            />
             <p className="text-xs text-muted-foreground">The primary keyword for tracking.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="region">Region</Label>
            <Select id="region" value={formData.region} onChange={handleChange}>
              <option value="us">United States</option>
              <option value="gb">United Kingdom</option>
              <option value="ca">Canada</option>
              <option value="au">Australia</option>
              <option value="in">India</option>
              <option value="any">Any</option>
            </Select>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col items-start">
          {error && <p className="text-sm text-destructive mb-4">{error}</p>}
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isSubmitting ? 'Assessing...' : 'Start Assessment'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default QueryForm;