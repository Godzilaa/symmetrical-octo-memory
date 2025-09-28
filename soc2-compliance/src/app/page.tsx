'use client';

import { useState } from 'react';
import FileUpload from '@/components/FileUpload';
import ChatWindow from '@/components/ChatWindow';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'upload' | 'chat'>('upload');

  const handleFilesUploaded = (files: File[]) => {
    console.log('Files uploaded:', files);
    // Automatically switch to chat after files are uploaded
    setActiveTab('chat');
  };

  const handleSendMessage = (message: string) => {
    console.log('Message sent:', message);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                Compliance Copilot
              </h1>
            </div>
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab('upload')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'upload'
                    ? 'bg-white text-gray-900 shadow'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Upload
              </button>
              <button
                onClick={() => setActiveTab('chat')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'chat'
                    ? 'bg-white text-gray-900 shadow'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Chat
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 min-h-[600px]">
          {activeTab === 'upload' ? (
            <FileUpload onFilesUploaded={handleFilesUploaded} />
          ) : (
            <div className="h-[600px]">
              <ChatWindow onSendMessage={handleSendMessage} />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-gray-500">
            Compliance Copilot - Your AI-powered compliance assistant
          </p>
        </div>
      </footer>
    </div>
  );
}
