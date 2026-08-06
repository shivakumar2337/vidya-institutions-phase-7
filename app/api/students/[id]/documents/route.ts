import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET all documents for a student
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const documents = await prisma.studentDocument.findMany({
      where: {
        studentId: params.id,
      },
      orderBy: {
        uploadedAt: "desc",
      },
    });

    return NextResponse.json(documents);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Unable to fetch documents." },
      { status: 500 }
    );
  }
}

// POST new document metadata
export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();

    const document = await prisma.studentDocument.create({
      data: {
        studentId: params.id,
        documentName: body.documentName,
        documentType: body.documentType,
        category: body.category,
        fileName: body.fileName,
        fileUrl: body.fileUrl,
        fileSize: body.fileSize,
        fileType: body.fileType,
        remarks: body.remarks,
        expiryDate: body.expiryDate
          ? new Date(body.expiryDate)
          : null,
      },
    });

    return NextResponse.json(document);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Unable to save document." },
      { status: 500 }
    );
  }
}