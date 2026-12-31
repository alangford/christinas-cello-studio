import type { ImageKey } from "../content/images";
import { Img } from "./Img";

type Props = {
  title: string;
  intro?: string;
  image?: ImageKey;
  /** Which part of the photo to keep in view when it is cropped, e.g. "50% 20%". */
  focus?: string;
};

export function PageHeader({ title, intro, image, focus }: Props) {
  return (
    <section className="page-title container">
      <h1 className="page-title__heading">{title}</h1>
      {intro && <p className="page-title__intro">{intro}</p>}
      {image && <Img name={image} className="page-title__photo" focus={focus} eager />}
    </section>
  );
}
