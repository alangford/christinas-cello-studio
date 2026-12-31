import { Booking } from "../components/Booking";
import { routeMeta } from "../content/site";
import { usePageMeta } from "../usePageMeta";

export default function Contact() {
  usePageMeta(routeMeta("/contact-me"));

  return (
    <section className="section section--stone">
      <Booking
        main
        title="Contact"
        intro="Contact me to try the cello and schedule your first lesson free of charge."
      />
    </section>
  );
}
