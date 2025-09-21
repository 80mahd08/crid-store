import prisma from "@/lib/prisma";
import { Images } from "../getImages/route";

export async function POST(req: Request) {
  const body = await req.json();
  const images = body as Images;
  try {
    await prisma.image.create({
      data: {
        userId: images.userId,
        url: images.url,
        thumbnail: images.thumbnail,
        size: images.size,
      },
    });
    return new Response(
      JSON.stringify({ message: "Image saved successfully" }),
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof Error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
      });
    }
    return new Response(JSON.stringify({ error: "Error adding image" }), {
      status: 500,
    });
  }
}
