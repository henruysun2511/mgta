import Link from "next/link";
const bigben = "/assets/images/bigben.png";
import { Container as Container2 } from "@/components/common/marketing-layout";
export default function Section1() {
  return (
    <>
      <div className="about-us__section-1">
        <Container2>
          <div className="section-1__wrap">
            <div className="section-1__content">
              <h1>Giỏi tiếng Anh – Mở cánh cửa thế giới!</h1>
              <h3>
                Khóa học tiếng Anh online dành riêng cho học sinh mất gốc. Bắt
                đầu ngay hôm nay!
              </h3>
              <div className="button__study">
                <Link href={"/auth/register"} style={{ color: "white" }}>
                  Đăng ký học thử ngay
                </Link>
              </div>
            </div>
            <div className="section-1__image">
              <img src={bigben} alt="bigben.png" />
            </div>
          </div>
        </Container2>
      </div>
    </>
  );
}
