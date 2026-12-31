import { Link } from "react-router";
import { FreeLesson } from "../components/FreeLesson";
import { Img } from "../components/Img";
import { Rates } from "../components/Rates";
import { Strings } from "../components/Strings";
import { routeMeta } from "../content/site";
import { usePageMeta } from "../usePageMeta";

export default function Home() {
  usePageMeta(routeMeta("/"));

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <h1 className="hero__title">Cello lessons for any age or level</h1>
            <p className="hero__tagline">
              Weekly lessons with Christina Kenley in South Jordan, Utah. Your first one is free.
            </p>
            <div className="hero__actions">
              <Link className="button" to="/contact-me">
                Schedule a free first lesson
              </Link>
              <Link className="text-link text-link--light" to="/lessons">
                See pricing
              </Link>
            </div>
          </div>
          <Img name="hero" className="hero__photo" eager />
        </div>
        <Strings />
      </section>

      <section className="section">
        <div className="container split split--balanced split--center">
          <Img name="recordings" className="feature-image" alt="Christina playing the cello on a wooden bridge" />
          <div className="prose">
            <h2 className="section__title section__title--close">Hi, I&rsquo;m Christina</h2>
            <p>
              I started playing the cello when I was 8 years old and have loved it ever since! I earned a degree in Cello
              Performance at Brigham Young University and played in the Rogue Valley Symphony in Oregon.
            </p>
            <p>Now I teach in Utah, and I love thinking of ways to help my students progress.</p>
            <p className="link-row">
              <Link className="text-link" to="/about">
                Read my cello story
              </Link>
              <Link className="text-link" to="/sample-recordings">
                Hear me play
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container students">
          <Img
            name="testimonialBanner"
            className="feature-image"
            alt="A group of students and families outdoors with their cellos"
          />
          <figure className="quote">
            <blockquote className="quote__text quote__text--large">
              <p>
                &ldquo;She is very trustworthy, a great leader, and always seems to be happy. Her enthusiasm spreads to
                her students.&rdquo;
              </p>
            </blockquote>
            <figcaption className="quote__cite">Tina Lyon, parent</figcaption>
            <Link className="text-link" to="/student-testimonials">
              Read more from students
            </Link>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="container split split--balanced">
          <div className="prose">
            <h2 className="section__title section__title--close">Weekly lessons, one monthly price</h2>
            <p>
              I recommend 45 minutes for most students, unless they are very young and just starting, or very advanced.
            </p>
            <p className="link-row">
              <Link className="text-link" to="/lessons">
                How pricing works
              </Link>
              <Link className="text-link" to="/about-1">
                Common questions
              </Link>
            </p>
          </div>
          <Rates />
        </div>
      </section>

      <section className="section section--tight-top">
        <div className="container location">
          <Img name="location" className="location__map" alt="Map showing the studio in South Jordan, Utah" />
          <div className="location__copy">
            <h2 className="location__title">In South Jordan, Utah</h2>
            <p>I teach in the afternoons and evenings, Monday through Thursday.</p>
          </div>
        </div>
      </section>

      <FreeLesson />
    </>
  );
}
