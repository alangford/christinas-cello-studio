import { Link } from "react-router";

// The invitation that closes most pages, just above the footer.
export function FreeLesson() {
  return (
    <section className="invite">
      <div className="container invite__inner">
        <div>
          <h2 className="invite__title">Come try the cello</h2>
          <p className="invite__text">Your first lesson is free of charge.</p>
        </div>
        <Link className="button" to="/contact-me">
          Schedule a free first lesson
        </Link>
      </div>
    </section>
  );
}
