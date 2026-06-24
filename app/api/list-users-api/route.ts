// import { NextRequest, NextResponse } from "next/server";
// import { db } from "@/lib/db";
// import { VERIFY } from "@/lib/auth";

// /**
//  * @swagger
//  * /api/list-users-api:
//  *   get:
//  *     summary: Get all users
//  *     description: Returns a list of all users. This endpoint is typically intended for admin access.
//  *     tags:
//  *       - Users
//  *     responses:
//  *       200:
//  *         description: List of users fetched successfully
//  *         content:
//  *           application/json:
//  *             schema:
//  *               type: array
//  *               items:
//  *                 type: object
//  *                 properties:
//  *                   id:
//  *                     type: integer
//  *                     example: 1
//  *                   name:
//  *                     type: string
//  *                     example: John Doe
//  *                   email:
//  *                     type: string
//  *                     example: john@example.com
//  *                   role:
//  *                     type: string
//  *                     example: USER
//  *       401:
//  *         description: Unauthorized
//  *       403:
//  *         description: Forbidden
//  *       500:
//  *         description: Internal server error
//  */


// export async function GET(request: NextRequest) {
//   try {
//     const AuthHeader = request.headers.get("authorization");

//     if (!AuthHeader) {
//       return NextResponse.json(
//         { message: "Authorization Error" },
//         { status: 400 }
//       );
//     }

//     const AuthHeaderStartsWithBearer = AuthHeader.startsWith("Bearer ");

//     if (!AuthHeaderStartsWithBearer) {
//       return NextResponse.json(
//         { message: "Authorization Error" },
//         { status: 400 }
//       );
//     }

//     const token = AuthHeader.split(" ")[1];

//     if (!token) {
//       return NextResponse.json(
//         { message: "Invalid Token Error" },
//         { status: 401 }
//       );
//     }

//     const decoded = VERIFY(token);

//     if (decoded === null) {
//       return NextResponse.json(
//         { message: "Invalid Token Error" },
//         { status: 401 }
//       );
//     }

//     if (decoded.role !== "ADMIN") {
//       return NextResponse.json(
//         { message: "Forbidden: Admins only" },
//         { status: 403 }
//       );
//     }

//     const users = await db.user.findMany({
//       select: {
//         id: true,
//         name: true,
//         email: true,
//         role: true,
//         createdAt: true,
//       },
//       orderBy: {
//         createdAt: "desc",
//       },
//     });

//     return NextResponse.json(
//       {
//         message: "Users fetched successfully",
//         users,
//       },
//       { status: 200 }
//     );
//   } catch (error) {
//     return NextResponse.json(
//       { message: "Internal Server Error" },
//       { status: 500 }
//     );
//   }
// }


import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { VERIFY } from "@/lib/auth";

/**
 * @swagger
 * /api/list-users-api:
 *   get:
 *     summary: Get all users
 *     description: Returns a list of all users. This endpoint is intended for admin access only.
 *     tags:
 *       - Users
 *     responses:
 *       200:
 *         description: List of users fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Users fetched successfully
 *                 users:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       name:
 *                         type: string
 *                         example: John Doe
 *                       email:
 *                         type: string
 *                         example: john@example.com
 *                       role:
 *                         type: string
 *                         example: USER
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       500:
 *         description: Internal server error
 */

export async function GET(request: NextRequest) {
  try {
    const authToken = request.cookies.get("authToken")?.value;

    if (!authToken) {
      return NextResponse.json(
        { message: "No authentication cookie found" },
        { status: 401 }
      );
    }

    const decoded = VERIFY(authToken);

    if (decoded === null) {
      return NextResponse.json(
        { message: "Invalid Cookie" },
        { status: 401 }
      );
    }

    if (decoded.role !== "ADMIN") {
      return NextResponse.json(
        { message: "Forbidden: Admins only" },
        { status: 403 }
      );
    }

    const users = await db.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const response = NextResponse.json(
      {
        message: "Users fetched successfully",
        users
      },
      { status: 200 }
    );

    return response;
  
  } catch (error) {
    console.error("List Users API Error:", error);

    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}