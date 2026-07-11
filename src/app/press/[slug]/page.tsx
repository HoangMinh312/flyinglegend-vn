import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Image from "next/image";
import { generateHTML } from "@tiptap/html";
import StarterKit from "@tiptap/starter-kit";
import LinkExtension from "@tiptap/extension-link";
import ImageResize from "tiptap-extension-resize-image";

export default async function DynamicArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  
  const { data: article } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!article) {
    notFound();
  }

  let htmlContent = "";
  if (article.content?.html) {
    htmlContent = article.content.html;
  } else if (article.content?.type === "doc") {
    htmlContent = generateHTML(article.content, [
      StarterKit,
      LinkExtension,
      ImageResize,
    ]);
  } else {
    htmlContent = "<p>Nội dung không hợp lệ.</p>";
  }

  return (
    <div className="bg-white min-h-screen">
      <article className="max-w-4xl mx-auto px-4 py-12 pt-24">
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">{article.title}</h1>
          <p className="text-gray-500 font-medium">
            {new Date(article.published_at || article.created_at).toLocaleDateString("vi-VN", {
              year: 'numeric', month: 'long', day: 'numeric'
            })}
          </p>
        </div>

        {article.cover_image && (
          <div className="relative w-full aspect-[21/9] mb-12 rounded-2xl overflow-hidden shadow-lg">
            <Image 
              src={article.cover_image} 
              alt={article.title} 
              fill 
              className="object-cover"
            />
          </div>
        )}

        <div 
          className="prose prose-lg md:prose-xl max-w-none text-gray-800 prose-headings:font-bold prose-headings:text-gray-900 prose-img:rounded-xl prose-img:shadow-md prose-a:text-blue-600 hover:prose-a:text-blue-800 transition-all"
          dangerouslySetInnerHTML={{ __html: htmlContent }} 
        />
      </article>
    </div>
  );
}
