import { Link } from "react-router";
import { PageHeader } from "../components/PageHeader";
import { Rates } from "../components/Rates";
import { routeMeta } from "../content/site";
import { usePageMeta } from "../usePageMeta";

const notes = [
  {
    title: "Once a week",
    text: "I do lessons once a week with everyone and I recommend most students to do 45 minutes, unless the student is very young and just starting, or if they are very advanced.",
  },
  {
    title: "The same price every month",
    text: "I prorate the first month, but otherwise I charge the same amount each month regardless of whether: we have a recital, we have a studio break, you forgot to reschedule a lesson, there's 5 weeks in one month, you actually just want to play magic all summer instead of practicing, etc.",
  },
  {
    title: "Due by the 5th",
    text: "Payments for the following month’s lessons are due by the 5th of each month. I send out a request through stripe on the first of each month and on the 5th I charge a $15 late fee.",
  },
];

export default function Pricing() {
  usePageMeta(routeMeta("/lessons"));

  return (
    <>
      <PageHeader title="Pricing" intro="Start with a free first lesson!" image="pricing" focus="50% 45%">
        <Link className="button" to="/contact-me">
          Schedule a free first lesson
        </Link>
      </PageHeader>
      <section className="section section--first">
        <div className="container">
          <h2 className="section__title">Monthly pricing</h2>
          <Rates />
          <div className="notes">
            {notes.map(({ title, text }) => (
              <div key={title}>
                <h3 className="notes__title">{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
