import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { Editor } from "./Editor";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Toaster />
      <Authenticated>
        <Editor />
      </Authenticated>
      <Unauthenticated>
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-md mx-auto">
            <div className="flex flex-col gap-8">
              <div className="text-center">
                <h1 className="text-5xl font-bold text-gray-900 mb-4">
                  Collaborative Editor
                </h1>
                <p className="text-xl text-gray-600">Sign in to get started</p>
              </div>
              <SignInForm />
            </div>
          </div>
        </div>
      </Unauthenticated>
    </div>
  );
}
