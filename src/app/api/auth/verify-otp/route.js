import axios from "axios";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();

    const { data } = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/member/verify-otp`,
      body,
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    // ✅ Just return token (NO cookies)
    return NextResponse.json({
      success: true,
      access_token: data.access_token,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error.response?.data?.detail?.[0]?.msg ||
          error.response?.data?.message ||
          "OTP verification failed",
      },
      { status: error.response?.status || 500 }
    );
  }
}
