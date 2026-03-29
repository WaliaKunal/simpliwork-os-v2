
"use client";

import Link from "next/link";

export function Deals() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <div className="w-full max-w-4xl p-8 space-y-6 bg-white rounded-lg shadow-md">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">Deals</h1>
                <Link href="/deals/new" className="px-4 py-2 font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    New Deal
                </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Placeholder for deals list */}
                <div className="p-4 bg-gray-200 rounded-lg">
                    <h2 className="text-lg font-bold text-gray-900">Deal 1</h2>
                    <p className="mt-2 text-gray-700">This is a placeholder for a deal.</p>
                </div>
                <div className="p-4 bg-gray-200 rounded-lg">
                    <h2 className="text-lg font-bold text-gray-900">Deal 2</h2>
                    <p className="mt-2 text-gray-700">This is a placeholder for a deal.</p>
                </div>
                <div className="p-4 bg-gray-200 rounded-lg">
                    <h2 className="text-lg font-bold text-gray-900">Deal 3</h2>
                    <p className="mt-2 text-gray-700">This is a placeholder for a deal.</p>
                </div>
            </div>
        </div>
    </div>
  );
}
