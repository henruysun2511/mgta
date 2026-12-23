import { Container } from "@/components/common/marketing-layout";
import { FeedbackItem, type FeedbackEntry } from "./feedback-item";

const highlights: FeedbackEntry[] = [
  { name: "Hồng Phúc – Lớp 7", stars: "⭐⭐⭐⭐⭐", text: "Tuyệt vời" },
  {
    name: "Trường Duy – Lớp 9",
    stars: "⭐⭐⭐⭐⭐",
    text: "Cô giảng hay quá ạ!",
  },
  {
    name: "Thanh Tâm – Lớp 8",
    stars: "⭐⭐⭐⭐⭐",
    text: "Em từng mất gốc tiếng Anh, giờ thì đã nắm chắc ngữ pháp và biết cách học từ vựng hiệu quả. Cảm ơn cô rất nhiều!",
  },
];

export default function Section1() {
  return (
    <div className="feedback__section-1">
      <Container>
        <div className="section-1__wrap">
          <div className="section-1__content">
            <h1>
              <span className="highlight">STUDENT</span> FEEDBACK
            </h1>
            <p>
              Học sinh mất gốc tiếng Anh đã lấy lại tự tin sau khi tham gia khóa
              học. Chúng tôi cam kết kèm cặp từng bạn đến khi tiến bộ rõ rệt.
            </p>
            <a href="#hocvien" className="marketing-button">
              LEARN MORE
            </a>
          </div>
          <div className="section-1__image">
            <img
              src="/assets/images/feedbackBanner.webp"
              alt=""
              width={442}
              height={564}
            />
            <img
              className="heart"
              src="/assets/images/heartIcon.webp"
              alt=""
              loading="lazy"
            />
          </div>
        </div>
        <div className="feedback__list">
          {highlights.map((item) => (
            <FeedbackItem key={item.name} {...item} />
          ))}
        </div>
      </Container>
    </div>
  );
}
