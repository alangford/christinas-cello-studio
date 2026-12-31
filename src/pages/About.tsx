import { FreeLesson } from "../components/FreeLesson";
import { Img } from "../components/Img";
import { routeMeta } from "../content/site";
import { usePageMeta } from "../usePageMeta";

const story = [
  "I started playing the cello when I was 8 years old and have loved it ever since! In high school, I was a member of the world renowned Portland Youth Philharmonic. I studied with a cello scholarship at Brigham Young University where I earned a degree in Cello Performance.",
  "After school I moved to Medford, Oregon where I taught some amazing people. I also was a part of the Rogue Valley Symphony, which was the first time I got paid to play in an orchestra.",
  "I've now been teaching in Utah for 4 years and I love thinking of ways to improve the studio and help my students progress!",
  "Besides cello I love to ski (I'm always the least skilled on the slopes), bike, hike, bake, go shopping, and read. My biggest passion, though, is spending time with my playful young daughters.",
];

export default function About() {
  usePageMeta(routeMeta("/about"));

  return (
    <>
      <section className="section">
        <div className="container split split--top">
          <Img name="contact" className="photo" alt="Christina smiling with her cello" eager />
          <div className="prose">
            <h1 className="page-title__heading">My cello story</h1>
            {story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Img name="bio" className="about__childhood" alt="Christina playing the cello as a young girl" />
          </div>
        </div>
      </section>
      <FreeLesson />
    </>
  );
}
