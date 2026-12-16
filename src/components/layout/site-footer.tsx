"use client";
import Link from "next/link";
import { useGetSetting } from "@/features/settings/queries/use-setting-query";
export function SiteFooter() {
  const { data: setting } = useGetSetting();
  const settingData = setting ? [setting] : [];
  return (
    <div className="footer">
      <div className="footer__top">
        <ul>
          <li>
            <div className="footer__icon">
              <span aria-hidden="true">?</span>
            </div>
            <p>
              {settingData[0]?.phone ? settingData[0].phone : "03.999.78686"}
            </p>
          </li>
          <li>
            <div className="footer__icon">
              <span aria-hidden="true">?</span>
            </div>
            <p>
              {settingData[0]?.email
                ? settingData[0].email
                : "mgtahanoi@gmail.com"}
            </p>
          </li>
          <li>
            <div className="footer__icon">
              <span aria-hidden="true">?</span>
            </div>
            <p>
              {settingData[0]?.fb
                ? settingData[0].fb
                : "Tiếng Anh Cho Học Sinh Cấp 2 Mất Gốc"}
            </p>
          </li>
        </ul>
      </div>

      <div className="footer__main">
        <div className="about-us">
          <h2>VỀ MGTA</h2>
          <div className="list-box"></div>
          <ul>
            <li>
              <Link href="/aboutUs">Về chúng tôi</Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <Link href="/feedback">Đánh giá từ học viên</Link>
            </li>
          </ul>
        </div>
        <div className="about-us">
          <h2>QUY ĐỊNH & ĐIỀU KHOẢN</h2>
          <div className="list-box"></div>
          <ul>
            <li>
              <a href="#">Điều khoản</a>
            </li>
            <li>
              <a href="#">Quy định thành viên</a>
            </li>
            <li>
              <a href="#">Quy định và chính sách chung</a>
            </li>
            <li>
              <a href="#">
                Chính sách bảo vệ thông tin cá nhân của người tiêu dùng
              </a>
            </li>
          </ul>
        </div>
        <div className="about-us">
          <h2>CHĂM SÓC KHÁCH HÀNG</h2>
          <div className="list-box"></div>
          <ul>
            <li>
              <p>
                <b>Hotline:</b>{" "}
                {settingData[0]?.phone ? settingData[0].phone : "03.999.78686"}
              </p>
            </li>
            <li>
              <p>
                <b>Giờ làm việc</b>: 9:00 - 22:00 (Tất cả các ngày bao gồm cả
                Lễ, Tết)
              </p>
            </li>
            <li>
              <p>
                <b>Email:</b>
                {settingData[0]?.email
                  ? settingData[0].email
                  : "mgtahanoi@gmail.com"}
              </p>
            </li>
            <li>
              <p>
                <Link
                  href={"https://henruysun2511.github.io/developer/test.html"}
                >
                  <b>Tác giả</b>
                </Link>
              </p>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        © 2025. Bản quyền thuộc về Tác giả. Nghiêm cấm sao chép dưới mọi hình
        thức.
      </div>
    </div>
  );
}
