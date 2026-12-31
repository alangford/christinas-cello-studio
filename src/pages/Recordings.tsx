import { FreeLesson } from "../components/FreeLesson";
import { PageHeader } from "../components/PageHeader";
import { Strings } from "../components/Strings";
import { routeMeta } from "../content/site";
import { usePageMeta } from "../usePageMeta";


const soundcloud =
  "https://soundcloud.com/user-489951656/sets/christinas-senior-recital/s-EiY6x";

const soundcloudEmbed = import.meta.env.VITE_SOUND_CLOUD_URL;
  


export default function Recordings() {
  usePageMeta(routeMeta("/sample-recordings"));

  return (
    <>
      <PageHeader title="Recordings" image="recordings" focus="50% 30%" />
      <section className="section section--after-title">
        <div className="container recordings">
          <article className="recording">
            <h2 className="recording__title">Fall 2022 Recital</h2>
            <iframe
              className="embed"
              src="https://www.youtube-nocookie.com/embed/bJWGiclzVUY"
              title="Fall 2022 Recital"
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            />
            <a className="recording__link text-link" href="https://youtu.be/bJWGiclzVUY">
              Watch on YouTube
            </a>
          </article>

          <article className="recording">
            <h2 className="recording__title">BYU Senior Recital</h2>
            <iframe
              className="embed embed--audio"
              src={soundcloudEmbed}
              title="Christina's Senior Recital on SoundCloud"
              loading="lazy"
              allow="autoplay"
            />
            <a className="recording__link text-link" href={soundcloud}>
              Listen on SoundCloud
            </a>
          </article>

          <article className="recording">
            <h2 className="recording__title">Bach Cello Suite 6, Prelude</h2>
            <iframe
              className="embed"
              src="https://www.youtube-nocookie.com/embed/_hrMgw_yVtY"
              title="Bach Cello Suite 6, Prelude"
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            />
            <a className="recording__link text-link" href="https://www.youtube.com/watch?v=_hrMgw_yVtY">
              Watch on YouTube
            </a>
          </article>
        </div>
      </section>
      <section className="section section--stone">
        <div className="container">
          <div className="section__head">
            <h2 className="section__title">The four strings of the cello</h2>
            <p className="section__intro">Select a string to hear its note.</p>
          </div>
          <Strings />
        </div>
      </section>
      <FreeLesson />
    </>
  );
}
