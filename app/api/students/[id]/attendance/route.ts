import { NextResponse } from "next/server";
import {
  getAttendance,
  createAttendance,
} from "@/lib/services/attendance.service";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const attendance = await getAttendance(params.id);

    return NextResponse.json(attendance);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Unable to fetch attendance" },
      { status: 500 }
    );
  }
}

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();

    const attendance = await createAttendance({
      studentId: params.id,
      ...body,
    });

    return NextResponse.json(attendance);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Unable to save attendance" },
      { status: 500 }
    );
  }
}