import { Link } from "react-router";

interface SectionHeadingProps {
  title: string;
  seeAllUrl?: string;
}

export default function SectionHeading({
  title,
  seeAllUrl,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>

      {seeAllUrl && (
        <Link to={seeAllUrl} className="see-all">
          <span>See all</span>
          <span className="see-all-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
      )}
    </div>
  );
}
