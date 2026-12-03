import { PUBLISH_OFFER, getPublishLinkProps, type PublishLocation } from "../../lib/publish";
import ArrowIcon from "../sections/ArrowIcon";

type Props = {
  /** Placement tag for publish_cta_click and the portal UTM. */
  location: PublishLocation;
  /** Extra classes for spacing tweaks in a specific column. */
  className?: string;
};

/**
 * Publishing offer for founder/marketer pages. Takes the place of the
 * subscribe block in the article sidebar: one call to action per column.
 * Shared by blog posts and resource (freebie) detail pages.
 */
export default function PublishCard({ location, className }: Props) {
  return (
    <div className={`blog-publish-card hide-on-mobile${className ? ` ${className}` : ""}`}>
      <p className="blog-publish-card-eyebrow">For founders</p>
      <p className="text-size-medium text-weight-bold">
        Launching a product? Get it in front of {PUBLISH_OFFER.readersPerMonth} readers
      </p>
      <ul className="blog-publish-card-facts text-size-small">
        <li>Live within {PUBLISH_OFFER.turnaround}</li>
        <li>Link to your site, DR {PUBLISH_OFFER.domainRating}</li>
        <li>From ${PUBLISH_OFFER.priceFrom}</li>
        <li>Or ${PUBLISH_OFFER.priceWritten} and we write it for you</li>
      </ul>
      <a className="button-small w-inline-block" {...getPublishLinkProps(location)}>
        <div className="text-size-medium text-weight-bold">Pricing</div>
        <div className="button-icon is-small w-embed">
          <ArrowIcon />
        </div>
      </a>
    </div>
  );
}
