"use client"; // This directive tells Next.js this component runs in the browser, allowing event listeners like onSubmit

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName ] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const router = useRouter();

  // This function runs when the user clicks the "Register" button
  async function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault(); // Prevent the default form submission page reload

    // Send the POST request to your API route
    const response = await fetch("/api/register-api", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name}),
    });

    // Parse the JSON response returned by NextResponse.json() in your API
    const data = await response.json();

    if (response.ok) {
      setStatusMessage(data.message); // Success message
      setTimeout(() => router.push("/login"), 1000 )
    } else {
      setStatusMessage(data.error); // Error message
    }
  }

  return (
        <div className="flex flex-1 items-center justify-center min-h-screen bg-zinc-50 dark:bg-black font-sans">
            <div className="w-full max-w-md p-8 bg-white dark:bg-zinc-900 rounded-xl shadow-md border border-zinc-200 dark:border-zinc-800">
                <h1 className="text-3xl font-bold mb-6">Create an Account</h1>

                <div className="w-full max-w-sm p-6 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-sm">
                    
                    {/* Form triggers handleSubmit on submission */}
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input 
                        type="text" 
                        placeholder="Name" 
                        value={name}
                        onChange={(e) => setName(e.target.value)} // Update state on typing
                        required
                        className="p-2 border rounded border-zinc-300 dark:border-zinc-700 bg-transparent text-black dark:text-white"
                    />
                    <input 
                        type="email" 
                        placeholder="Email Address" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)} // Update state on typing
                        required
                        className="p-2 border rounded border-zinc-300 dark:border-zinc-700 bg-transparent text-black dark:text-white"
                    />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} // Update state on typing
                        required
                        className="p-2 border rounded border-zinc-300 dark:border-zinc-700 bg-transparent text-black dark:text-white"
                    />
                    <button type="submit" className="w-full py-2 mt-2 bg-blue-600 text-white rounded font-medium hover:bg-blue-700 transition-colors">
                        Register
                    </button>
                    </form>

                    {/* Display success or error messages from the API */}
                    {statusMessage && (
                    <p className="mt-4 text-center text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {statusMessage}
                    </p>
                    )}
                </div>
            </div>
        </div>
  );
}