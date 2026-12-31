import { site } from "../content/site";
import { ContactForm } from "./ContactForm";
import { Img } from "./Img";

type Props = {
  title: string;
  intro: string;
  /** True on the Contact page, where this is the page's main heading. */
  main?: boolean;
};

// Contact details, map and form. Used on the home page and the Contact page.
export function Booking({ title, intro, main = false }: Props) {
  return (
    <div className="container booking">
      <div>
        {main ? (
          <h1 className="booking__heading booking__heading--page">{title}</h1>
        ) : (
          <h2 className="booking__heading">{title}</h2>
        )}
        <p className="booking__intro">{intro}</p>
        <dl className="details">
          <div className="details__row">
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
          </div>
          <div className="details__row">
            <dt>Phone</dt>
            <dd>
              <a href={site.phoneHref}>{site.phone}</a>
            </dd>
          </div>
          <div className="details__row">
            <dt>Location</dt>
            <dd>South Jordan, Utah</dd>
          </div>
          <div className="details__row">
            <dt>Hours</dt>
            <dd>Monday through Thursday, afternoons and evenings</dd>
          </div>
        </dl>
        <Img name="location" className="booking__map" alt="Map showing the studio in South Jordan, Utah" />
      </div>
      <ContactForm />
    </div>
  );
}
