import { Handshake, Sparkles, User } from "lucide-react";
import { Grid, GridCell } from "@/components/common/marketing-layout";

export default function Section3() {
  return (
    <>
      <div className="home__section-3">
        <div className="container-fluid">
          <Grid>
            <GridCell span={8}>
              <div
                className="section-3__content"
                style={{ backgroundColor: "#69dfe1" }}
              >
                <Handshake aria-hidden="true" className="inline-block size-6" />
                <h3>
                  Xây dựng hệ sinh thái học tập tiếng Anh cho người mất gốc
                </h3>
                <p>
                  Không chỉ là một lớp học, mà là một môi trường học tập toàn
                  diện, bao gồm: bài giảng chất lượng, bài tập rèn luyện cá nhân
                  hóa, hệ thống kiểm tra tiến độ và đội ngũ hỗ trợ sát sao.
                </p>
              </div>
            </GridCell>
            <GridCell span={8}>
              <div
                className="section-3__content"
                style={{ backgroundColor: "#f6c964" }}
              >
                <User aria-hidden="true" className="inline-block size-6" />
                <h3>
                  Hỗ trợ nhiều học sinh vượt qua nỗi sợ tiếng Anh trong vòng 7
                  năm qua
                </h3>
                <p>
                  Tạo ra thay đổi thực sự cho cộng đồng người học tiếng Anh ở
                  Việt Nam – đặc biệt là các bạn từng mất gốc, mất động lực.
                </p>
              </div>
            </GridCell>
            <GridCell span={8}>
              <div
                className="section-3__content"
                style={{ backgroundColor: "#e88ec6" }}
              >
                <Sparkles aria-hidden="true" className="inline-block size-6" />
                <h3>
                  Mở rộng mô hình học Lớp học tiếng Anh mất gốc dành cho học
                  sinh cấp 2
                </h3>
                <p>
                  Không cần ở thành phố lớn – bạn vẫn có thể học tiếng anh dù ở
                  bất kì nơi đâu
                </p>
              </div>
            </GridCell>
          </Grid>
        </div>
      </div>
    </>
  );
}
