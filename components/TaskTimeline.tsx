
import React from 'react';
import type { LogEntry } from '../types';
import CheckIcon from './icons/CheckIcon';
import HourglassIcon from './icons/HourglassIcon';
import MailIcon from './icons/MailIcon';
import SparklesIcon from './icons/SparklesIcon';

interface TaskTimelineProps {
  logs: LogEntry[];
}

const iconMap: { [key: string]: React.ReactNode } = {
  default: <HourglassIcon className="w-5 h-5 text-gray-400" />,
  success: <CheckIcon className="w-5 h-5 text-green-400" />,
  approval: <MailIcon className="w-5 h-5 text-yellow-400" />,
  ai: <SparklesIcon className="w-5 h-5 text-purple-400" />,
};

const getIcon = (message: string) => {
  if (message.toLowerCase().includes('completed') || message.toLowerCase().includes('sent')) return iconMap.success;
  if (message.toLowerCase().includes('approval')) return iconMap.approval;
  if (message.toLowerCase().includes('llm') || message.toLowerCase().includes('gemini')) return iconMap.ai;
  return iconMap.default;
}

const TaskTimeline: React.FC<TaskTimelineProps> = ({ logs }) => {
  if (logs.length === 0) return null;

  return (
    <div className="w-full bg-gray-800 border border-gray-700 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-gray-300 mb-4">Task Execution Log</h3>
      <ol className="relative border-l border-gray-600">
        {logs.map((log) => (
          <li key={log.id} className="mb-6 ml-6">
            <span className="absolute flex items-center justify-center w-8 h-8 bg-gray-700 rounded-full -left-4 ring-4 ring-gray-800">
              {getIcon(log.message)}
            </span>
            <div className="ml-2">
                <h4 className="flex items-center mb-1 text-base font-semibold text-white">
                {log.message}
                </h4>
                <time className="block mb-2 text-sm font-normal leading-none text-gray-500">
                {log.timestamp}
                </time>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default TaskTimeline;
