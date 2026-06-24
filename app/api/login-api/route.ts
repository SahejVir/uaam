import { NextResponse, NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "@/lib/db";

/**
 * @swagger
 * /api/login-api:
 *   post:
 *     summary: Login user
 *     description: Authenticates a user and returns a token.
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: admin@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Login successful
 *       401:
 *         description: Invalid credentials
 *       500:
 *         description: Internal server error
 */

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { email, password } = body;

  try {
    if (!password || !email) {
      return NextResponse.json(
        { error: "email and password are required to login!" },
        { status: 400 }
      );
    }

    const user = await db.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const authToken = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "1d" }
    );

    // CHANGE 1:
    // Instead of returning NextResponse.json(...) directly,
    // we first store it in a variable called "response"
    // so we can attach a cookie to it before returning it.
    const response = NextResponse.json(
      {
        message: "Login Success ! Welcome Back",

        // CHANGE 2:
        // You can keep token in the JSON temporarily while testing,
        // but once you fully switch to cookie-based auth,
        // this token usually does NOT need to be sent back to the frontend.
        authToken,

        user: {
          id: user.id,
          email: user.email,
          role: user.role,
        },
      },
      { status: 200 }
    );

    // CHANGE 3:
    // Store the JWT inside a cookie named "token".
    // This lets middleware and server components read the token later.
    response.cookies.set("authToken", authToken, {
      httpOnly: true, // JavaScript in the browser cannot read this cookie
      secure: process.env.NODE_ENV === "production", // only HTTPS in production
      sameSite: "lax", // helps protect against some CSRF cases
      path: "/", // cookie is available across the whole app
      maxAge: 60 * 60 * 24, // 1 day in seconds
    });

    // CHANGE 4:
    // Return the response AFTER attaching the cookie.
    return response;
  } catch (error) {
    console.log("Login API error : ", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}