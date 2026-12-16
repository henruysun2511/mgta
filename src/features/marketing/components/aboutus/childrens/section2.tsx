import { Grid, GridCell } from "@/components/common/marketing-layout";
import { Container as Container } from "@/components/common/marketing-layout";
import { Title } from "@/components/common/marketing-layout";

export default function Section2() {
  return (
    <>
      <div className="about-us__section-2">
        <Container>
          <Title
            title={"Số liệu nổi bật"}
            subtitle={"Cô và trò cùng đạt được"}
          />
          <Grid gutter={[24, 24]} align="middle">
            <GridCell xs={24} md={12}>
              <div className="section-2__box">
                <h1>90%</h1>
                <p>Học sinh cải thiện điểm số sau 1 học kỳ</p>
              </div>
            </GridCell>
            <GridCell xs={24} md={12}>
              <div
                className="section-2__box"
                style={{ backgroundColor: "#69dfe1" }}
              >
                <h1>95%</h1>
                <p>Học sinh cảm thấy tự tin hơn khi học Tiếng Anh</p>
              </div>
            </GridCell>
            <GridCell xs={24} md={12}>
              <div
                className="section-2__box"
                style={{ backgroundColor: "#f6c964" }}
              >
                <h1>95%</h1>
                <p>
                  Học sinh và phụ huynh hài lòng với chất lượng dạy và học khi
                  học tại lớp học MGTA
                </p>
              </div>
            </GridCell>
            <GridCell xs={24} md={12}>
              <div className="section-2__box">
                <h1>6+</h1>
                <p>
                  Là số năm MGTA đã đồng hành cùng với rất nhiều thế hệ học sinh
                </p>
              </div>
            </GridCell>
          </Grid>
        </Container>
      </div>
    </>
  );
}
