"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { ReactNode } from "react";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL || "";

if (!convexUrl) {
  console.warn("NEXT_PUBLIC_CONVEX_URL is not set. Run 'npx convex dev' to configure Convex.");
}

const convex = new ConvexReactClient(convexUrl);

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  if (!convexUrl) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Convex Not Configured</h1>
          <p className="text-gray-700 mb-4">
            Please run the following command to set up Convex:
          </p>
          <code className="block bg-gray-100 p-3 rounded mb-4 text-sm">
            npx convex dev
          </code>
          <p className="text-gray-600 text-sm">
            This will create your Convex project and configure the environment variables.
            After running this command, restart your Next.js dev server.
          </p>
        </div>
      </div>
    );
  }
  
  return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}
