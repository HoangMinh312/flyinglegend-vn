import { SubHeader } from "@/components/Subheader";
import NewsPage from "./components/NewsGrid";
import { createClient } from "@/lib/supabase/server";

import pic1 from "./(assets)/news1.png";
import pic2 from "./(assets)/news2.png";
import pic3 from "./(assets)/news3.png";
import pic4 from "./(assets)/news4.jpg";
import pic5 from "./(assets)/news5.jpg";
import pic6 from "./(assets)/news6.jpg";
import pic7 from "./(assets)/news7.jpg";

import subheaderimage from "./(assets)/subheader-pic1.jpg";

export default async function PressPage() {
  const supabase = await createClient();
  const { data: supabaseArticles } = await supabase
    .from("articles")
    .select("*")
    .order("published_at", { ascending: false });

  // Map dynamic articles to the format expected by NewsGrid
  const dynamicItems = (supabaseArticles || []).map((article) => {
    const d = new Date(article.published_at || article.created_at);
    const dateStr = `${d.getDate()} Tháng ${d.getMonth() + 1}, ${d.getFullYear()}`;
    return {
      id: article.id,
      title: article.title,
      date: dateStr,
      excerpt: "Nhấn để đọc chi tiết...", // We can extract an excerpt from content JSON later if needed
      image: article.cover_image || pic1, // Fallback image if no cover
      link: `/press/${article.slug}`,
      badge: "Mới",
      timestamp: d.getTime(),
    };
  });

  // Data for the static legacy news items
  const legacyNewsItems = [
    {
      id: "legacy-0",
      title: "KHÁT VỌNG BẦU TRỜI – TỰ HÀO VIỆT NAM",
      date: "28 Tháng 8, 2025",
      excerpt:
        "Đến với Triển lãm “80 năm Hành trình Độc lập – Tự do – Hạnh phúc” Flying Legend Vietnam không chỉ giới thiệu sản phẩm, mà còn kể một câu chuyện về tiếp nối một giấc mơ, về khát vọng, về sáng tạo, và về niềm tin vào tương lai Việt Nam bay cao vươn xa.",
      image: "/conference-aug-2025/hero.jpg",
      link: "/press/khat-vong-bau-troi",
      badge: "Classic",
      timestamp: new Date(2025, 7, 28).getTime(),
    },
    {
      id: "legacy-1",
      title: "HỘI THẢO MÁY BAY TP-150",
      date: "28 Tháng 3, 2025",
      excerpt:
        "Tiếp theo sự kiện giới thiệu máy bay TP-150 ra công chúng tại Triển lãm Quốc phòng Quốc tế Việt Nam 2024, ngày 14/03/2025 vừa qua, tại Trung tâm sự kiện Trống Đồng Palace Cảnh Hồ, Flying Legend Vietnam đã tổ chức buổi Hội thảo về dòng máy bay này, ...",
      image: "/conferenceImages/heroImage.jpg",
      link: "/press/hoi-thao-trien-lam-may-bay-tp150",
      badge: "Classic",
      timestamp: new Date(2025, 2, 28).getTime(),
    },
    {
      id: "legacy-2",
      title: "Khám phá máy bay ‘Make in Vietnam’ tại Triển lãm Quốc phòng 2024",
      date: "17 Tháng 12, 2024",
      excerpt:
        "Trong Triển lãm Quốc phòng quốc tế Việt Nam 2024, lần đầu tiên mẫu máy bay “Make in Vietnam” được giới thiệu. Mẫu máy bay này có thể sử dụng để huấn luyện phi công quân sự và tuần tra.",
      image: pic1,
      link: "https://vietnamnet.vn/kham-pha-may-bay-make-in-vietnam-tai-trien-lam-quoc-phong-2024-2353123.html",
      badge: "Classic",
      timestamp: new Date(2024, 11, 17).getTime(),
    },
    {
      id: "legacy-3",
      title:
        "Máy bay huấn luyện sản xuất ở Việt Nam trưng bày tại Triển lãm Quốc phòng",
      date: "18 Tháng 12, 2024",
      excerpt:
        "(Dân trí) - TP-150 là sản phẩm hợp tác giữa Việt Nam và Ý, phục vụ công tác huấn luyện bay sơ cấp và nhiệm vụ tuần tra, được trưng bày tại Triển lãm Quốc phòng quốc tế Việt Nam 2024.",
      image: pic2,
      link: "https://dantri.com.vn/xa-hoi/may-bay-huan-luyen-san-xuat-o-viet-nam-trung-bay-tai-trien-lam-quoc-phong-20241218071145196.htm",
      badge: "Classic",
      timestamp: new Date(2024, 11, 18).getTime(),
    },
    {
      id: "legacy-4",
      title: "Cận cảnh chiếc máy bay đầu tiên sản xuất tại Việt Nam",
      date: "18 Tháng 12, 2024",
      excerpt:
        "TP-150 là loại máy bay huấn luyện cơ bản và tuần tra dành cho quân đội. Đây là sản phẩm của liên doanh hợp tác giữa Italy và Việt Nam, thiết kế bởi Công ty Flying Legend Italy và sản xuất tại nhà máy ở tỉnh Vĩnh Phúc.",
      image: pic3,
      link: "https://www.sggp.org.vn/can-canh-chiec-may-bay-dau-tien-san-xuat-tai-viet-nam-post773566.html",
      badge: "Classic",
      timestamp: new Date(2024, 11, 18).getTime(),
    },
    {
      id: "legacy-5",
      title:
        "Triển lãm Quốc phòng quốc tế Việt Nam 2024: “Mục sở thị” máy bay huấn luyện đầu tiên sản xuất tại Việt Nam",
      date: "18 Tháng 12, 2024",
      excerpt:
        "Tại khu trưng bày ngoài trời của Triển lãm Quốc phòng quốc tế Việt Nam 2024 xuất hiện một chiếc máy bay đặc biệt. Đó là chiếc TP-150 - máy bay huấn luyện đầu tiên sản xuất tại Việt Nam.",
      image: pic4,
      link: "https://www.qdnd.vn/trien-lam-quoc-phong-quoc-te-viet-nam-2024/trien-lam-quoc-phong-quoc-te-viet-nam-2024-muc-so-thi-may-bay-huan-luyen-dau-tien-san-xuat-tai-viet-nam-807653",
      badge: "Classic",
      timestamp: new Date(2024, 11, 18).getTime(),
    },
    {
      id: "legacy-6",
      title:
        "Chuyện về chiếc máy bay huấn luyện và tuần tra lần đầu tiên được sản xuất tại Việt Nam",
      date: "18 Tháng 12, 2024",
      excerpt:
        "Ngày 19/12/2024, tại Triển lãm Quốc phòng quốc tế Việt Nam 2024, chiếc máy bay huấn luyện mang ký hiệu TP-150 được sản xuất tại Việt Nam bởi Công ty Flying Legend Vietnam lần đầu ra mắt công chúng. Có thể nói, việc sản xuất chiếc máy bay huấn luyện và tuần tra “made in Vietnam” đã thể hiện khát vọng làm chủ công nghệ, “làm chủ bầu trời” của người Việt.",
      image: pic5,
      link: "https://vovgiaothong.vn/chuyen-ve-chiec-may-bay-huan-luyen-va-tuan-tra-lan-dau-tien-duoc-san-xuat-tai-viet-nam-ema42386.html",
      badge: "Classic",
      timestamp: new Date(2024, 11, 18).getTime(),
    },
    {
      id: "legacy-7",
      title:
        "Cựu sĩ quan Mỹ: Việt Nam ra mắt máy bay huấn luyện có 2 điểm vượt T-6C Mỹ, mở cơ hội quý cho Không quân",
      date: "30 Tháng 12, 2024",
      excerpt:
        '"Tính linh hoạt tuyệt vời" - Cựu sĩ quan Không quân Mỹ Christian D. Orr nói về mẫu máy bay huấn luyện đầu tiên trong lịch sử sản xuất tại Việt Nam.',
      image: pic6,
      link: "https://soha.vn/cuu-si-quan-my-viet-nam-ra-mat-may-bay-huan-luyen-co-2-diem-vuot-t-6c-my-mo-co-hoi-quy-cho-khong-quan-198241230064409619.htm",
      badge: "Classic",
      timestamp: new Date(2024, 11, 30).getTime(),
    },
    {
      id: "legacy-8",
      title: "Mong muốn “góp một viên gạch” vào nền sản xuất máy bay Việt Nam",
      date: "29 Tháng 1, 2025",
      excerpt:
        "Tại Triển lãm Quốc phòng quốc tế Việt Nam 2024, máy bay huấn luyện, tuần tra TP-150 lần đầu ra mắt và thu hút rất nhiều sự quan tâm của khách tham quan. Đáng chú ý, đây là chiếc máy bay đầu tiên do một công ty tư nhân trong nước phối hợp với đối tác Italy để sản xuất nhiều bộ phận quan trọng và lắp ráp thành phẩm tại Việt Nam.",
      image: pic7,
      link: "https://www.qdnd.vn/kinh-te/cac-van-de/mong-muon-gop-mot-vien-gach-vao-nen-san-xuat-may-bay-viet-nam-813723",
      badge: "Classic",
      timestamp: new Date(2025, 0, 29).getTime(),
    },
  ];

  // Merge and sort all items by timestamp
  const allNewsItems = [...dynamicItems, ...legacyNewsItems].sort(
    (a, b) => b.timestamp - a.timestamp
  );

  return (
    <>
      <SubHeader
        title="Tin Tức"
        breadcrumbs={[
          { label: "Trang Chủ", href: "/" },
          { label: "Tin Tức", href: "/press" },
        ]}
        backgroundImage={subheaderimage}
      />
      <div className="container mx-auto px-4 py-16">
        <NewsPage newsItems={allNewsItems} />
      </div>
    </>
  );
}
