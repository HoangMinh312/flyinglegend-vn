"use client";

import { useState, useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";

interface MediaFile {
  name: string;
  created_at: string;
  url: string;
}

interface MediaGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
}

export default function MediaGalleryModal({ isOpen, onClose, onSelect }: MediaGalleryModalProps) {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      loadFiles();
    }
  }, [isOpen]);

  async function loadFiles() {
    setIsLoading(true);
    const supabase = createClient();
    
    // List files
    const { data, error } = await supabase.storage
      .from("article-assets")
      .list("editor", {
        limit: 100,
        offset: 0,
        sortBy: { column: "created_at", order: "desc" },
      });

    if (error) {
      console.error(error);
      setIsLoading(false);
      return;
    }

    // Filter out folders/placeholders and get public URLs
    const fileObjects: MediaFile[] = data
      .filter((file) => file.name !== ".emptyFolderPlaceholder")
      .map((file) => {
        const { data: publicUrlData } = supabase.storage
          .from("article-assets")
          .getPublicUrl(`editor/${file.name}`);
        
        return {
          name: file.name,
          created_at: file.created_at,
          url: publicUrlData.publicUrl,
        };
      });

    setFiles(fileObjects);
    setIsLoading(false);
  }

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const supabase = createClient();
    // Keep original filename but prepend timestamp to ensure uniqueness while preserving readability
    const timestamp = Date.now();
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const filePath = `editor/${timestamp}_${sanitizedName}`;

    const { error } = await supabase.storage
      .from("article-assets")
      .upload(filePath, file);

    if (error) {
      alert("Lỗi tải ảnh lên: " + error.message);
    } else {
      await loadFiles();
    }
    
    setIsUploading(false);
    
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  if (!isOpen) return null;

  // Group files by day
  const groupedFiles = files.reduce((acc, file) => {
    const date = new Date(file.created_at).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    });
    if (!acc[date]) acc[date] = [];
    acc[date].push(file);
    return acc;
  }, {} as Record<string, MediaFile[]>);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800">Thư viện ảnh (Media Gallery)</h2>
          <div className="flex gap-2">
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleUpload} 
              accept="image/*" 
              className="hidden" 
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="bg-blue-600 text-white px-4 py-2 rounded shadow-sm font-medium text-sm hover:bg-blue-700 disabled:opacity-50 transition"
            >
              {isUploading ? "Đang tải..." : "+ Tải ảnh lên"}
            </button>
            <button
              onClick={onClose}
              className="bg-gray-200 text-gray-800 px-4 py-2 rounded shadow-sm font-medium text-sm hover:bg-gray-300 transition"
            >
              Đóng
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-white">
          {isLoading ? (
            <div className="flex justify-center items-center h-40 text-gray-500 font-medium">Đang tải dữ liệu...</div>
          ) : files.length === 0 ? (
            <div className="flex flex-col justify-center items-center h-64 text-gray-500 border-2 border-dashed rounded-xl m-4">
              <svg className="w-12 h-12 mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              <p>Chưa có ảnh nào. Hãy tải lên ảnh đầu tiên!</p>
            </div>
          ) : (
            <div className="space-y-8">
              {Object.entries(groupedFiles).map(([date, dateFiles]) => (
                <div key={date}>
                  <h3 className="text-sm font-bold text-gray-500 mb-4 border-b pb-2 uppercase tracking-wider">{date}</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {dateFiles.map((file) => (
                      <div 
                        key={file.name}
                        onClick={() => onSelect(file.url)}
                        className="group relative bg-white border rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-blue-500 transition shadow-sm"
                      >
                        <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img 
                            src={file.url} 
                            alt={file.name} 
                            className="object-cover w-full h-full group-hover:scale-110 transition duration-300" 
                          />
                        </div>
                        <div className="p-2 truncate text-xs text-center text-gray-600 bg-white border-t" title={file.name}>
                          {file.name.replace(/^\d+_/, '')} {/* Hide timestamp prefix if we want */}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
