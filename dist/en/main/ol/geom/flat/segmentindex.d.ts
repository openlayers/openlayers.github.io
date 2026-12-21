/**
 * Moves the ends after the flat offset by delta. An end at the offset moves
 * when vertices are inserted, so the part before takes them.
 * @param {Array<number>} ends Ends.
 * @param {number} offset Flat offset.
 * @param {number} delta Delta.
 */
export function shiftEnds(ends: Array<number>, offset: number, delta: number): void;
/**
 * Builds extents of runs of consecutive vertices, for finding segments by
 * extent without visiting all of them.
 * @param {Array<number>} flatCoordinates Flat coordinates.
 * @param {Array<number>} ends Ends of the parts.
 * @param {number} stride Stride.
 * @return {Float64Array} Segment index.
 */
export function buildSegmentIndex(flatCoordinates: Array<number>, ends: Array<number>, stride: number): Float64Array;
/**
 * Calls the callback for each segment whose extent intersects the given
 * extent. A truthy return value stops the iteration and is returned.
 * @param {Array<number>} flatCoordinates Flat coordinates.
 * @param {Array<number>} ends Ends of the parts.
 * @param {number} stride Stride.
 * @param {Float64Array} index Segment index.
 * @param {import("../../extent.js").Extent} extent Extent.
 * @param {SegmentCallback<T>} callback Callback.
 * @return {T|undefined} The callback's first truthy return value.
 * @template T
 */
export function forEachSegmentInExtent<T>(flatCoordinates: Array<number>, ends: Array<number>, stride: number, index: Float64Array, extent: import("../../extent.js").Extent, callback: SegmentCallback<T>): T | undefined;
/**
 * Called with the flat offsets of a segment's first and second vertex, and of
 * the start and end of its part.
 */
export type SegmentCallback<T> = (start: number, end: number, partStart: number, partEnd: number) => T;
//# sourceMappingURL=segmentindex.d.ts.map