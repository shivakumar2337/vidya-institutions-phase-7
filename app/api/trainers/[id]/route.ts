import { NextResponse } from "next/server";
import { TrainerService } from "@/services/trainerService";

const service = new TrainerService();

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const trainer = await service.getTrainer(params.id);

  return NextResponse.json(trainer);
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const trainer = await service.updateTrainer(
      params.id,
      body
    );

    return NextResponse.json(trainer);
  } catch (err: any) {
    return NextResponse.json(
      {
        error: err.message,
      },
      {
        status: 400,
      }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await service.deleteTrainer(params.id);

    return NextResponse.json({
      success: true,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        error: err.message,
      },
      {
        status: 400,
      }
    );
  }
}