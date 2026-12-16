import { Container as Container } from "@/components/common/marketing-layout";

export default function Section6() {
  return (
    <>
      <div className="about-us__section-6">
        <Container>
          <div className="section-6__wrap">
            <div className="section-6__content ct--1">
              <p>6 năm kinh nghiêm chuyên dạy cho học sinh mất gốc</p>
            </div>
            <div className="section-6__image">
              <img
                src="https://scontent.fhan14-3.fna.fbcdn.net/v/t1.15752-9/553633736_827279626499905_4403067579390005624_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=9f807c&_nc_eui2=AeHe9PelmGKcM788csiKMNCpdoatl2g1plR2hq2XaDWmVIUoFNXZ-zhSp9UDf6SToYxmkc0cuEc4LB9ah3rmAZ1W&_nc_ohc=APC1-u0smQ4Q7kNvwFWH83A&_nc_oc=AdnEsGb5qEegd2yRpersxlpy3L7-k7b2_SCRoVHdKqhMOhP8KogaaCYw9U44K-3Crt8ZKC-6xW3bpkylQeNw17RB&_nc_zt=23&_nc_ht=scontent.fhan14-3.fna&oh=03_Q7cD3gFRh_iFEJrBhDWfjWsGX89pGMNU968FEd8nYernfnNiMQ&oe=690AA91E"
                alt=""
              />
              <div className="section-6__quote">
                &quot;Tiếng Anh không khó, chỉ cần bắt đầu đúng cách – và bạn sẽ
                không đi một mình&quot;
              </div>
            </div>
            <div className="section-6__content">
              <div className="section-6__info">
                <h1>MS.NGUYỄN THU TRÀ</h1>
              </div>
              <div className="section-6__info if--1">Sáng lập MGTA English</div>
            </div>
          </div>
          <div className="section-6__profile">
            <div className="profile__box">
              <h2 className="profile__title" style={{ color: "#e88ec6" }}>
                Học tập
              </h2>
              <ul>
                <li>
                  Tốt nghiệp loại giỏi (Upper-second Division) ngành Quản Trị
                  Kinh Doanh - Chương trình liên kết quốc tế (Top-Up) University
                  of the West of England
                </li>
                <li>Chứng chỉ tiếng Anh TEG - Level 4</li>
              </ul>
            </div>

            <div className="profile__box">
              <h2 className="profile__title" style={{ color: "#69dfe1" }}>
                Kinh nghiệm
              </h2>
              <ul>
                <li>
                  6 năm chuyên dạy kèm tiếng Anh mất gốc dành cho học sinh cấp 2
                  từ lớp 6–9 theo chương trình của BGD (sách giáo khoa Global
                  Success)
                </li>
                <li>
                  2 năm dạy kèm chương trình tiếng Anh Cambridge Vinschool tiểu
                  học
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
