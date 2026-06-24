'use client'

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface User{
    id : string;
    name : string;
    email : string;
    role : string;
    createdAt : string;
}

export default function MyProfile(){
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const router = useRouter();

    useEffect(()=>{
        const fetchProfile = async ()=> {
            try{
                const token = localStorage.getItem("token");
                if(!token){
                    setError("No token found")
                    setLoading(false);
                    return;
                }

                const response = await fetch("/api/my-profile-api",{
                    method : "GET",
                    headers : {
                        authorization: `Bearer ${token}`,
                    },
                });

                const data = await response.json();

                if(!response.ok){
                    setError(data.message || "Failed to fetch profile")
                    setLoading(false);
                    return;
                }

                setUser(data.user);
            }
            catch(error){
                setError("Something went wrong");
            }
            finally{
                setLoading(false);
            }
        }
        fetchProfile();
    },[]);

    if(loading){
        return (
        <div>Loading</div>
        )
    }

    if(error){
        return(
            <div>{error}</div>
        )
    }   

    if(!user){
        return(
            <div>No user data found</div>
        )
    }

    return(
        <>  
            {/* Screen background: soft blue-gray to make the white card pop */}
            <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
                
                {/* Profile Card / Tile */}
                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
                
                {/* Card Header (Contrast Blue) */}
                <div className="bg-blue-600 px-8 py-6">
                    <h1 className="text-2xl font-bold text-white">My Profile</h1>
                    <p className="text-blue-100 text-sm mt-1">Your account information</p>
                </div>

                {/* Card Body */}
                <div className="p-8 space-y-5">
                    
                    {/* Detail Row: User */}
                    <div className="flex flex-col border-b border-slate-100 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">User</span>
                    <span className="text-slate-800 font-medium text-lg">{user.name}</span>
                    </div>

                    {/* Detail Row: Email */}
                    <div className="flex flex-col border-b border-slate-100 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">Email</span>
                    <span className="text-slate-800 font-medium">{user.email}</span>
                    </div>

                    {/* Detail Row: Role */}
                    <div className="flex flex-col border-b border-slate-100 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">Role</span>
                    {/* Using a small badge for the role */}
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-blue-50 text-blue-700 w-max">
                        {user.role}
                    </span>
                    </div>

                    {/* Detail Row: Created At */}
                    <div className="flex flex-col">
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">Joined</span>
                    <span className="text-slate-600 font-medium">
                        {/* Optional: Format the date nicely if it isn't already */}
                        {new Date(user.createdAt).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                        })}
                    </span>
                    </div>

                </div>
                </div>
            </div>
            </>
    );
}