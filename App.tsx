import React, { useState, useCallback, useRef } from 'react';
import { TaskStatus } from './types';
import type { LogEntry, EmailDraft } from './types';
import { generateEmailDraft } from './services/geminiService';
import { sendEmail } from './services/gmailService';
import { useGoogleAuth } from './hooks/useGoogleAuth';
import { GOOGLE_CLIENT_ID } from './config';
import PromptInput from './components/PromptInput';
import TaskTimeline from './components/TaskTimeline';
import ApprovalCard from './components/ApprovalCard';
import Auth from './components/Auth';


const App: React.FC = () => {
  const [status, setStatus] = useState<TaskStatus>(TaskStatus.IDLE);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [draft, setDraft] = useState<EmailDraft | null>(null);
  const [error, setError] = useState<string | null>(null);
  const logIdCounter = useRef(0);
  const { isInitialized, isSignedIn, user, getAccessToken, signOut } = useGoogleAuth();


  const addLog = useCallback((message: string, status: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    setLogs(prev => [
      ...prev,
      {
        id: logIdCounter.current++,
        message,
        timestamp: new Date().toLocaleTimeString(),
        status,
      },
    ]);
  }, []);

  const resetState = () => {
    setStatus(TaskStatus.IDLE);
    setLogs([]);
    setDraft(null);
    setError(null);
    logIdCounter.current = 0;
  };

  const runWorkflow = useCallback(async (prompt: string) => {
    resetState();
    setStatus(TaskStatus.PENDING);
    
    addLog('User input received. Sending API request...');
    await new Promise(resolve => setTimeout(resolve, 500));
    addLog('Task created (simulated).');
    await new Promise(resolve => setTimeout(resolve, 500));
    addLog('Agent Activation: Agent service picks up the job (simulated).');
    await new Promise(resolve => setTimeout(resolve, 500));

    setStatus(TaskStatus.DRAFTING);
    addLog('LLM Action: Generating draft using Gemini...');
    try {
      const generatedDraft = await generateEmailDraft(prompt);
      
      setDraft(generatedDraft);
      setStatus(TaskStatus.AWAITING_APPROVAL);
      addLog('Draft generated. Awaiting user approval.', 'warning');

    } catch (e) {
      const err = e as Error;
      setError(err.message);
      setStatus(TaskStatus.ERROR);
      addLog(`Error: ${err.message}`, 'error');
    }
  }, [addLog]);

  const handleApprove = async () => {
    if (!draft) return;

    if (GOOGLE_CLIENT_ID.startsWith('YOUR_GOOGLE_CLIENT_ID')) {
        const configError = "Google Client ID is not configured. Please follow the instructions in `config.ts` to set it up.";
        setError(configError);
        setStatus(TaskStatus.ERROR);
        addLog("Configuration Error: Google Client ID is missing.", 'error');
        return;
    }

    setStatus(TaskStatus.EXECUTING);
    addLog('User approved. Preparing to send email...');

    try {
      addLog('Requesting Google authentication...');
      const accessToken = await getAccessToken();
      addLog('Authentication successful. Sending email via Gmail API...');
      
      await sendEmail(draft, accessToken);

      addLog('Email sent successfully via Gmail API.', 'success');
      setStatus(TaskStatus.COMPLETED);
      addLog('Workflow finished.', 'success');
    } catch (e) {
        const err = e as Error;
        const errorMessage = err.message || 'An unknown error occurred during authentication or email sending.';
        setError(errorMessage);
        setStatus(TaskStatus.ERROR);
        addLog(`Error: ${errorMessage}`, 'error');
    }
  };

  const handleReject = () => {
    setStatus(TaskStatus.REJECTED);
    addLog('User rejected the draft. Workflow terminated.', 'error');
  };
  
  const isLoading = status !== TaskStatus.IDLE && status !== TaskStatus.COMPLETED && status !== TaskStatus.REJECTED && status !== TaskStatus.ERROR;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center p-4 sm:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <header className="relative text-center mb-8">
          <div className="absolute top-0 right-0 z-10">
            <Auth
              isAuthInitialized={isInitialized}
              isSignedIn={isSignedIn}
              user={user}
              onSignIn={getAccessToken}
              onSignOut={signOut}
            />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
            Agentic Process Automation
          </h1>
          <p className="mt-4 text-lg text-gray-400">
            An AI agent that drafts communications, awaits human approval, and executes the task.
          </p>
        </header>

        <main className="space-y-8">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 shadow-2xl">
              <PromptInput onSubmit={runWorkflow} isLoading={isLoading} />
          </div>

          {logs.length > 0 && <TaskTimeline logs={logs} />}

          {status === TaskStatus.AWAITING_APPROVAL && draft && (
            <ApprovalCard draft={draft} onApprove={handleApprove} onReject={handleReject} isProcessing={status === TaskStatus.EXECUTING} />
          )}

          {status === TaskStatus.COMPLETED && (
            <div className="text-center p-6 bg-green-900/50 border border-green-700 rounded-lg">
              <h3 className="text-xl font-semibold text-green-300">Workflow Completed Successfully!</h3>
            </div>
          )}

          {status === TaskStatus.REJECTED && (
             <div className="text-center p-6 bg-red-900/50 border border-red-700 rounded-lg">
              <h3 className="text-xl font-semibold text-red-300">Workflow Rejected by User.</h3>
            </div>
          )}

           {status === TaskStatus.ERROR && error && (
             <div className="text-center p-6 bg-red-900/50 border border-red-700 rounded-lg">
              <h3 className="text-xl font-semibold text-red-300">An Error Occurred</h3>
              <p className="text-red-400 mt-2">{error}</p>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default App;
