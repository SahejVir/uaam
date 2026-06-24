import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import {db} from "@/lib/db"

/**
 * @swagger
 * /api/register-api:
 *   post:
 *     summary: Register a new user
 *     description: Creates a new user account with the provided registration details.
 *     tags:
 *       - Authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: john@example.com
 *               password:
 *                 type: string
 *                 example: mySecurePassword123
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Missing or invalid input data
 *       409:
 *         description: User already exists
 *       500:
 *         description: Internal server error
 */

export async function POST(request: NextRequest) {
  try {
    // 1. Extract the JSON data sent from the frontend form
    const body = await request.json();
    const { email, password, name } = body;

    // 2. Validate the incoming data
    if (!email || !password || !name) {
      return NextResponse.json(
        { error: "Name,Email and password are required" },
        { status: 400 } // HTTP 400 Bad Request
      );
    }

    const existingUser = await db.user.findUnique({
      where: {email}
    });

    if(existingUser){
      return NextResponse.json(
        {error: "User already exists"},
        {status:400}
      );
    }

    const hashedPass = await bcrypt.hash(password,10);

    // 3. TODO: In the future, hash the password and save to your SQL database here
    // console.log("Simulating saving user to database:", { email, password, hashedPass });

    const newUser = await db.user.create({
      data:{
        email,
        password: hashedPass,
        name
      },
      select:{
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true
      }
    });

    // 4. Return a success response back to the frontend
    return NextResponse.json(
      { message: "User registered successfully!", user: newUser },
      { status: 201 } // HTTP 201 Created
    );

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 } // HTTP 500 Server Error
    );
  }
}