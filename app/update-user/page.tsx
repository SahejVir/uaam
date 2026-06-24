'use client'
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function UpdateProfilePage(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const router = useRouter();

    useEffect( () => {
        const fetchProfile = async() => {
            try{
                const token = localStorage.getItem("token");
                if(!token){
                    setMessage("No token found. Please Login first.")
                    return;
                }

                const response = await fetch("/api/my-profile-api",{
                    method : "GET",
                    headers : {
                        Authorization : `Bearer ${token}`,
                    },
                });

                const data = await response.json();
                if(!response.ok){
                    setMessage(data.message || "Failed to load profile");
                    return;
                }

                setName(data.user.name || "");
                setEmail(data.user.email || "");

            }
            catch(error){
                setMessage("Something went wrong while loading profile");
            }
        };
    });

    const handleUpdate = async() =>{
        try{
            setLoading(true);
            setMessage("");

            const token = localStorage.getItem("token");
            if(!token){
                setMessage("No token found. Please login first.");
                setLoading(false);
                return;
            }

            const response = await fetch("/api/update-user-api",{
                method : "PATCH",
                headers : {
                    "Content-Type" : "application/json",
                    Authorization : `Bearer ${token}`,
                },
                body : JSON.stringify({
                    name,
                    email,
                }),
            });

            const data = await response.json();
            if(!response.ok){
                setMessage(data.message || "Failed to update profile");
                return;
            }

            setMessage("Profile updated successfully");
            
            setTimeout(() => router.push("/my-profile"), 1500 );

        }
        catch(error){
            setMessage("Something went wrong while updating profile");
        }
        finally{
            setLoading(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
            <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl">
                <div className="bg-blue-600 px-8 py-6">
                    <h1 className="text-2xl font-bold text-white">Update Profile</h1>
                    <p className="mt-1 text-sm text-blue-100">
                        Edit your account details
                    </p>
                </div>

                <div className="space-y-5 p-8">
                    <div className="flex flex-col">
                        <label className="mb-2 text-sm font-semibold text-blue-700">
                            Name
                        </label>
                        <input
                            type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="rounded-lg border border-slate-300 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                        placeholder="Enter your name"
                        />
                    </div>

                    <div className="flex flex-col">
                        <label className="mb-2 text-sm font-semibold text-blue-700">
                            Email
                        </label>
                        <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="rounded-lg border border-slate-300 px-4 py-3 text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                        placeholder="Enter your email"
                        />
                    </div>

                    {message && (
                        <div className="rounded-lg bg-slate-100 px-4 py-3 text-sm text-slate-700">
                        {message}
                        </div>
                    )}

                    <button
                        onClick={handleUpdate}
                        disabled={loading}
                        className="w-full rounded-lg bg-red-600 px-4 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                        {loading ? "Updating..." : "Update"}
                    </button>
                </div>
            </div>
        </div>
    );
}