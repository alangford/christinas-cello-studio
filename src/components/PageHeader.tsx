import type { ReactNode } from "react";
import type { ImageKey } from "../content/images";
import { Img } from "./Img";

type Props = {
  title: string;
  intro?: string;
  image?: ImageKey;
  /** Which part of the photo to keep in view when it is cropped, e.g. "50% 20%". */
  focus?: string;
  children?: ReactNode;
};

export function PageHeader({ title, intro, image, focus, children }: Props) {
  return (
    <section className="page-header">
      <div className={image ? "page-header__copy" : "page-header__copy page-header__copy--wide"}>
        <h1 className="page-header__title">{title}</h1>
        {intro && <p className="page-header__intro">{intro}</p>}
        {children}
      </div>
      {image && <Img name={image} className="page-header__photo" focus={focus} eager />}
      <div className="page-header__strings" aria-hidden="true" />
    </section>
  );
}
