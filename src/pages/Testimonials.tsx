import { FreeLesson } from "../components/FreeLesson";
import { Img } from "../components/Img";
import type { ImageKey } from "../content/images";
import { PageHeader } from "../components/PageHeader";
import { routeMeta } from "../content/site";
import { usePageMeta } from "../usePageMeta";

// Add more entries here. A blank line in a quote starts a new paragraph.
const testimonials: Array<{ quote: string; name: string; image: ImageKey }> = [
  {
    quote:
      "If anyone is looking for a cello teacher in the south and west side of the greater SLC Valley (beginner - advanced, child - adult, playing for fun - college entrance auditions, AND ANYTHING in between) I highly recommend Christina. She is not only accomplished in her art and technique, she is supportive and positive and engaging - and let's face it tough when she needs to be with a student. She is a JOY to have as a teacher/mentor.",
    name: "Mina, student",
    image: "testimonialPortrait",
  },
    {
    quote:
      "Christina is a very knowledgeable and fun string teacher.  She is a great motivator, and teaches her students not only great technique but also to play with emotion.  She has excelled at cello performance in her college studies, and continues to improve her skills by choosing challenging pieces to study herself. She is very trustworthy, a great leader, and always seems to be happy.  Her enthusiasm spreads to her students.",
    name: "Tina Lyon, parent",
    image: "testimonialPortrait2",
  },
    {
    quote:
      `
Christina has been my cello teacher for two years!  As an adult (OK…a senior!) beginner, she has guided me along the way.  Whether it’s an ‘in person’ lesson, or an outdoor, masked lesson on her patio, or Zoom lessons, she has provided excellent instruction tailored to my needs, throughout the challenges of a pandemic!

Look!  Up in the sky…it’s a bird…a plane…no, it’s Super Cello Teacher!  Christina has been an excellent match for this beginning, older cello student.  She’s adapted to all the challenges of in person, socially distant lessons and Zoom lessons, all the while encouraging and pushing me to learn this challenging and beautiful instrument.`,
    name: "Paula, student",
    image: "testimonialPortrait3",
  },
];

export default function Testimonials() {
  usePageMeta(routeMeta("/student-testimonials"));

  return (
    <>
      <PageHeader title="Student Testimonials" texture="notes" />
      <section className="section">
        <div className="container">
          <Img name="testimonialBanner" className="wide-image wide-image--spaced" />
          <div className="testimonials">
            {testimonials.map(({ quote, name, image }) => (
              <figure className="testimonial quote" key={name}>
                <Img name={image} className="testimonial__photo" />
                <div>
                  <blockquote className="quote__text">
                    {quote
                      .trim()
                      .split(/\n\s*\n/)
                      .map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                  </blockquote>
                  <figcaption className="quote__cite">{name}</figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <FreeLesson />
    </>
  );
}
