"use client";
import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";

interface ImageItem {
  url: string;
  thumbnail: string | null;
}

export default function Images() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useUser();
  console.log("user", user);

  useEffect(() => {
    async function fetchImages() {
      if (!user?.id) {
        setError("User ID not found. Please log in.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`/api/getImages?userId=${user.id}`);
        if (!response.ok) {
          throw new Error(await response.text());
        }

        const fetchedImages: ImageItem[] = await response.json();
        setImages(fetchedImages);
      } catch (err) {
        console.error("Error fetching images:", err);
        setError("Failed to load images. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchImages();
  }, [user]);

  const printImage = (url: string) => {
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
      <html>
        <head>
          <title>Print Image</title>
          <style>
            @page { margin: 0; }
            body, html { margin: 0; padding: 0; }
            img { 
              display: block;
              margin: 0 auto;
              max-width: none;
              width: auto;
              height: auto;
            }
          </style>
        </head>
        <body>
          <img src="${url}" onload="window.print(); window.close();" />
        </body>
      </html>
    `);
      printWindow.document.close();
    } else {
      console.error("Failed to open print window");
    }
  };

  if (loading) return <p className="loading">Loading images...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="container">
      <h1 className="title">Edgestore Images</h1>
      {images.length === 0 ? (
        <p className="no-images">No images available.</p>
      ) : (
        <div className="grid">
          {images.map((img, index) => (
            <div key={index} className="image-container">
              <img
                src={img.thumbnail || img.url}
                alt={`Thumbnail ${index + 1}`}
                className="image"
              />
              <button
                className="print-button"
                onClick={() => printImage(img.url)}
              >
                Print Image
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
