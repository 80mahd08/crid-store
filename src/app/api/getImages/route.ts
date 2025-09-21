import prisma from "@/lib/prisma";

export type Images = {
  userId: string;
  url: string;
  thumbnail: string | null;
  size: number;
};

export async function GET(request: Request) {
  const url = new URL(request.url);
  const userId = url.searchParams.get("userId");

  if (!userId) {
    return new Response("User ID is required", { status: 400 });
  }

  const images = await prisma.image.findMany({
    where: { userId },
  });

  return new Response(JSON.stringify(images), { status: 200 });
}
