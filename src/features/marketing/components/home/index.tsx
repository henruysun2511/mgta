import Link from "next/link";
import { HomeBlog } from "./home-blog";
import { HomeFaq } from "./home-faq";
import { Reveal } from "./reveal";
import { ZoomIllustration, TeacherIllustration } from "./illustrations";
import { TrialSection } from "./trial-section";
import styles from "./home.module.css";

export default function Home() {
  return (
    <div className={styles.home} id="top" data-home>
      <Reveal>
        <div className={styles.hero}>
          <div className={styles.container}>
            <div>
              <h1>
                Tiếng Anh cấp 2 mất gốc? Học lại từ đầu,{" "}
                <span>lên điểm thật</span>
              </h1>
              <ul className={styles.courseFacts}>
                <li>Lớp 6, 7, 8, 9</li>
                <li>Online qua Zoom</li>
                <li>2 buổi/tuần, 90 phút</li>
                <li>Bám sát SGK Global Success</li>
              </ul>
              <p className={styles.lead} style={{ margin: "-8px 0 28px" }}>
                Học lại từ nền tảng trong nhóm 5 đến 7 bạn, với cô giáo theo sát
                và đánh giá tiến bộ của từng em trong học kỳ.
              </p>
              <div className={styles.actions}>
                <a className={styles.button} href="#dangky">
                  Đăng ký học thử ngay
                </a>
                <a
                  className={styles.button + " " + styles.buttonOutline}
                  href="#hocphi"
                >
                  Xem học phí
                </a>
              </div>
            </div>
            <div style={{ position: "relative" }}>
              <div className={styles.worksheet}>
                <span className={styles.tape}></span>
                <div
                  className={styles.worksheetTitle + " " + styles.handwriting}
                >
                  Bài kiểm tra mẫu · Tiếng Anh 7
                </div>
                <div
                  className={
                    styles.worksheetQuestion + " " + styles.handwriting
                  }
                >
                  1. She <b>goes</b> to school every day.<em>✓</em>
                </div>
                <div
                  className={
                    styles.worksheetQuestion + " " + styles.handwriting
                  }
                >
                  2. They <b>are playing</b> football now.<em>✓</em>
                </div>
                <div
                  className={
                    styles.worksheetQuestion + " " + styles.handwriting
                  }
                >
                  3. There <b>is</b> two books on the desk.
                  <em style={{ fontSize: "22px" }}>sửa: are</em>
                </div>
                <div
                  className={
                    styles.worksheetQuestion + " " + styles.handwriting
                  }
                >
                  4. I <b>have lived</b> here since 2020.<em>✓</em>
                </div>
                <div className={styles.score + " " + styles.handwriting}>
                  <span className={styles.previousScore}>3,4</span>
                  <span className={styles.newScore}>6,7</span>
                  <span className={styles.scoreNote}>Ví dụ tiến bộ</span>
                </div>
              </div>
              <div
                className={
                  styles.sticker +
                  " " +
                  styles.progressSticker +
                  " " +
                  styles.handwriting
                }
              >
                Mỗi tháng đều có bài kiểm tra tiến độ
              </div>
              <div
                className={
                  styles.sticker +
                  " " +
                  styles.classSizeSticker +
                  " " +
                  styles.handwriting
                }
              >
                Sĩ số tối đa 7 bạn
              </div>
            </div>
          </div>
        </div>
      </Reveal>
      <Reveal>
        <div className={styles.stats}>
          <div className={styles.container}>
            <div>
              <b>90%</b>
              <p>học sinh cải thiện điểm số sau 1 học kì</p>
            </div>
            <div>
              <b>95%</b>
              <p>học sinh thấy tự tin hơn khi học tiếng Anh</p>
            </div>
            <div>
              <b>95%</b>
              <p>phụ huynh và học sinh hài lòng với chất lượng lớp</p>
            </div>
            <div>
              <b>6+</b>
              <p>năm đồng hành cùng nhiều thế hệ học sinh</p>
            </div>
          </div>
        </div>
      </Reveal>
      <Reveal>
        <section id="giatri">
          <div className={styles.container}>
            <div className={styles.valuesIntro}>
              <div>
                <h2>Giá trị cốt lõi của lớp học</h2>
                <p className={styles.lead}>
                  Cốt lõi là sự tận tâm, định hướng là sự tiến bộ của từng em.
                </p>
                <a
                  className={styles.button}
                  href="#dangky"
                  style={{ marginTop: "24px" }}
                >
                  Đặt lịch học thử
                </a>
              </div>
              <ZoomIllustration />
            </div>
            <div className={styles.valuesCards}>
              <div className={styles.valueCard}>
                <h3>Hiểu học viên, dạy từ gốc</h3>
                <p>
                  Mỗi em đều có thể giỏi tiếng Anh nếu bắt đầu đúng cách. Cô dạy
                  bằng sự thấu hiểu và kiên nhẫn, không chỉ truyền đạt kiến
                  thức.
                </p>
              </div>
              <div className={styles.valueCard}>
                <h3>Học thật, tiến bộ thật</h3>
                <p>
                  Không dạy mẹo đối phó. Kiến thức được xây chắc từ nền tảng để
                  em dùng tiếng Anh linh hoạt và tự nhiên.
                </p>
              </div>
              <div className={styles.valueCard}>
                <h3>Đồng hành, không bỏ ai lại</h3>
                <p>
                  Cô Trà theo sát tiến độ và động viên tinh thần để em không
                  thấy lạc lõng khi học online.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className={styles.compactSection}>
          <div className={styles.container}>
            <h2>Vì sao phụ huynh chọn MGTA?</h2>
            <div className={styles.benefits}>
              <div>
                <span className={styles.tick}>✓</span>
                <h3>Đội ngũ tận tâm, thân thiện</h3>
                <p>
                  Luôn lắng nghe và thấu hiểu để các em có hứng khởi khi học lại
                  từ đầu.
                </p>
              </div>
              <div>
                <span className={styles.tick}>✓</span>
                <h3>Phương pháp dễ hiểu, dễ nhớ</h3>
                <p>
                  Hệ thống hóa ngữ pháp và có cách học riêng cho từng kĩ năng,
                  đúc kết từ 6 năm kinh nghiệm.
                </p>
              </div>
              <div>
                <span className={styles.tick}>✓</span>
                <h3>Bám sát chương trình phổ thông</h3>
                <p>
                  Học sinh vững kiến thức nền, đạt điểm trung bình khá trong các
                  bài kiểm tra trên lớp.
                </p>
              </div>
              <div>
                <span className={styles.tick}>✓</span>
                <h3>Kho học liệu, bài tập đa dạng</h3>
                <p>Luyện tập đều mỗi ngày giúp nhớ lâu và tiến bộ từng tuần.</p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className={styles.ecosystem}>
          <div className={styles.container}>
            <h2>Một hệ sinh thái học tiếng Anh cho người mất gốc</h2>
            <div className={styles.ecosystemGrid}>
              <div>
                <h3>Hơn một lớp học</h3>
                <p>
                  Bài giảng chất lượng, bài tập cá nhân hóa, kiểm tra tiến độ và
                  đội ngũ hỗ trợ sát sao.
                </p>
              </div>
              <div>
                <h3>Vượt qua nỗi sợ tiếng Anh</h3>
                <p>
                  MGTA đã đồng hành với nhiều học sinh từng mất gốc hoặc mất
                  động lực học tiếng Anh.
                </p>
              </div>
              <div>
                <h3>Học ở bất cứ đâu</h3>
                <p>
                  Không cần ở thành phố lớn, em vẫn học được qua Zoom ở bất kì
                  nơi đâu.
                </p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="hocphi">
          <div className={styles.container}>
            <h2>Thông tin lớp học và học phí</h2>
            <div className={styles.tuitionGrid}>
              <dl>
                <div>
                  <dt>Hình thức</dt>
                  <dd>Học online qua Zoom</dd>
                </div>
                <div>
                  <dt>Sĩ số</dt>
                  <dd>Nhóm nhỏ, tối đa 5 đến 7 bạn mỗi lớp</dd>
                </div>
                <div>
                  <dt>Giáo trình</dt>
                  <dd>
                    SGK Global Success, bám sát chương trình học trên lớp.
                  </dd>
                </div>
                <div>
                  <dt>Học tăng cường</dt>
                  <dd>
                    Miễn phí vào Chủ nhật (16h30 đến 18h) trước kì thi giữa kì
                    và cuối kì. Phụ huynh liên hệ trước để đặt lịch
                  </dd>
                </div>
                <div>
                  <dt>Đóng học phí</dt>
                  <dd>
                    Từ ngày 1 đến ngày 12 hằng tháng, tính theo số buổi học
                    trong tháng
                  </dd>
                </div>
                <div>
                  <dt>Nghỉ học</dt>
                  <dd>
                    Nghỉ có lí do được học bù 1:1 hoặc học ghép lớp khác. Không
                    đăng kí học bù thì trừ trực tiếp vào học phí
                  </dd>
                </div>
              </dl>
              <div className={styles.tuitionTicket}>
                <small
                  className={styles.handwriting}
                  style={{ fontSize: "22px" }}
                >
                  Học phí
                </small>
                <b>150.000đ</b>
                <small>mỗi buổi 90 phút</small>
                <a
                  className={styles.button + " " + styles.buttonOutline}
                  href="#dangky"
                  style={{ width: "100%", textAlign: "center" }}
                >
                  Học thử miễn phí trước
                </a>
                <ul>
                  <li>Học 1:1 khoảng 4 đến 5 buổi trước khi vào lớp nhóm</li>
                  <li>Có bài kiểm tra mỗi tháng</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="quytrinh" className={styles.compactSection}>
          <div className={styles.container}>
            <h2>Đăng ký học đơn giản như thế này thôi</h2>
            <ol className={styles.steps}>
              <li>
                <h3>Đăng ký</h3>
                <p>Điền thông tin nhanh chóng chỉ với vài thao tác.</p>
              </li>
              <li>
                <h3>Học thử 1:1 và tư vấn</h3>
                <p>
                  MGTA xếp lịch học thử online miễn phí để nhận xét và lập kế
                  hoạch học cụ thể.
                </p>
              </li>
              <li>
                <h3>Xác nhận</h3>
                <p>Xác nhận thông tin và sẵn sàng học thử.</p>
              </li>
              <li>
                <h3>Tham gia lớp học</h3>
                <p>Em được đánh giá và nhận lộ trình học phù hợp.</p>
              </li>
              <li>
                <h3>Bắt đầu học</h3>
                <p>Theo dõi sự tiến bộ qua từng buổi học.</p>
              </li>
            </ol>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="chuongtrinh" className={styles.curriculumSection}>
          <div className={styles.container}>
            <h2>Chương trình cho học sinh cấp 2 mất gốc</h2>
            <p className={styles.lead}>
              Củng cố toàn bộ nền tảng từ căn bản nhất: ngữ pháp, từ vựng và kĩ
              năng làm bài, dễ hiểu và phù hợp mọi trình độ.
            </p>
            <div className={styles.curriculumGrid}>
              <div className={styles.curriculumCard}>
                <h3>Lịch học (ví dụ lớp 6)</h3>
                <div className={styles.scheduleSlot}>
                  <b>Ca tối Thứ 3 và Thứ 6</b>
                  <span>19:30 đến 21:00, 5 đến 7 học sinh</span>
                </div>
                <div className={styles.scheduleSlot + " " + styles.extraSlot}>
                  <b>Ca tăng cường Chủ nhật</b>
                  <span>16:30 đến 18:00, ôn tập miễn phí trước kì thi</span>
                </div>
                <h3 style={{ margin: "22px 0 4px" }}>Bài tập mẫu</h3>
                <div className={styles.sampleExercise}>
                  <span>
                    Unit 1: My New School, thì hiện tại đơn
                    <br />
                    <small>30 phút, 20 câu</small>
                  </span>
                  <span className={styles.exerciseTag}>Grammar</span>
                </div>
                <div className={styles.sampleExercise}>
                  <span>
                    Unit 2: My House, giới từ chỉ nơi chốn
                    <br />
                    <small>25 phút, 15 câu</small>
                  </span>
                  <span className={styles.exerciseTag}>Vocabulary</span>
                </div>
                <Link className={styles.relatedLink} href="/curriculum">
                  Xem chương trình học
                </Link>
              </div>
              <div className={styles.curriculumCard}>
                <h3>Sau khóa học, em sẽ</h3>
                <ul>
                  <li>Cải thiện kết quả qua từng bài kiểm tra trên lớp</li>
                  <li>Tự tin khi làm bài kiểm tra, bài thi trên lớp</li>
                  <li>Mở rộng vốn từ vựng trong chương trình cấp 2</li>
                  <li>Làm bài đọc hiểu tốt hơn, nắm vững ngữ pháp cơ bản</li>
                  <li>Gửi đề cương để cô hướng dẫn trước kì thi</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="giaovien">
          <div className={styles.container + " " + styles.teacher}>
            <div className={styles.portrait}>
              <TeacherIllustration />
              <i className={styles.handwriting}>Cô Trà và đội ngũ MGTA</i>
            </div>
            <div>
              <h2>Cô Trà và đội ngũ MGTA</h2>
              <ul className={styles.credentials}>
                <li>
                  Tốt nghiệp các chương trình liên kết quốc tế, chất lượng cao
                  tại ĐH Kinh Tế, ĐH Ngoại Ngữ, ĐH Sư Phạm
                </li>
                <li>Chứng chỉ IELTS 7.0+</li>
                <li>
                  6 năm chuyên dạy tiếng Anh mất gốc cho học sinh lớp 6 đến 9
                  theo SGK Global Success
                </li>
                <li>2 năm dạy chương trình Cambridge tại Vinschool tiểu học</li>
              </ul>
              <div className={styles.teacherValues}>
                <span>Tận tâm</span>
                <span>Giá trị thật</span>
                <span>Thấu hiểu</span>
                <span>Phát triển bền vững</span>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="feedback" className={styles.compactSection}>
          <div className={styles.container}>
            <h2>Học sinh nói gì về lớp MGTA?</h2>
            <p className={styles.lead}>
              Những chia sẻ thật từ hành trình học cùng cô và các bạn.
            </p>
            <div className={styles.feedbackWall}>
              <div className={styles.feedbackNote}>
                <p className={styles.handwriting}>
                  Em từng mất gốc tiếng Anh, giờ thì đã nắm chắc ngữ pháp và
                  biết cách học từ vựng hiệu quả. Cảm ơn cô rất nhiều!
                </p>
                <span className={styles.stars}>★★★★★</span>
                <b>Thanh Tâm, lớp 8</b>
              </div>
              <div className={styles.feedbackNote}>
                <p className={styles.handwriting}>Cô giảng hay quá ạ!</p>
                <span className={styles.stars}>★★★★★</span>
                <b>Trường Duy, lớp 9</b>
              </div>
              <div className={styles.feedbackNote}>
                <p className={styles.handwriting}>Tuyệt vời</p>
                <span className={styles.stars}>★★★★★</span>
                <b>Hồng Phúc, lớp 7</b>
              </div>
            </div>
            <Link className={styles.relatedLink} href="/feedback">
              Xem thêm feedback
            </Link>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <HomeBlog />
      </Reveal>

      <Reveal>
        <HomeFaq />
      </Reveal>

      <Reveal>
        <TrialSection />
      </Reveal>
    </div>
  );
}
