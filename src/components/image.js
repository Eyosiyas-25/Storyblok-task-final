import { storyblokEditable } from "@storyblok/react";
import "./Image.css";

const Image = ({ blok }) => {
  return (
    <div {...storyblokEditable(blok)} className="image-component">
      {/* Ford Image */}
      {blok.Ford?.filename && (
        <figure className="image-card">
          <img
            src={blok.Ford.filename}
            alt={blok.Ford.alt || "Ford Mustang"}
            className="image-card__img"
          />
          <figcaption className="image-card__caption">Ford Mustang</figcaption>
        </figure>
      )}

      {/* Ford Mustang 2026 */}
      {blok.Ford_mustang_2026?.filename && (
        <figure className="image-card">
          <img
            src={blok.Ford_mustang_2026.filename}
            alt={blok.Ford_mustang_2026.alt || "Ford Mustang 2026"}
            className="image-card__img"
          />
          <figcaption className="image-card__caption">Ford Mustang 2026</figcaption>
        </figure>
      )}

      {/* Coupe Dark Horse */}
      {blok.Coupe_dark_horse?.filename && (
        <figure className="image-card">
          <img
            src={blok.Coupe_dark_horse.filename}
            alt={blok.Coupe_dark_horse.alt || "Coupe Dark Horse"}
            className="image-card__img"
          />
          <figcaption className="image-card__caption">Coupe Dark Horse</figcaption>
        </figure>
      )}
    </div>
  );
};

export default Image;
