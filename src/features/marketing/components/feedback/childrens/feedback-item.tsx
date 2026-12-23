export interface FeedbackEntry {
  name: string;
  stars: string;
  text: string;
}
export function FeedbackItem({ name, stars, text }: FeedbackEntry) {
  // "Minh Anh – Lớp 7" → "A"
  const initial = name.split(" – ")[0].split(" ").at(-1)?.[0];
  return (
    <div className="feedback__item">
      <span className="feedback__avatar" aria-hidden="true">
        {initial}
      </span>
      <div>
        <h4>{name}</h4>
        <div className="stars">{stars}</div>
        <p>{text}</p>
      </div>
    </div>
  );
}
