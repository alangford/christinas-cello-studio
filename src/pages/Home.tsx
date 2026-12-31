import { Link } from "react-router";
import { Booking } from "../components/Booking";
import { Img } from "../components/Img";
import { Rates } from "../components/Rates";
import type { ImageKey } from "../content/images";
import { routeMeta } from "../content/site";
import { usePageMeta } from "../usePageMeta";

const credentials = [
  { title: "Cello Performance degree", detail: "Brigham Young University" },
  { title: "Orchestra experience", detail: "Rogue Valley Symphony, Oregon" },
  { title: "Every age and level", detail: "Children and adults, beginner to advanced" },
  { title: "Free first lesson", detail: "Try the cello before you decide" },
];

const expectations: Array<{ image: ImageKey; focus?: string; alt: string; title: string; text: string }> = [
  {
    image: "testimonialPortrait",
    focus: "50% 12%",
    alt: "Christina and a student smiling during a lesson",
    title: "A weekly lesson",
    text: "Lessons are 30, 45 or 60 minutes, once a week, so you make steady progress.",
  },
  {
    image: "notes",
    alt: "",
    title: "Goals that fit you",
    text: "We set your practice goals together, and I teach you how to practice well between lessons.",
  },
  {
    image: "recitalA",
    alt: "Students on stage at a studio recital",
    title: "Two recitals a year",
    text: "A formal recital in the fall with a piano accompanist, and an outdoor one in the spring.",
  },
];

export default function Home() {
  usePageMeta(routeMeta("/"));

  return (
    <>
      <section className="container">
        <div className="hero">
          <div>
            <h1 className="hero__title">Cello lessons in South Jordan, Utah</h1>
            <p className="hero__text">
              I&rsquo;m Christina Kenley. I teach children and adults, from complete beginners to advanced players.
            </p>
            <div className="actions">
              <Link className="button" to="/contact-me">
                Schedule a free first lesson
              </Link>
              <Link className="text-link" to="/lessons">
                View pricing
              </Link>
            </div>
          </div>
          <Img name="hero" className="hero__photo" eager />
        </div>
        <dl className="credentials">
          {credentials.map(({ title, detail }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section">
        <div className="container split">
          <Img name="recordings" className="photo" alt="Christina playing the cello on a wooden bridge" />
          <div className="prose">
            <h2 className="section__title">About Christina</h2>
            <p>
              I started playing the cello when I was 8 years old and have loved it ever since. I studied at Brigham Young
              University on a cello scholarship and earned a degree in Cello Performance.
            </p>
            <p>
              I taught in Oregon and played in the Rogue Valley Symphony before moving to Utah, where I now teach
              students of all ages.
            </p>
            <div className="actions">
              <Link className="text-link" to="/about">
                Read my story
              </Link>
              <Link className="text-link" to="/sample-recordings">
                Listen to recordings
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--stone">
        <div className="container">
          <h2 className="section__title section__head">What to expect</h2>
          <div className="expect">
            {expectations.map(({ image, focus, alt, title, text }) => (
              <article key={title}>
                <Img name={image} alt={alt} className="expect__photo" focus={focus} />
                <h3 className="expect__title">{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Img
            name="testimonialBanner"
            className="photo photo--group"
            alt="A group of students and families outdoors with their cellos"
          />
          <figure className="feature-quote">
            <blockquote>
              &ldquo;She is very trustworthy, a great leader, and always seems to be happy. Her enthusiasm spreads to her
              students.&rdquo;
            </blockquote>
            <figcaption className="feature-quote__aside">
              Tina Lyon, parent
              <Link className="text-link" to="/student-testimonials">
                Read all testimonials
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--after-title">
        <div className="container">
          <div className="section__head">
            <h2 className="section__title">Pricing</h2>
            <p className="section__intro">One price each month for a weekly lesson. Your first lesson is free.</p>
          </div>
          <Rates />
          <p className="after-rates">
            <Link className="text-link" to="/lessons">
              How pricing works
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--stone">
        <Booking
          title="Schedule your free first lesson"
          intro="Tell me who the lessons are for and any experience they have, and we can find a time."
        />
      </section>
    </>
  );
}
