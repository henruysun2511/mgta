import { Container, Title } from "@/components/common/marketing-layout";
import { FeedbackItem, type FeedbackEntry } from "./feedback-item";

const reviews: FeedbackEntry[] = [
  {
    name: "Minh Anh – Lớp 7",
    stars: "⭐⭐⭐⭐⭐",
    text: "Trước khi học em không biết bắt đầu từ đâu, nhưng sau khoá học với cô Trà em đã tự tin hơn rất nhiều. Bài giảng dễ hiểu và rất tận tâm ạ!",
  },
  {
    name: "Quốc Khánh – Lớp 9",
    stars: "⭐⭐⭐⭐",
    text: "Em thích nhất là cô chữa bài kỹ và luôn khuyến khích học sinh hỏi lại nếu chưa hiểu. Sau khóa học em lên được 7.5 điểm tiếng Anh!",
  },
  {
    name: "Lan Hương – Lớp 8",
    stars: "⭐⭐⭐⭐⭐",
    text: "Em từng mất gốc tiếng Anh, giờ thì đã nắm chắc ngữ pháp và biết cách học từ vựng hiệu quả. Cảm ơn cô rất nhiều!",
  },
  {
    name: "Hoàng Nam – Lớp 9",
    stars: "⭐⭐⭐⭐",
    text: "Khoá học giúp em lấy lại căn bản, đặc biệt là phần cô cho luyện tập thêm ở nhà rất hữu ích. Giờ em tự tin hơn trước khi thi vào 10.",
  },
  {
    name: "Minh Hoàng – Lớp 8",
    stars: "⭐⭐⭐⭐⭐",
    text: "Trước đây em toàn đoán bừa trong bài kiểm tra 😭 Sau khóa học này thì hiểu bản chất hơn nhiều, cô giải thích kỹ mà vui tính nữa. Em bắt đầu thích học lại rồi!",
  },
  {
    name: "Gia Hưng – Lớp 7",
    stars: "⭐⭐⭐⭐⭐",
    text: "Cô dạy kỹ và dễ hiểu, có lúc em hỏi mấy câu “ngớ ngẩn” mà cô vẫn kiên nhẫn trả lời 😂",
  },
  {
    name: "Phương Anh – Lớp 6",
    stars: "⭐⭐⭐⭐⭐",
    text: "Cô nhẹ nhàng lắm, dạy từng chút một nên em không thấy áp lực. Giờ mỗi lần làm bài được điểm cao là em nhớ tới cô 😆",
  },
];

export default function Section4() {
  return (
    <div className="feedback__section-4" id="hocvien">
      <Container>
        <Title
          title="Feedback từ học viên"
          subtitle="Lắng nghe chia sẻ thực tế từ những học sinh đã tham gia lớp học"
        />
        <div className="feedback__list">
          {reviews.map((item) => (
            <FeedbackItem key={item.name} {...item} />
          ))}
        </div>
      </Container>
    </div>
  );
}
