/**
 * @param {number} stride Stride.
 * @return {import("./Geometry.js").GeometryLayout} layout Layout.
 */
export function getLayoutForStride(stride: number): import("./Geometry.js").GeometryLayout;
/**
 * @param {import("./Geometry.js").GeometryLayout} layout Layout.
 * @return {number} Stride.
 */
export function getStrideForLayout(layout: import("./Geometry.js").GeometryLayout): number;
/**
 * @param {SimpleGeometry} simpleGeometry Simple geometry.
 * @param {import("../transform.js").Transform} transform Transform.
 * @param {Array<number>} [dest] Destination.
 * @return {Array<number>|null} Transformed flat coordinates.
 */
export function transformGeom2D(simpleGeometry: SimpleGeometry, transform: import("../transform.js").Transform, dest?: Array<number>): Array<number> | null;
export default SimpleGeometry;
/**
 * @classdesc
 * Abstract base class; only used for creating subclasses; do not instantiate
 * in apps, as cannot be rendered.
 *
 * @abstract
 * @api
 */
declare class SimpleGeometry extends Geometry {
    /**
     * @protected
     * @type {import("./Geometry.js").GeometryLayout}
     */
    protected layout: import("./Geometry.js").GeometryLayout;
    /**
     * @protected
     * @type {number}
     */
    protected stride: number;
    /**
     * @protected
     * @type {Array<number>}
     */
    protected flatCoordinates: Array<number>;
    /**
     * @private
     * @type {Float64Array|null}
     */
    private segmentIndex_;
    /**
     * @private
     * @type {Array<number>|null}
     */
    private segmentEnds_;
    /**
     * @private
     * @type {number}
     */
    private segmentIndexRevision_;
    /**
     * Calls the callback for each segment whose extent intersects the given
     * extent, with the flat offsets of its first and second vertex and of the
     * start and end of its part. Points and circles have no segments. A truthy
     * return value stops the iteration and is returned.
     * @param {import("../extent.js").Extent} extent Extent.
     * @param {import("./flat/segmentindex.js").SegmentCallback<T>} callback Callback.
     * @return {T|undefined} The callback's first truthy return value.
     * @template T
     */
    forEachSegmentInExtent<T>(extent: import("../extent.js").Extent, callback: import("./flat/segmentindex.js").SegmentCallback<T>): T | undefined;
    /**
     * Removes `removeCount` vertices at the flat offset and inserts the given
     * flat coordinates there, like `Array#splice`. A part that ends at the offset
     * takes inserted vertices.
     * @param {number} offset Flat offset.
     * @param {number} removeCount Number of vertices to remove.
     * @param {Array<number>} [insert] Flat coordinates to insert.
     */
    spliceVertices(offset: number, removeCount: number, insert?: Array<number>): void;
    /**
     * Moves the ends after the flat offset by delta.
     * @param {number} offset Flat offset.
     * @param {number} delta Delta.
     * @protected
     */
    protected shiftEnds(offset: number, delta: number): void;
    /**
     * Ends of the parts made of segments, or `null` for a geometry without
     * segments.
     * @protected
     * @return {Array<number>|null} Ends.
     */
    protected getSegmentEnds(): Array<number> | null;
    /**
     * @abstract
     * @return {Array<*> | null} Coordinates.
     */
    getCoordinates(): Array<any> | null;
    /**
     * Return the first coordinate of the geometry.
     * @return {import("../coordinate.js").Coordinate} First coordinate.
     * @api
     */
    getFirstCoordinate(): import("../coordinate.js").Coordinate;
    /**
     * @return {Array<number>} Flat coordinates.
     */
    getFlatCoordinates(): Array<number>;
    /**
     * Return the last coordinate of the geometry.
     * @return {import("../coordinate.js").Coordinate} Last point.
     * @api
     */
    getLastCoordinate(): import("../coordinate.js").Coordinate;
    /**
     * Return the {@link import("./Geometry.js").GeometryLayout layout} of the geometry.
     * @return {import("./Geometry.js").GeometryLayout} Layout.
     * @api
     */
    getLayout(): import("./Geometry.js").GeometryLayout;
    /**
     * Create a simplified version of this geometry using the Douglas Peucker algorithm.
     * @param {number} squaredTolerance Squared tolerance.
     * @return {SimpleGeometry} Simplified geometry.
     * @override
     */
    override getSimplifiedGeometry(squaredTolerance: number): SimpleGeometry;
    /**
     * @param {number} squaredTolerance Squared tolerance.
     * @return {SimpleGeometry} Simplified geometry.
     * @protected
     */
    protected getSimplifiedGeometryInternal(squaredTolerance: number): SimpleGeometry;
    /**
     * @return {number} Stride.
     */
    getStride(): number;
    /**
     * @param {import("./Geometry.js").GeometryLayout} layout Layout.
     * @param {Array<number>} flatCoordinates Flat coordinates.
     */
    setFlatCoordinates(layout: import("./Geometry.js").GeometryLayout, flatCoordinates: Array<number>): void;
    /**
     * @abstract
     * @param {!Array<*>} coordinates Coordinates.
     * @param {import("./Geometry.js").GeometryLayout} [layout] Layout.
     */
    setCoordinates(coordinates: Array<any>, layout?: import("./Geometry.js").GeometryLayout): void;
    /**
     * @param {import("./Geometry.js").GeometryLayout|undefined} layout Layout.
     * @param {Array<*>} coordinates Coordinates.
     * @param {number} nesting Nesting.
     * @protected
     */
    protected setLayout(layout: import("./Geometry.js").GeometryLayout | undefined, coordinates: Array<any>, nesting: number): void;
}
import Geometry from './Geometry.js';
//# sourceMappingURL=SimpleGeometry.d.ts.map