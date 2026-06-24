import { NextResponse } from "next/server";

/**
 * @swagger
 * /api/logout-api:
 *   post:
 *     summary: Logout user
 *     description: Logs out the currently authenticated user and clears the active session or token.
 *     tags:
 *       - Authentication
 *     responses:
 *       200:
 *         description: User logged out successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */

export async function POST(){
    const response = NextResponse.json(
        { message : "Successfully logged out " },
        { status : 200 }
    )

    response.cookies.set("authToken", "",{
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
    })

    return response;
}
