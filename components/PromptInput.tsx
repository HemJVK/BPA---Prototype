
import React, { useState } from 'react';

interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  isLoading: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ onSubmit, isLoading }) => {
  const [prompt, setPrompt] = useState('Draft a mail to xyz@gmail.com on updating their Jira Status for PROJ-1234');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onSubmit(prompt);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={isLoading}
          rows={2}
          className="w-full p-4 pr-32 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-gray-200 placeholder-gray-500 disabled:opacity-50"
          placeholder="Enter a task, e.g., 'Draft an email to the team about the new update...'"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="absolute top-1/2 right-4 transform -translate-y-1/2 px-6 py-2 bg-indigo-600 text-white rounded-md font-semibold hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Processing...' : 'Execute'}
        </button>
      </div>
    </form>
  );
};

export default PromptInput;
