import { footer } from "@/features/service/footer/footer";
import { NextResponse } from "next/server";

export async function GET(){
    try {
        if (!footer || !Array.isArray(footer)) {
            return NextResponse.json(
                { error: 'Footer data not available' },
                { status: 500 }
            );
        }
        return NextResponse.json(footer);
    } catch (error) {
        console.error('Footer API error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}