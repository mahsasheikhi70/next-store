import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { requireAdmin } from '../../../../src/lib/admin';

export const runtime = "nodejs";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function POST(request) {
  const auth = await requireAdmin();

  if (!auth.authorized) {
    return auth.response;
  }
  try {
    const formData = await request.formData();
    const file = formData.get("image");

    if (!file || typeof file === "string") {
      return NextResponse.json(
        {
          success: false,
          error: "No image file was provided.",
        },
        { status: 400 }
      );
    }

    if (!ALLOWED_TYPES[file.type]) {
      return NextResponse.json(
        {
          success: false,
          error: "Only JPG, PNG and WebP images are allowed.",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          success: false,
          error: "Image size must be less than 5MB.",
        },
        { status: 400 }
      );
    }

    const uploadDir = path.join(
      process.cwd(),
      "public",
      "uploads",
      "products"
    );

    await fs.mkdir(uploadDir, {
      recursive: true,
    });

    const extension = ALLOWED_TYPES[file.type];
    const filename = `${randomUUID()}.${extension}`;

    const filepath = path.join(uploadDir, filename);

    const buffer = Buffer.from(
      await file.arrayBuffer()
    );

    await fs.writeFile(filepath, buffer);

    const imageUrl = `/uploads/products/${filename}`;

    return NextResponse.json({
      success: true,
      image: imageUrl,
    });
  } catch (error) {
    console.error("Product image upload error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to upload image.",
      },
      { status: 500 }
    );
  }
}