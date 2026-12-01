export default DragRotate;
export type Options = {
    /**
     * A function that takes a
     * {@link module :ol/MapBrowserEvent~MapBrowserEvent} and returns a boolean
     * to indicate whether that event should be handled.
     * Default is {@link module :ol/events/condition.altShiftKeysOnly}.
     */
    condition?: import("../events/condition.js").Condition | undefined;
    /**
     * Animation duration in milliseconds.
     */
    duration?: number | undefined;
};
/**
 * @typedef {Object} Options
 * @property {import("../events/condition.js").Condition} [condition] A function that takes a
 * {@link module:ol/MapBrowserEvent~MapBrowserEvent} and returns a boolean
 * to indicate whether that event should be handled.
 * Default is {@link module:ol/events/condition.altShiftKeysOnly}.
 * @property {number} [duration=250] Animation duration in milliseconds.
 */
/**
 * @classdesc
 * Allows the user to rotate the map by clicking and dragging. The default
 * {@link module:ol/events/condition.altShiftKeysOnly condition} requires
 * Alt+Shift (Option+Shift on macOS).
 *
 * This interaction is only supported for mouse devices.
 *
 * To rotate with Alt alone (Option on macOS), use the
 * {@link module:ol/events/condition.altKeyOnly} condition:
 *
 * ```js
 * import {altKeyOnly} from 'ol/events/condition.js';
 * import DragRotate from 'ol/interaction/DragRotate.js';
 *
 * const dragRotate = new DragRotate({condition: altKeyOnly});
 * ```
 * @api
 */
declare class DragRotate extends PointerInteraction {
    /**
     * @param {Options} [options] Options.
     */
    constructor(options?: Options);
    /**
     * @private
     * @type {import("../events/condition.js").Condition}
     */
    private condition_;
    /**
     * @private
     * @type {number|undefined}
     */
    private lastAngle_;
    /**
     * @private
     * @type {number}
     */
    private duration_;
}
import PointerInteraction from './Pointer.js';
//# sourceMappingURL=DragRotate.d.ts.map