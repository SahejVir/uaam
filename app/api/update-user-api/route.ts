import { NextRequest,NextResponse } from "next/server";
import { db } from "@/lib/db";
import { VERIFY } from "@/lib/auth";
import { Prisma } from "@prisma/client";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";


/**
 * @swagger
 * /api/update-user:
 *   put:
 *     summary: Update user profile
 *     description: Updates the profile details of the currently authenticated user.
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: john@example.com
 *               password:
 *                 type: string
 *                 example: newPassword123
 *     responses:
 *       200:
 *         description: User profile updated successfully
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */


export async function PATCH(request : NextRequest){
    try{

        const authToken = request.cookies.get("authToken")?.value;
        if(!authToken){
            return NextResponse.json(
                { message : "No authentication cookie found"},
                { status : 401 }
            );
        }

        const decoded = VERIFY(authToken);
        if (decoded === null) {
            return NextResponse.json(
                { message: "Invalid Token" },
                { status: 401 }
            );
        }

        const body = await request.json();  //reading the body of the request and converting it to json object
        const { name, email } = body;

        const trimmedName = typeof name === "string" ? name.trim() : undefined;
        const trimmedEmail = typeof email === "string" ? email.trim() : undefined;


        if(!trimmedName && !trimmedEmail){
            return (
                NextResponse.json(
                    {message : "No valid fields to modify"},
                    {status : 400}
                )
            )
        }

        const updatedUser = await db.user.update({
            where: {
                id: decoded.userId,
            },
            data: {
                ...(trimmedName && { name : trimmedName }),
                ...(trimmedEmail && { email : trimmedEmail }),
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
            },
        });

        return(
            NextResponse.json(
                {   message : "Profile Updated Successfully",
                    user : updatedUser,          // updated user
                },
                {   status : 200    }
            )
        );
    }
    catch(error){

        if( error instanceof PrismaClientKnownRequestError){
            return NextResponse.json(
                {message : "Email Already in Use"},
                {status : 409}
            )
        }

        return NextResponse.json(
            {message : "Internal Server Error"},
            {status : 500}
        )
    }
}
