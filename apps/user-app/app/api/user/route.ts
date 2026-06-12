import { NextResponse } from "next/server"
import prisma from "@repo/db/client";

export const GET = async () => {
    // Generate a unique number using the current timestamp
    const uniqueNumber = `user_${Date.now()}`;

    try {
        const newUser = await prisma.user.create({
            data: {
                number: uniqueNumber,
                password: "adsads"
            }
        });
        
        return NextResponse.json({ 
            message: "User created", 
            user: newUser 
        });
    } catch (e: any) {
        console.error("Creation error:", e);
        return NextResponse.json({ 
            message: "Database error", 
            error: e.message 
        }, { status: 500 });
    }
}