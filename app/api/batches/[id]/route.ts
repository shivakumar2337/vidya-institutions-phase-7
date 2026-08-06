import { NextResponse } from "next/server";
import { BatchService } from "@/services/batchService";

const service = new BatchService();

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const batch = await service.getBatch(params.id);

  return NextResponse.json(batch);
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    const batch = await service.updateBatch(
      params.id,
      body
    );

    return NextResponse.json(batch);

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

    await service.deleteBatch(params.id);

    return NextResponse.json({
      success: true,
    });

  } catch (err: any) {

    if (err.code === "P2003") {

      return NextResponse.json(
        {
          error: "Cannot delete this batch because students are enrolled in it.",
        },
        {
          status: 400,
        }
      );

    }

    return NextResponse.json(
      {
        error: "Unable to delete batch.",
      },
      {
        status: 400,
      }
    );

  }
}