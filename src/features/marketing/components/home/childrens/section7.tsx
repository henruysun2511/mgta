"use client";
import { Grid, GridCell } from "@/components/common/marketing-layout";
import { useRouter } from "next/navigation";
const fb1 = "/assets/images/feedbacks/feedback1.webp";
const fb2 = "/assets/images/feedbacks/feedback2.webp";
const fb3 = "/assets/images/feedbacks/feedback3.webp";
const fb4 = "/assets/images/feedbacks/feedback4.webp";
const fb5 = "/assets/images/feedbacks/feedback5.webp";
const fb6 = "/assets/images/feedbacks/feedback6.webp";
const fb7 = "/assets/images/feedbacks/feedback7.webp";
import { Container as Container2 } from "@/components/common/marketing-layout";
import { Title } from "@/components/common/marketing-layout";

export default function Section7() {
  const router = useRouter();
  return (
    <>
      <div className="home__section-7">
        <Container2>
          <Title
            title={"FEEDBACK TỪ HỌC VIÊN"}
            subtitle={"Những chia sẻ thật từ hành trình học cùng đội ngũ MGTA"}
          />

          <Grid gutter={10}>
            <GridCell span={6}>
              <div className="feedback__col">
                <p className="feedback__text">
                  Hành trình thay đổi bắt đầu từ một khóa học đúng đắn
                </p>
                <div className="feedback__image fb--1">
                  <img src={fb1} alt="feedback1.webp" />
                </div>
              </div>
            </GridCell>

            <GridCell span={12}>
              <div className="feedback__display--1">
                <div className="feedback__image fb--2">
                  <img src={fb2} alt="feedback2.webp" />
                </div>
                <div className="feedback__display--3">
                  <div className="feedback__image fb--3">
                    <p className="feedback__text txt--1">
                      Tiếng nói chân thật từ những người từng mất gốc và đã tiến
                      bộ.
                    </p>
                    <img src={fb3} alt="feedback3.webp" />
                  </div>
                </div>
              </div>
              <div className="feedback__display--2">
                <div className="feedback__image fb--4">
                  <img src={fb4} alt="feedback4.webp" />
                </div>
                <div className="feedback__image fb--5">
                  <img src={fb5} alt="feedback5.webp" />
                </div>
              </div>
            </GridCell>
            <GridCell span={6}>
              <div className="feedback__col--2">
                <div className="feedback__image fb--6">
                  <img src={fb6} alt="feedback6.webp" />
                </div>
                <div className="feedback__image fb--7">
                  <img src={fb7} alt="feedback7.webp" />
                </div>
                <div className="feedback__text txt--1">
                  Học xong rồi, giờ tụi em nói tiếng Anh cả ngày luôn!
                </div>
              </div>
            </GridCell>
          </Grid>

          <div className="feedback__button">
            <div
              className="button__watch-more"
              onClick={() => router.push("/feedback")}
            >
              Xem thêm feedback tại đây
            </div>
          </div>
        </Container2>
      </div>
    </>
  );
}
