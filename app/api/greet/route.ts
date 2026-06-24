import { NextResponse } from "next/server";

export async function GET(){
    const data = {
        message : "Hello from the greet API",
        timeStamp : new Date().toISOString()
    };
    return NextResponse.json(data, {status : 200});
}