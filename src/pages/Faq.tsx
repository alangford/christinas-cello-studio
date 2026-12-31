import { FreeLesson } from "../components/FreeLesson";
import { PageHeader } from "../components/PageHeader";
import { routeMeta } from "../content/site";
import { usePageMeta } from "../usePageMeta";

const faqs = [
  {
    question: "What is the age range you teach?",
    answer:
      "I teach more adults than kids, although I love teaching any age. It is never too late to start, and I can help you get there.",
  },
  {
    question: "Do you teach out of Suzuki?",
    answer:
      "I teach Suzuki 1-4, but I white out the fingerings to help students focus on the notes and learn to read music faster. My students become strong sight-readers.",
  },
  {
    question: "Do you do recitals?",
    answer:
      "We do about two recitals a year: a formal one in the fall with a piano accompanist, and one in the spring at a park.",
  },
  {
    question: "Do all your students have to participate in the recitals?",
    answer:
      "Everyone in my studio has taken part so far. Performing takes some courage, and it is great motivation to polish a piece and share it with family and friends.",
  },
  {
    question: "Do you teach lessons bi-weekly?",
    answer: "I always teach lessons once a week in order to get noticeable and motivating progress.",
  },
  {
    question: "When do you teach lessons?",
    answer: "I currently teach lessons in the afternoons and evenings Monday through Thursday.",
  },
];

export default function Faq() {
  usePageMeta(routeMeta("/about-1"));

  return (
    <>
      <PageHeader title="Frequently asked questions" />
      <section className="section section--after-title">
        <div className="container">
          <dl className="rows">
            {faqs.map(({ question, answer }) => (
              <div className="row" key={question}>
                <dt className="row__title">{question}</dt>
                <dd className="row__body">{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <FreeLesson />
    </>
  );
}
