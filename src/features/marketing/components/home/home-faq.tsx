"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useId, useState } from "react";
import styles from "./home.module.css";

const questions = [
  {
    question: "Con tôi mất gốc nặng, có theo kịp không?",
    answer:
      "Em được học 1:1 khoảng 4 đến 5 buổi để lấp phần hổng trước khi vào lớp nhóm, nên có thể bắt nhịp thoải mái.",
  },
  {
    question: "Học thử có mất phí không?",
    answer:
      "Không. Buổi học thử online 1:1 hoàn toàn miễn phí, cuối buổi cô tư vấn lộ trình cụ thể để cải thiện điểm số.",
  },
  {
    question: "Con nghỉ học thì học phí tính thế nào?",
    answer:
      "Nghỉ có lí do sẽ được học bù 1:1 hoặc ghép lớp khác. Nếu không đăng kí học bù, buổi đó được trừ vào học phí.",
  },
  {
    question: "Phụ huynh theo dõi kết quả của con bằng cách nào?",
    answer:
      "Mỗi tháng có bài kiểm tra, sau kì thi giữa kì và cuối kì cô trao đổi với phụ huynh để điều chỉnh lộ trình.",
  },
];

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const reducedMotion = useReducedMotion();
  return (
    <div className={styles.faqItem}>
      <button
        className={styles.faqTrigger}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        {question}
        <span aria-hidden="true">{open ? "–" : "+"}</span>
      </button>
      <div id={id}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              className={styles.faqAnswer}
              initial={reducedMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.25 }}
            >
              <p>{answer}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function HomeFaq() {
  return (
    <section id="hoidap" className={styles.compactSection}>
      <div className={styles.container}>
        <h2>Câu hỏi thường gặp</h2>
        {questions.map((item) => (
          <FaqItem key={item.question} {...item} />
        ))}
      </div>
    </section>
  );
}
