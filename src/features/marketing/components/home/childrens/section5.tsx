import { Container as Container } from "@/components/common/marketing-layout";

export default function Section5() {
  return (
    <>
      <div className="home__section-5">
        <h2 className="section-5__title">
          ĐĂNG KÝ HỌC - ĐƠN GIẢN NHƯ THẾ NÀY THÔI!
        </h2>
        <h3 className="section-5__subtitle">
          Step-by-step Registration Process
        </h3>
        <div className="line"></div>
        <Container>
          <div className="section-5__wrap">
            <div className="step__box">
              <div className="step__number">1</div>
              <div className="step__word">Đăng ký</div>
              <div className="step__content">
                Đăng ký nhanh chóng chỉ với vài thao tác.
              </div>
            </div>
            <div className="step__box">
              <div className="step__number">2</div>
              <div className="step__word">Học thử 1:1 & Tư vấn</div>
              <div className="step__content">
                MGTA nhận ngay thông tin đăng kí và xếp lịch học thử online Miễn
                phí 1:1 để tư vấn, nhận xét và đưa ra kế hoạch học tập cụ thể
              </div>
            </div>
            <div className="step__box">
              <div className="step__number">3</div>
              <div className="step__word">Xác nhận</div>
              <div className="step__content">
                Xác nhận thông tin và sẵn sàng học thử
              </div>
            </div>
            <div className="step__box">
              <div className="step__number">4</div>
              <div className="step__word">Tham gia lớp học</div>
              <div className="step__content">
                Đánh giá và đưa ra lộ trình học tập phù hợp
              </div>
            </div>
            <div className="step__box">
              <div className="step__number">5</div>
              <div className="step__word">Bắt đầu quá trình học</div>
              <div className="step__content">
                Theo dõi sự tiến bộ của bạn qua từng buổi học
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
