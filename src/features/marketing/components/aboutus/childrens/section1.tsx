import Link from "next/link";
import { Container } from "@/components/common/marketing-layout";
export default function Section1() {
  return (
    <div className="about-us__section-1">
      <Container>
        <div className="section-1__wrap">
          <div className="section-1__content">
            <h1>Giỏi tiếng Anh – Mở cánh cửa thế giới!</h1>
            <h3>
              Khóa học tiếng Anh online dành riêng cho học sinh mất gốc. Bắt đầu
              ngay hôm nay!
            </h3>
            <Link href="/auth/register" className="marketing-button">
              Đăng ký học thử ngay
            </Link>
          </div>
          <img
            src="/assets/images/bigben.webp"
            alt=""
            width={408}
            height={612}
          />
        </div>
      </Container>
    </div>
  );
}
