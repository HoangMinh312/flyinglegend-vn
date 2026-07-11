"use client";

import { useState, useEffect, use } from "react";
import TipTapEditor from "@/components/TipTapEditor";
import MediaGalleryModal from "@/components/MediaGalleryModal";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [contentJson, setContentJson] = useState<Record<string, any>>({});
  const [isPublishing, setIsPublishing] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function loadArticle() {
      const supabase = createClient();
      const { data, error } = await supabase.from("articles").select("*").eq("id", id).single();
      
      if (data) {
        setTitle(data.title);
        setSlug(data.slug);
        setCoverImage(data.cover_image || "");
        setContentJson(data.content || {});
      } else {
        alert("Không tìm thấy bài viết!");
        router.push("/admin");
      }
      setIsLoading(false);
    }
    loadArticle();
  }, [id, router]);

  async function handleUpdate() {
    if (!title || !slug) {
      alert("Vui lòng nhập Tiêu đề và Slug!");
      return;
    }

    setIsPublishing(true);
    const supabase = createClient();
    
    const { error } = await supabase.from("articles").update({
      title,
      slug,
      cover_image: coverImage || null,
      content: contentJson,
      updated_at: new Date().toISOString()
    }).eq("id", id);

    setIsPublishing(false);

    if (error) {
      alert("Lỗi khi cập nhật bài: " + error.message);
    } else {
      router.push("/admin");
      router.refresh();
    }
  }

  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const newTitle = e.target.value;
    setTitle(newTitle);
    
    const newSlug = newTitle
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    
    setSlug(newSlug);
  }

  if (isLoading) {
    return <div className="p-20 text-center text-gray-500 font-medium">Đang tải dữ liệu bài viết...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow-sm border">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h1 className="text-2xl font-bold text-gray-800">Sửa bài viết</h1>
        <div className="flex gap-2">
          <button 
            onClick={() => router.push("/admin")}
            className="px-6 py-2 rounded-lg font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
          >
            Hủy
          </button>
          <button 
            onClick={handleUpdate}
            disabled={isPublishing}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium shadow hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {isPublishing ? "Đang lưu..." : "Cập nhật"}
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Tiêu đề (Title)</label>
          <input 
            type="text" 
            value={title}
            onChange={handleTitleChange}
            className="w-full border rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50" 
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Đường dẫn (Slug)</label>
          <input 
            type="text" 
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="w-full border rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 font-mono text-sm text-gray-600" 
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Ảnh bìa (Cover Image)</label>
        
        <div className="flex items-center gap-4">
          {coverImage ? (
            <div className="relative w-40 h-24 rounded border overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={coverImage} alt="Cover" className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="w-40 h-24 bg-gray-100 border border-dashed rounded flex items-center justify-center text-gray-400 text-xs">
              Chưa có ảnh bìa
            </div>
          )}
          
          <div className="flex flex-col gap-2">
            <button
              onClick={() => setIsGalleryOpen(true)}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded font-medium hover:bg-gray-300 text-sm transition"
            >
              {coverImage ? "Đổi ảnh bìa" : "Chọn ảnh từ Thư viện"}
            </button>
            {coverImage && (
              <button
                onClick={() => setCoverImage("")}
                className="text-red-600 text-sm hover:underline text-left"
              >
                Xóa ảnh bìa
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Nội dung (Content)</label>
        <div className="mt-2">
          <TipTapEditor content={contentJson} onChange={setContentJson} />
        </div>
      </div>

      <MediaGalleryModal 
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        onSelect={(url) => {
          setCoverImage(url);
          setIsGalleryOpen(false);
        }}
      />
    </div>
  );
}
