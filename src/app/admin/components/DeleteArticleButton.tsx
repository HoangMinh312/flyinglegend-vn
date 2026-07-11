"use client";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function DeleteArticleButton({ id }: { id: string }) {
  const router = useRouter();

  async function handleDelete() {
    if (confirm("Bạn có chắc chắn muốn xóa bài viết này không? (Không thể hoàn tác)")) {
      const supabase = createClient();
      const { error } = await supabase.from("articles").delete().eq("id", id);
      if (error) {
        alert("Lỗi khi xóa: " + error.message);
      } else {
        router.refresh();
      }
    }
  }

  return (
    <button onClick={handleDelete} className="text-red-600 hover:underline">
      Xóa
    </button>
  );
}
