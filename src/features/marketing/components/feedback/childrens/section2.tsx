const feedback10 = "/assets/images/feedbacks/feedback10.webp";
const feedback11 = "/assets/images/feedbacks/feedback11.webp";
const feedback12 = "/assets/images/feedbacks/feedback12.webp";
const feedback13 = "/assets/images/feedbacks/feedback13.webp";
const feedback14 = "/assets/images/feedbacks/feedback14.webp";
const feedback15 = "/assets/images/feedbacks/feedback15.webp";
const feedback16 = "/assets/images/feedbacks/feedback16.webp";
import { Container as Container2 } from "@/components/common/marketing-layout";
import { Title } from "@/components/common/marketing-layout";
export default function Section2() {
  return (
    <>
      <div className="feedback__section-2">
        <Container2>
          <Title
            title={"Cùng vô vàn những feedback tích cực khác!"}
            subtitle={"Lớp học Tiếng Anh ONLINE mất gốc cho học sinh cấp 2"}
          />
          <div className="section-2__image-list">
            <img
              src={feedback10}
              alt="Feedback của học sinh MGTA"
              loading="lazy"
            />
            <img
              src={feedback11}
              alt="Feedback của học sinh MGTA"
              loading="lazy"
            />
            <img
              src={feedback12}
              alt="Feedback của học sinh MGTA"
              loading="lazy"
            />
            <img
              src={feedback13}
              alt="Feedback của học sinh MGTA"
              loading="lazy"
            />
            <img
              src={feedback14}
              alt="Feedback của học sinh MGTA"
              loading="lazy"
            />
            <img
              src={feedback15}
              alt="Feedback của học sinh MGTA"
              loading="lazy"
            />
            <img
              src={feedback16}
              alt="Feedback của học sinh MGTA"
              loading="lazy"
            />
          </div>
        </Container2>
      </div>
    </>
  );
}
