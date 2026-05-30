import { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Issue Tracker
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Production-ready Issue Management
          </p>
        </div>
        <div className="bg-white dark:bg-gray-900 py-8 px-6 shadow rounded-lg sm:px-10">
          {children}
        </div>
      </div>
    </div>
  );
}
