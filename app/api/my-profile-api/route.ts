// import { NextRequest,NextResponse } from "next/server";
// import { db } from "@/lib/db";
// import { VERIFY } from "@/lib/auth";

// export async function GET( request : NextRequest ){

//     try{
//         const AuthHeader = request.headers.get("authorization");
//         if(!AuthHeader){
//             return NextResponse.json(
//                 {message : "No authorization Header" },
//                 {status : 401 }
//             );
//         }

//         const AuthHeaderStartsWithBearer = AuthHeader.startsWith("Bearer ")
//         if(!AuthHeaderStartsWithBearer){
//             return NextResponse.json(
//                 {message : "Invalid Token Format"},
//                 {status : 401}
//             );
//         }

//         const token = AuthHeader.split(" ")[1];

//         const decoded = VERIFY(token);

//         if(decoded === null){
//             return NextResponse.json(
//                 { message : "Invalid Token" },
//                 { status : 404}
//             );
//         }

//         const user = await db.user.findUnique({
//             where : { id : decoded.userId },
//             select : {
//                 id:true,
//                 name:true,
//                 role:true,
//                 email:true,
//                 createdAt:true,
//             },
//         });


//         if(!user){
//             return NextResponse.json(
//                 {message : "User not found"},
//                 {status : 404}
//             );
//         }

//         return NextResponse.json(
//             {user},
//             { status : 200 }
//         );
//     }
//     catch(error){
//         console.error("Profile-API Error Occured")
//         return NextResponse.json(
//             { message : "Internal Server Error"},
//             { status : 500 }
//         );
//     }
// }


import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { VERIFY } from "@/lib/auth";

/**
 * @swagger
 * /api/my-profile-api:
 *   get:
 *     summary: Get my profile
 *     description: Returns the profile details of the currently authenticated user.
 *     tags:
 *       - Users
 *     responses:
 *       200:
 *         description: Profile fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 name:
 *                   type: string
 *                   example: John Doe
 *                 email:
 *                   type: string
 *                   example: john@example.com
 *                 role:
 *                   type: string
 *                   example: USER
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */

export async function GET(request: NextRequest) {
  try {
    // CHANGE 1:
    // We no longer read the JWT from the Authorization header.
    // Instead, we read it from the authToken cookie.
    const authToken = request.cookies.get("authToken")?.value;

    // CHANGE 2:
    // If the authToken cookie is missing, the user is not authenticated.
    if (!authToken) {
      return NextResponse.json(
        { message: "Authentication cookie not found" },
        { status: 401 }
      );
    }

    // CHANGE 3:
    // Verify the token from the cookie instead of from Bearer header text.
    const decoded = VERIFY(authToken);

    if (decoded === null) {
      return NextResponse.json(
        { message: "Invalid Token" },
        { status: 401 }
      );
    }

    const user = await db.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        name: true,
        role: true,
        email: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { user },
      { status: 200 }
    );
  } catch (error) {
    console.error("Profile-API Error Occured", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}