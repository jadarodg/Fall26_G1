import floorPlan from "../data/bcb-floor-1-clean.png";
import { illustratedPoints } from "../data/map-points.js";

// The illustration is 1448 x 1086 pixels; the markers use those same pixels.
const WIDTH = 1448;
const HEIGHT = 1086;

// Shows the Floor 1 plan. If `highlightId` has a marker, a pin is drawn on it.
// Rooms without a confirmed position just get the plain map.
export default function FloorMap({ highlightId }) {
  const point = highlightId ? illustratedPoints[highlightId] : null;

  return (
    <figure className="floor-map">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={
          point
            ? "Billy C. Black Floor 1 map with the room highlighted"
            : "Billy C. Black Floor 1 map"
        }
      >
        <image href={floorPlan} width={WIDTH} height={HEIGHT} />
        {point && (
          <g className="map-pin" transform={`translate(${point[0]} ${point[1]})`}>
            <circle r="46" className="map-pin-pulse" />
            <circle r="26" className="map-pin-dot" />
          </g>
        )}
      </svg>
      {highlightId && !point && (
        <figcaption>
          This room has no confirmed spot on the map yet, so only its details are shown.
        </figcaption>
      )}
    </figure>
  );
}
