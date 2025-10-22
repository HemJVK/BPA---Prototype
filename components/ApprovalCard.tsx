
import React from 'react';
import type { EmailDraft } from '../types';
import CheckIcon from './icons/CheckIcon';

interface ApprovalCardProps {
  draft: EmailDraft;
  onApprove: () => void;
  onReject: () => void;
  isProcessing: boolean;
}

const ApprovalCard: React.FC<ApprovalCardProps> = ({ draft, onApprove, onReject, isProcessing }) => {
  return (
    <div className="w-full bg-gray-800 border border-indigo-500/50 rounded-lg p-6 shadow-lg animate-fade-in">
      <h3 className="text-lg font-semibold text-indigo-300 mb-4">Awaiting Your Approval</h3>
      <div className="bg-gray-900 rounded-md p-4 space-y-4">
        <div className="flex items-center">
          <span className="font-semibold text-gray-400 w-20">To:</span>
          <span className="text-gray-200">{draft.to}</span>
        </div>
        <div className="flex items-center">
          <span className="font-semibold text-gray-400 w-20">Subject:</span>
          <span className="text-gray-200">{draft.subject}</span>
        </div>
        <div className="border-t border-gray-700 my-2"></div>
        <div
            className="text-gray-300 whitespace-pre-wrap prose prose-invert prose-p:my-2"
            dangerouslySetInnerHTML={{ __html: draft.body.replace(/\n/g, '<br />') }}
        />
      </div>
      <div className="mt-6 flex justify-end space-x-4">
        <button
          onClick={onReject}
          disabled={isProcessing}
          className="px-6 py-2 bg-gray-600 text-white rounded-md font-semibold hover:bg-gray-700 disabled:opacity-50 transition-colors"
        >
          Reject
        </button>
        <button
          onClick={onApprove}
          disabled={isProcessing}
          className="px-6 py-2 bg-green-600 text-white rounded-md font-semibold hover:bg-green-700 flex items-center gap-2 disabled:opacity-50 transition-colors"
        >
          <CheckIcon className="w-5 h-5" />
          Approve & Send
        </button>
      </div>
    </div>
  );
};

export default ApprovalCard;
