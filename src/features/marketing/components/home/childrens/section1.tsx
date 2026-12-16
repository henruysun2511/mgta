"use client";
import { Facebook, Mail, Phone } from "lucide-react";
import Link from "next/link";
const girl = "/assets/images/girl.png";
import { useGetSetting } from "@/features/settings/queries/use-setting-query";
export default function Section1() {
  const { data: setting } = useGetSetting();
  const settingData = setting ? [setting] : [];

  return (
    <>
      <div className="home__section-1">
        <div className="section-1__wrap">
          <div className="section-1__content">
            <h1>Tuyển sinh lớp Tiếng anh mất gốc Cho học sinh cấp 2</h1>
            <div className="year-label">2025–2026</div>
            <ul className="checklist">
              <li>Tuyển sinh các lớp 6, 7, 8, 9</li>
              <li>Hình thức học: Online</li>
              <li>Chương trình học bám sát theo SGK</li>
              <li>Thời gian học: 2 buổi/tuần (1h30)</li>
              <li>
                Cam kết điểm số từ 3,4 điểm tăng lên 6,7+ điểm sau một học kì
              </li>
            </ul>
            <Link href={"/auth/register"}>
              <div className="button__regist">Đăng ký học thử ngay</div>
            </Link>
          </div>
          <div className="section-1__image">
            <div className="circle--dot">
              <div className="circle--pink">
                <img src={girl} alt="gv.png" />
              </div>
            </div>
            <div className="contact contact--1">
              <div className="contact__icon">
                <Phone aria-hidden="true" className="inline-block size-6" />
              </div>
              <div className="contact__info">
                <h3>Số điện thoại liên hệ</h3>
                <p>
                  {settingData[0]?.phone
                    ? settingData[0].phone
                    : "03.999.78686"}
                </p>
              </div>
            </div>
            <div className="contact contact--3">
              <div className="contact__icon">
                <Facebook aria-hidden="true" className="inline-block size-6" />
              </div>
              <div className="contact__info">
                <h3>Facebook</h3>
                <p>
                  {settingData[0]?.fb
                    ? settingData[0].fb
                    : "Tiếng Anh Cho Học Sinh Cấp 2 Mất Gốc"}
                </p>
              </div>
            </div>
            <div className="contact contact--2">
              <div className="contact__icon">
                <Mail aria-hidden="true" className="inline-block size-6" />
              </div>
              <div className="contact__info">
                <h3>Email</h3>
                <p>
                  {settingData[0]?.email
                    ? settingData[0].email
                    : "mgtahanoi@gmail.com"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
