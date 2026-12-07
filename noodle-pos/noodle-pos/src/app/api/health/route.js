import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    return NextResponse.json({
      ok: true,
      message: "เชื่อมต่อ MongoDB Atlas สำเร็จแล้ว",
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error.message || "เชื่อมต่อฐานข้อมูลไม่สำเร็จ",
      },
      { status: 500 }
    );
  }
}
