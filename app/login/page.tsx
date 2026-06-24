'use client' //running on frontend and using state and hooks
import { useState } from "react"

import { useRouter } from "next/navigation"

export default function handleLogin(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  // const [token, setToken] = useState('');

  const router = useRouter();

  async function handleSubmit(e : React.SubmitEvent ){
    e.preventDefault();  //not letting the next refresh the page

    const response = await fetch("api/login-api",{
      method : "POST",
      headers : {"Content-Type" : "application/json"},
      body : JSON.stringify({email,password}),
    });

    const data = await response.json();

    if (response.ok) {
      setStatusMessage(data.message);
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.user.role)
      window.location.href ="/";
    } else {
      setStatusMessage(data.error);
    }
  }

  return (
    // Flex container to center the form perfectly on the page
    <div className="flex flex-1 items-center justify-center min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <div className="w-full max-w-md p-8 bg-white dark:bg-zinc-900 rounded-xl shadow-md border border-zinc-200 dark:border-zinc-800">
        <h1 className="text-3xl font-bold mb-6">Welcome Back</h1>
          <div className="w-full max-w-sm p-6 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-sm">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="Email Address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)} 
                required
                className="p-2 border rounded border-zinc-300 dark:border-zinc-700 bg-transparent text-black dark:text-white"
              />
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)} 
                required
                className="p-2 border rounded border-zinc-300 dark:border-zinc-700 bg-transparent text-black dark:text-white"
              />
              <button type="submit" className="w-full py-2 mt-2 bg-blue-600 text-white rounded font-medium hover:bg-blue-700 transition-colors">
                Log in
              </button>
            </form>

            {/* Display the status message below the form */}
            
            <p className={`mt-4 text-center text-sm font-medium ${
              statusMessage.includes("Success")? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"     // Red for errors
            }`}>
              {statusMessage}
            </p>
        </div>
      </div>
    </div>
  );
}