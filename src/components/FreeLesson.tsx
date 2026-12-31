import { Link } from "react-router";

// The invitation that closes most pages, just above the footer.
export function FreeLesson() {
  return (
    <section className="band">
      <div className="container band__inner">
        <div>
          <h2 className="band__title">Your first lesson is free</h2>
          <p className="band__text">Send a message to find a time that works for you.</p>
        </div>
        <Link className="button button--light" to="/contact-me">
          Schedule a free first lesson
        </Link>
      </div>
    </section>
  );
}
