import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Snippet from "@/models/Snippet";

type Params = {
    params: Promise<{
        id: string;
    }>;
}


export async function GET(
    request: Request,
    { params }: Params
) {
    try {
        await connectDB()

        const { id } = await params;

        const snippet = await Snippet.findById(id)
        if (!snippet) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Snippet not found",
                },
                { status: 404 }
            );
        }
        return NextResponse.json(
            {
                success: true,
                data: snippet,
            },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch snippet",
            },
            { status: 500 }
        );

    }
}


export async function PUT(
    request: Request,
    { params }: Params
) {
    try {
        await connectDB();

        const { id } = await params;

        const body = await request.json();

        const updatedSnippet =
            await Snippet.findByIdAndUpdate(
                id,
                {
                    title: body.title,
                    code: body.code,
                    language: body.language,
                    description: body.description,
                },
                {
                    new: true,
                    runValidators: true,
                }
            )

        if (!updatedSnippet) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Snippet not found",
                },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: updatedSnippet,
        },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: "Failed to update snippet",
            },
            { status: 500 }
        );
    }
}

export async function DELETE(
  request: Request,
  { params }: Params
) {
  try {
    await connectDB();

    const { id } = await params;

    const deletedSnippet =
      await Snippet.findByIdAndDelete(id);

    if (!deletedSnippet) {
      return NextResponse.json(
        {
          success: false,
          message: "Snippet not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Snippet deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete snippet",
      },
      { status: 500 }
    );
  }
}