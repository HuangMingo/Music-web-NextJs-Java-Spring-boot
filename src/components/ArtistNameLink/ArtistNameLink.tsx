import { Link } from "../../router";
import { getArtistPath } from "../../utils/artistNavigation";
import "./ArtistNameLink.css";

export function ArtistNameLink({ artist, className = "is-ghost", children = null }) {
  return (
    <Link
      to={getArtistPath(artist)}
      className={`${className} artist-name-link`.trim()}
      onClick={(event) => event.stopPropagation()}
    >
      {children ?? (typeof artist === "string" ? artist : artist?.name)}
    </Link>
  );
}
