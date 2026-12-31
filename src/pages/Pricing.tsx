import { FreeLesson } from "../components/FreeLesson";
import { PageHeader } from "../components/PageHeader";
import { Rates } from "../components/Rates";
import { routeMeta } from "../content/site";
import { usePageMeta } from "../usePageMeta";

const notes = [
  {
    title: "Once a week",
    text: "I teach everyone once a week. I recommend 45 minutes for most students, unless they are very young and just starting, or very advanced.",
  },
  {
    title: "The same price every month",
    text: "I prorate the first month. After that, the price is the same each month, regardless of recitals, studio breaks, months with five weeks, lessons you forgot to reschedule or how much you practice.",
  },
  {
    title: "Due by the 5th",
    text: "Payments for the following month’s lessons are due by the 5th of each month. I send a request through Stripe on the 1st, and I charge a $15 late fee on the 5th.",
  },
];

export default function Pricing() {
  usePageMeta(routeMeta("/lessons"));

  return (
    <>
      <PageHeader title="Pricing" intro="One price each month for a weekly lesson. Your first lesson is free." />
      <section className="section section--after-title">
        <div className="container">
          <Rates />
        </div>
      </section>
      <section className="section section--after-title">
        <div className="container notes">
          {notes.map(({ title, text }) => (
            <div key={title}>
              <h2 className="notes__title">{title}</h2>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <FreeLesson />
    </>
  );
}
