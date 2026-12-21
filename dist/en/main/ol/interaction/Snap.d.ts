export default Snap;
/**
 * An array of two coordinates representing a line segment, or an array of one
 * coordinate representing a point.
 */
export type Segment = Array<import("../coordinate.js").Coordinate>;
export type SegmentData = {
    /**
     * Feature.
     */
    feature: import("../Feature.js").default;
    /**
     * Feature which intersects.
     */
    intersectionFeature?: import("../Feature.js").default<import("../geom/Geometry.js").default, {
        [x: string]: any;
    }> | undefined;
    /**
     * Segment, as stored in the geometry.
     */
    segment: Segment;
    /**
     * Segment in the view projection.
     */
    viewSegment: Segment;
    /**
     * Circle in the view projection, if the geometry is one.
     */
    viewCircle?: import("../geom/Circle.js").default | null | undefined;
};
/**
 * A function taking a {@link module :ol/geom/Geometry~Geometry}, the view projection and the extent around the pointer
 * as arguments and returning an array of {@link Segment}s. Segments outside the extent are ignored.
 */
export type Segmenter<GeometryType extends import("../geom/Geometry.js").default = import("../geom/Geometry.js").default> = (geometry: GeometryType, projection?: import("../proj/Projection.js").default, extent?: import("../extent.js").Extent) => Array<Segment>;
/**
 * Each segmenter specified here will override the default segmenter for the
 * corresponding geometry type. To exclude all geometries of a specific geometry type from being snapped to,
 * set the segmenter to `null`.
 */
export type Segmenters = {
    /**
     * Point segmenter.
     */
    Point?: Segmenter<import("../geom/Point.js").default> | null | undefined;
    /**
     * LineString segmenter.
     */
    LineString?: Segmenter<import("../geom/LineString.js").default> | null | undefined;
    /**
     * Polygon segmenter.
     */
    Polygon?: Segmenter<import("../geom/Polygon.js").default> | null | undefined;
    /**
     * Circle segmenter.
     */
    Circle?: Segmenter<import("../geom/Circle.js").default> | null | undefined;
    /**
     * GeometryCollection segmenter.
     */
    GeometryCollection?: Segmenter<import("../geom/GeometryCollection.js").default> | null | undefined;
    /**
     * MultiPoint segmenter.
     */
    MultiPoint?: Segmenter<import("../geom/MultiPoint.js").default> | null | undefined;
    /**
     * MultiLineString segmenter.
     */
    MultiLineString?: Segmenter<import("../geom/MultiLineString.js").default> | null | undefined;
    /**
     * MultiPolygon segmenter.
     */
    MultiPolygon?: Segmenter<import("../geom/MultiPolygon.js").default> | null | undefined;
};
export type Options = {
    /**
     * Snap to these features. Either this option or source should be provided.
     */
    features?: import("../Collection.js").default<import("../Feature.js").default<import("../geom/Geometry.js").default, {
        [x: string]: any;
    }>> | undefined;
    /**
     * Snap to features from this source. Either this option or features should be provided
     */
    source?: import("../source/Vector.js").default<import("../Feature.js").default<import("../geom/Geometry.js").default, {
        [x: string]: any;
    }>> | undefined;
    /**
     * A function that takes a {@link module :ol/Feature~Feature}and returns `true` if the feature may be snapped to or `false` otherwise. It is called each time a snap is computed.
     */
    filter?: ((arg0: import("../Feature.js").default) => boolean) | undefined;
    /**
     * Snap to edges.
     */
    edge?: boolean | undefined;
    /**
     * Snap to vertices.
     */
    vertex?: boolean | undefined;
    /**
     * Snap to intersections between segments.
     */
    intersection?: boolean | undefined;
    /**
     * Pixel tolerance for considering the pointer close enough to a segment or
     * vertex for snapping.
     */
    pixelTolerance?: number | undefined;
    /**
     * Custom segmenters by {@link module :ol/geom/Geometry~Type}. By default, the
     * following segmenters are used:
     * - `Point`: A one-dimensional segment (e.g. `[[10, 20]]`) representing the point.
     * - `LineString`: One two-dimensional segment (e.g. `[[10, 20], [30, 40]]`) for each segment of the linestring.
     * - `Polygon`: One two-dimensional segment for each segment of the exterior ring and the interior rings.
     * - `Circle`: One two-dimensional segment for each segment of a regular polygon with 32 points representing the circle circumference.
     * - `GeometryCollection`: All segments of the contained geometries.
     * - `MultiPoint`: One one-dimensional segment for each point.
     * - `MultiLineString`: One two-dimensional segment for each segment of the linestrings.
     * - `MultiPolygon`: One two-dimensional segment for each segment of the polygons.
     */
    segmenters?: Segmenters | undefined;
};
/**
 * Information about the last snapped state.
 */
export type SnappedInfo = {
    /**
     * - The snapped vertex.
     */
    vertex: import("../coordinate.js").Coordinate | null;
    /**
     * - The pixel of the snapped vertex.
     */
    vertexPixel: import("../pixel.js").Pixel | null;
    /**
     * - The feature being snapped.
     */
    feature: import("../Feature.js").default | null;
    /**
     * - Segment, or `null` if snapped to a vertex.
     */
    segment: Segment | null;
};
/**
 * *
 */
