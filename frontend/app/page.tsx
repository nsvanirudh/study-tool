'use client';

import { useState, useEffect } from 'react';
import FileUpload from '../components/FileUpload';
import { fetchGraph } from '../lib/api';

export default function Home() {
  const [graphData, setGraphData] = useState(null);

  useEffect(() => {
    fetchGraph().then(setGraphData).catch(console.error);
  }, []);

  const handleUploadComplete = (data: any) => {
    console.log('Upload complete:', data);
    // Ideally, re-fetch graph or update state
    fetchGraph().then(setGraphData).catch(console.error);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold mb-8">Project Isaac</h1>
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          ML Research Assistant
        </p>
      </div>

      <div className="w-full max-w-2xl mb-12">
        <FileUpload onUploadComplete={handleUploadComplete} />
      </div>

      <div className="flex-1 w-full border rounded-lg bg-white/50 min-h-[500px] flex items-center justify-center">
        {graphData ? (
          <p>Graph Data Loaded: {JSON.stringify(graphData)}</p>
        ) : (
          <p>Loading Graph...</p>
        )}
      </div>
    </main>
  );
}
