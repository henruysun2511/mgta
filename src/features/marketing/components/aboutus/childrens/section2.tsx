import { Container, Title } from "@/components/common/marketing-layout";

const stats = [
  ["90%", "Học sinh cải thiện điểm số sau 1 học kỳ"],
  ["95%", "Học sinh cảm thấy tự tin hơn khi học Tiếng Anh"],
  [
    "95%",
    "Học sinh và phụ huynh hài lòng với chất lượng dạy và học khi học tại lớp học MGTA",
  ],
  ["6+", "Là số năm MGTA đã đồng hành cùng với rất nhiều thế hệ học sinh"],
];

export default function Section2() {
  return (
    <div className="about-us__section-2">
      <Container>
        <Title title="Số liệu nổi bật" subtitle="Cô và trò cùng đạt được" />
        <div className="section-2__list">
          {stats.map(([value, text]) => (
            <div key={text} className="section-2__box">
              <strong>{value}</strong>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
