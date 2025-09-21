"use client";
import { useEdgeStore } from "@/lib/edgestore";
import { useState } from "react";
import { useUser } from "@clerk/nextjs";

export default function Home() {
  const { edgestore } = useEdgeStore();
  const [progress, setProgress] = useState<number>(0);
  const { user } = useUser();

  console.log("User:", user);
  console.log("EdgeStore:", edgestore);
  async function storeFile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const file = formData.get("file") as File;

    if (!file) {
      alert("No file selected. Please choose a file to upload.");
      return;
    }

    if (!user?.id) {
      alert("User ID not found. Please log in.");
      return;
    }

    try {
      // Upload file to EdgeStore
      const uploadRes = await edgestore.isProtected.upload({
        file,
        onProgressChange: setProgress,
      });

      console.log("Upload response:", uploadRes);

      if (!uploadRes?.url) {
        throw new Error("Upload failed: No URL returned.");
      }

      // Store file details in the database
      const res = await fetch("/api/setImages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          url: uploadRes.url,
          thumbnail: uploadRes.thumbnailUrl || null, // Handle missing thumbnails
          size: uploadRes.size || 0, // Default size to 0 if undefined
        }),
      });

      if (res.ok) {
        alert("File uploaded successfully!");
      } else {
        const errorText = await res.text();
        throw new Error(`Upload failed: ${errorText}`);
      }
    } catch (error) {
      console.error("Error during file upload:", error);
      alert(
        `Upload error: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  }

  return (
    <div className="main">
      <form className="upload-form" onSubmit={storeFile}>
        <input
          className="file-input"
          type="file"
          name="file"
          accept="image/*"
        />
        <button className="upload-button" type="submit">
          Upload
        </button>
      </form>
      <div className="progress">{progress}%</div>
    </div>
  );
}
