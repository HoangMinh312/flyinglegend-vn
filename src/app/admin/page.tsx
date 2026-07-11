import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import DeleteArticleButton from "./components/DeleteArticleButton";

export default async function AdminDashboard() {
  const supabase = await createClient();
  const { data: articles } = await supabase
    .from("articles")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Quản lý bài viết (Articles)</h1>
        <Link 
          href="/admin/articles/new" 
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition"
        >
          + Bài viết mới
        </Link>
      </div>
      
      <div className="bg-white rounded shadow p-4">
        {!articles || articles.length === 0 ? (
          <p className="text-gray-500 text-center py-4">Chưa có bài viết nào.</p>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b">
                <th className="py-2 px-2">Tiêu đề (Title)</th>
                <th className="py-2 px-2">Đường dẫn (Slug)</th>
                <th className="py-2 px-2">Ngày đăng (Published)</th>
                <th className="py-2 px-2 text-right">Thao tác (Actions)</th>
              </tr>
            </thead>
            <tbody>
              {articles.map(article => (
                <tr key={article.id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-2 font-medium">{article.title}</td>
                  <td className="py-2 px-2 text-gray-500">{article.slug}</td>
                  <td className="py-2 px-2 text-gray-500">
                    {new Date(article.published_at || article.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-2 px-2 text-right">
                    <Link 
                      href={`/press/${article.slug}`} 
                      target="_blank"
                      className="text-gray-600 hover:underline mr-4"
                    >
                      Xem
                    </Link>
                    <Link 
                      href={`/admin/articles/${article.id}/edit`} 
                      className="text-blue-600 hover:underline mr-4"
                    >
                      Sửa
                    </Link>
                    <DeleteArticleButton id={article.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
