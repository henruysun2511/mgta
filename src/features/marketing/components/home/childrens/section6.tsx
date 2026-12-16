import { BookOpen, GraduationCap, Sparkles } from "lucide-react";
import { Container as Container2 } from "@/components/common/marketing-layout";
import { Title } from "@/components/common/marketing-layout";

export default function Section6() {
  return (
    <>
      <div className="home__section-6">
        <Title title={"Sơ lược về đội ngũ MGTA "} />
        <Container2>
          <div className="profile__wrap">
            <div className="profile__image">
              <div className="profile__box">Tận tâm</div>
              <div className="profile__box bx-0">Giá trị thật</div>
              <div className="profile__box bx-1">Thấu hiểu</div>
              <div className="profile__box bx-2">
                Phát triển <br /> bền vững
              </div>
            </div>
            <div className="profile__content">
              <h3>
                <strong>Không còn</strong> sợ Tiếng Anh nữa nhờ lớp học MGTA
              </h3>
              <ul className="profile__achieve">
                <li>
                  <div className="profile__icon">
                    <GraduationCap
                      aria-hidden="true"
                      className="inline-block size-6"
                    />
                  </div>
                  <p>
                    Tốt nghiệp các chương trình liên kết quốc tế, hệ quốc tế,
                    chất lượng cao các trường ĐH Kinh Tế, ĐH Ngoại Ngữ, ĐH Sư
                    Phạm...
                  </p>
                </li>
                <li>
                  <div className="profile__icon ic-1">
                    <Sparkles
                      aria-hidden="true"
                      className="inline-block size-6"
                    />
                  </div>
                  <p>Chứng chỉ IELTS 7.0+</p>
                </li>
                <li>
                  <div className="profile__icon ic-2">
                    <Sparkles
                      aria-hidden="true"
                      className="inline-block size-6"
                    />
                  </div>
                  <p>
                    6 năm chuyên dạy kèm tiếng anh mất gốc dành cho học sinh cấp
                    2 từ lớp 6-9 theo chương trình của BGD (sách giáo khoa
                    Global Success)
                  </p>
                </li>
                <li>
                  <div className="profile__icon ic-3">
                    <BookOpen
                      aria-hidden="true"
                      className="inline-block size-6"
                    />
                  </div>
                  <p>
                    2 Năm dạy kèm chương tình tiếng anh Cambridge Vinschool tiểu
                    học{" "}
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </Container2>
      </div>
    </>
  );
}
