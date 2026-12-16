"use client";
import { Grid, GridCell } from "@/components/common/marketing-layout";
import { Container as Container2 } from "@/components/common/marketing-layout";
import useViewport from "@/hooks/useViewport";

export default function Section3() {
  const viewPort = useViewport();
  const isMobile = viewPort.width <= 768;
  return (
    <>
      <div className="about-us__section-3">
        <Container2>
          <div className="section-3__wrap">
            <h1>TẠI SAO NÊN LỰA CHỌN LỚP HỌC MGTA?</h1>
            {isMobile ? (
              <>
                <Grid gutter={[70, 35]}>
                  <GridCell xs={24} sm={12} md={6}>
                    <div className="section-3__card">
                      <h3 className="card__title">
                        Đội ngũ MGTA tận tâm, thân thiện
                      </h3>
                      <div className="card__script">
                        Chúng tôi tin rằng sự tận tâm, chu đáo, luôn lắng nghe,
                        thấu hiểu học sinh là cách nhanh nhất để có thể hiểu và
                        truyền đạt cho các bạn niềm vui thích, hứng khởi trong
                        quá trình học lại từ đầu môn Tiếng Anh
                      </div>
                    </div>
                  </GridCell>
                  <GridCell xs={24} sm={12} md={6}>
                    <div className="section-3__card">
                      <h3 className="card__title">
                        Phương pháp dễ hiểu, hết nhớ
                      </h3>
                      <div className="card__script">
                        Với kinh nghiệm 6 năm, đã tiếp nhận và gỡ rối rất nhiều
                        trường hợp mất gốc tiếng anh. Chúng tôi đã có những
                        phưng pháp hệ thống hóa ngữ pháp, phương pháp đối với
                        từng kĩ năng để giúp các bạn học{" "}
                      </div>
                    </div>
                  </GridCell>
                  <GridCell xs={24} sm={12} md={6}>
                    <div className="section-3__card">
                      <h3 className="card__title">
                        Chương trình học bám sát chương trình phổ thông
                      </h3>
                      <div className="card__script">
                        Tại MGTA, chúng tôi luôn khuyến khích, đảm bảo rằng học
                        sinh năm được vững phần kiến thức cơ bản của chương
                        trình học phổ thông, đảm bảo điểm số các em đạt mức
                        trung bình - khá khi làm các bài kiểm tra trên trường
                        lớp
                      </div>
                    </div>
                  </GridCell>
                  <GridCell xs={24} sm={12} md={6}>
                    <div className="section-3__card">
                      <h3 className="card__title">
                        Kho học liệu, bài tập đa dạng
                      </h3>
                      <div className="card__script">
                        Để cải thiện điểm số tiếng Anh, điều quan trọng nhất
                        chính là luyện tập đều đặn mỗi ngày. Việc lặp lại và
                        thực hành thường xuyên sẽ giúp các bạn nắm vững kiến
                        thức, ghi nhớ lâu hơn và tiến bộ rõ rệt từng ngày.
                      </div>
                    </div>
                  </GridCell>
                </Grid>
              </>
            ) : (
              <Grid gutter={[70, 70]}>
                <GridCell xs={24} sm={12} md={6}>
                  <div className="section-3__card">
                    <div className="card__image">
                      <img
                        src="https://demo.careerprep.vn/wp-content/uploads/2021/11/watch-tv-8.jpg"
                        alt=""
                      />
                    </div>
                    <h3 className="card__title">
                      Đội ngũ MGTA tận tâm, thân thiện
                    </h3>
                    <div className="card__script">
                      Chúng tôi tin rằng sự tận tâm, chu đáo, luôn lắng nghe,
                      thấu hiểu học sinh là cách nhanh nhất để có thể hiểu và
                      truyền đạt cho các bạn niềm vui thích, hứng khởi trong quá
                      trình học lại từ đầu môn Tiếng Anh
                    </div>
                  </div>
                </GridCell>
                <GridCell xs={24} sm={12} md={6}>
                  <div className="section-3__card">
                    <h3 className="card__title">
                      Phương pháp dễ hiểu, hết nhớ
                    </h3>
                    <div className="card__script">
                      Với kinh nghiệm 6 năm, đã tiếp nhận và gỡ rối rất nhiều
                      trường hợp mất gốc tiếng anh. Chúng tôi đã có những phưng
                      pháp hệ thống hóa ngữ pháp, phương pháp đối với từng kĩ
                      năng để giúp các bạn học{" "}
                    </div>
                    <div className="card__image ci--1">
                      <img
                        src="https://t4.ftcdn.net/jpg/15/09/34/71/360_F_1509347173_g1Z1YGVTOQyOYP8e1J88phRoCqJ0JfH2.jpg"
                        alt=""
                      />
                    </div>
                  </div>
                </GridCell>
                <GridCell xs={24} sm={12} md={6}>
                  <div className="section-3__card">
                    <div className="card__image">
                      <img
                        src="https://tienziven.com/wp-content/uploads/2021/02/toi-uu-hinh-anh.jpg"
                        alt=""
                      />
                    </div>
                    <h3 className="card__title">
                      Chương trình học bám sát chương trình phổ thông
                    </h3>
                    <div className="card__script">
                      Tại MGTA, chúng tôi luôn khuyến khích, đảm bảo rằng học
                      sinh năm được vững phần kiến thức cơ bản của chương trình
                      học phổ thông, đảm bảo điểm số các em đạt mức trung bình -
                      khá khi làm các bài kiểm tra trên trường lớp
                    </div>
                  </div>
                </GridCell>
                <GridCell xs={24} sm={12} md={6}>
                  <div className="section-3__card">
                    <h3 className="card__title">
                      Kho học liệu, bài tập đa dạng
                    </h3>
                    <div className="card__script">
                      Để cải thiện điểm số tiếng Anh, điều quan trọng nhất chính
                      là luyện tập đều đặn mỗi ngày. Việc lặp lại và thực hành
                      thường xuyên sẽ giúp các bạn nắm vững kiến thức, ghi nhớ
                      lâu hơn và tiến bộ rõ rệt từng ngày.
                    </div>
                    <div className="card__image ci--1">
                      <img
                        src="data:image/jpeg;base64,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"
                        alt=""
                      />
                    </div>
                  </div>
                </GridCell>
              </Grid>
            )}
          </div>
        </Container2>
      </div>
    </>
  );
}
