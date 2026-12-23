import { Container } from "@/components/common/marketing-layout";

const reasons = [
  {
    title: "Đội ngũ MGTA tận tâm, thân thiện",
    text: "Chúng tôi tin rằng sự tận tâm, chu đáo, luôn lắng nghe, thấu hiểu học sinh là cách nhanh nhất để có thể hiểu và truyền đạt cho các bạn niềm vui thích, hứng khởi trong quá trình học lại từ đầu môn Tiếng Anh",
    image: "/assets/images/gv.webp",
  },
  {
    title: "Phương pháp dễ hiểu, hết nhớ",
    text: "Với kinh nghiệm 6 năm, đã tiếp nhận và gỡ rối rất nhiều trường hợp mất gốc tiếng anh. Chúng tôi đã có những phưng pháp hệ thống hóa ngữ pháp, phương pháp đối với từng kĩ năng để giúp các bạn học",
    image:
      "https://t4.ftcdn.net/jpg/15/09/34/71/360_F_1509347173_g1Z1YGVTOQyOYP8e1J88phRoCqJ0JfH2.jpg",
  },
  {
    title: "Chương trình học bám sát chương trình phổ thông",
    text: "Tại MGTA, chúng tôi luôn khuyến khích, đảm bảo rằng học sinh năm được vững phần kiến thức cơ bản của chương trình học phổ thông, đảm bảo điểm số các em đạt mức trung bình - khá khi làm các bài kiểm tra trên trường lớp",
    image: "/assets/images/girl.webp",
  },
  {
    title: "Kho học liệu, bài tập đa dạng",
    text: "Để cải thiện điểm số tiếng Anh, điều quan trọng nhất chính là luyện tập đều đặn mỗi ngày. Việc lặp lại và thực hành thường xuyên sẽ giúp các bạn nắm vững kiến thức, ghi nhớ lâu hơn và tiến bộ rõ rệt từng ngày.",
    image: "/assets/images/studyTogether.webp",
  },
];

export default function Section3() {
  return (
    <div className="about-us__section-3">
      <Container>
        <h2>TẠI SAO NÊN LỰA CHỌN LỚP HỌC MGTA?</h2>
        <div className="section-3__list">
          {reasons.map(({ title, text, image }) => (
            <div key={title} className="section-3__card">
              <img src={image} alt="" loading="lazy" />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