export type SnapOnSignature<Return> = import("../Observable.js").OnSignature<import("../Observable.js").EventTypes, import("../events/Event.js").default, Return> & import("../Observable.js").OnSignature<import("../ObjectEventType.js").Types | "change:active", import("../Object.js").ObjectEvent, Return> & import("../Observable.js").OnSignature<"snap" | "unsnap", SnapEvent, Return> & import("../Observable.js").CombinedOnSignature<import("../Observable.js").EventTypes | import("../ObjectEventType.js").Types | "change:active" | "snap" | "unsnap", Return>;
/***
 * @template Return
 * @typedef {import("../Observable.js").OnSignature<import("../Observable.js").EventTypes, import("../events/Event.js").default, Return> &
 *   import("../Observable.js").OnSignature<import("../ObjectEventType.js").Types|
 *     'change:active', import("../Object.js").ObjectEvent, Return> &
 *   import("../Observable.js").OnSignature<'snap'|'unsnap', SnapEvent, Return> &
 *   import("../Observable.js").CombinedOnSignature<import("../Observable.js").EventTypes|import("../ObjectEventType.js").Types|
 *     'change:active'|'snap'|'unsnap', Return>} SnapOnSignature
 */
/**
 * @classdesc
 * Handles snapping of vector features while modifying or drawing them.  The
 * features can come from a {@link module:ol/source/Vector~VectorSource} or {@link module:ol/Collection~Collection}
 * Any interaction object that allows the user to interact
 * with the features using the mouse can benefit from the snapping, as long
 * as it is added before.
 *
 * The snap interaction modifies map browser event `coordinate` and `pixel`
 * properties to force the snap to occur to any interaction that uses them.
 *
 * Example:
 *
 *     import Snap from 'ol/interaction/Snap.js';
 *
 *     const snap = new Snap({
 *       source: source
 *     });
 *
 *     map.addInteraction(snap);
 *
 * @fires SnapEvent
 * @api
 */
declare class Snap extends PointerInteraction {
    /**
     * @param {Options} [options] Options.
     */
    constructor(options?: Options);
    /***
     * @type {SnapOnSignature<import("../events.js").EventsKey>}
     */
    on: SnapOnSignature<import("../events.js").EventsKey>;
    /***
     * @type {SnapOnSignature<import("../events.js").EventsKey>}
     */
    once: SnapOnSignature<import("../events.js").EventsKey>;
    /***
     * @type {SnapOnSignature<void>}
     */
    un: SnapOnSignature<void>;
    /**
     * @type {import("../source/Vector.js").default|null}
     * @private
     */
    private source_;
    /**
     * @private
     * @type {function(import("../Feature.js").default):boolean}
     */
    private filter_;
    /**
     * @private
     * @type {boolean}
     */
    private vertex_;
    /**
     * @private
     * @type {boolean}
     */
    private edge_;
    /**
     * @private
     * @type {boolean}
     */
    private intersection_;
    /**
     * @type {import("../Collection.js").default<import("../Feature.js").default>|null}
     * @private
     */
    private features_;
    /**
     * @type {number}
     * @private
     */
    private pixelTolerance_;
    /**
     * Geometries as they were at pointer down, during a down/up sequence.
     * @type {Object<string, import("../geom/Geometry.js").default>|null}
     * @private
     */
    private snapshots_;
    /**
     * @type {boolean}
     * @private
     */
    private snapshotting_;
    /**
     * Holds information about the last snapped state.
     * @type {SnappedInfo|null}
     * @private
     */
    private snapped_;
    /**
     * @type {Object<string, Segmenter>}
     * @private
     */
    private segmenters_;
    /**
     * Does nothing. Snap uses the features of its `source` or `features` option.
     * @param {import("../Feature.js").default} feature Feature.
     * @api
     * @deprecated Add the feature to the `features` collection or `source` instead.
     */
    addFeature(feature: import("../Feature.js").default): void;
    /**
     * Does nothing. Snap uses the features of its `source` or `features` option.
     * @param {import("../Feature.js").default} feature Feature
     * @api
     * @deprecated Remove the feature from the `features` collection or `source` instead.
     */
    removeFeature(feature: import("../Feature.js").default): void;
    /**
     * @param {import("../extent.js").Extent} extent Extent.
     * @return {Array<import("../Feature.js").default>} Features.
     * @private
     */
    private getFeaturesInExtent_;
    /**
     * @param {import("../extent.js").Extent} extent Extent.
     * @param {import("../proj/Projection.js").default} projection Projection.
     * @return {Array<SegmentData>} Segments.
     * @private
     */
    private getSegments_;
    /**
     * Checks if two snap data sets are equal.
     * Compares the segment and the feature.
     *
     * @param {SnappedInfo} data1 The first snap data set.
     * @param {SnappedInfo} data2 The second snap data set.
     * @return {boolean} `true` if the data sets are equal, otherwise `false`.
     * @private
     */
    private areSnapDataEqual_;
    /**
     * @param {import("../pixel.js").Pixel} pixel Pixel
     * @param {import("../coordinate.js").Coordinate} pixelCoordinate Coordinate
     * @param {import("../Map.js").default} map Map.
     * @return {SnappedInfo|null} Snap result
     */
    snapTo(pixel: import("../pixel.js").Pixel, pixelCoordinate: import("../coordinate.js").Coordinate, map: import("../Map.js").default): SnappedInfo | null;
}
import { SnapEvent } from '../events/SnapEvent.js';
import PointerInteraction from './Pointer.js';
//# sourceMappingURL=Snap.d.ts.map