import { NextResponse,  } from "next/server";
import connectDB from "@/lib/mongodb"
import Snippet from "@/models/Snippet";

export async function GET() {
    try {
        await connectDB();

        const snippets = await Snippet.find()
            .sort({ createdAt: -1 });   // Sort by createdAt in descending order. // Newest → Oldest

        return NextResponse.json(
            {
                success: true,
                message: "Snippets fetched successfully",
                data: snippets,
            },
            { status: 200 }
        );

        // snippets gives JS array but API routes must return an HTTP response therefore we converts the array into a JSON response.
    } catch (error) {
        return NextResponse.json({
            success: false,
            message: "Failed to fetch snippets",
        },
            { status: 500 }
        )
    }
}



// note:
//1. return NextResponse.json(snippets)

// equals to:
//return new Response(
//   JSON.stringify(snippets),
//   {
//     headers: {
//       "Content-Type": "application/json"
//     }
//   }
// );



export async function POST(request: Request) {
    //Request comes from the Web API
    // NextRequest contains everything Request has plus Next.js-specific features.

    
    try {
        await connectDB();
        const body = await request.json(); //to parse req into a JavaScript object

        const snippet = await Snippet.create({
            title: body.title,
            code: body.code,
            language: body.language,
            description: body.description,
        })

        return NextResponse.json(
            {
                success: true,
                data: snippet,
            },
            { status: 201 }
        )



    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: "Failed to create snippet",
            },
            { status: 500 }
        );
    }
}

