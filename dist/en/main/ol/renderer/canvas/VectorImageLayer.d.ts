export default CanvasVectorImageLayerRenderer;
/**
 * @classdesc
 * Canvas renderer for image layers.
 * @api
 */
declare class CanvasVectorImageLayerRenderer extends CanvasImageLayerRenderer {
    /**
     * @param {import("../../layer/VectorImage.js").default} layer Vector image layer.
     */
    constructor(layer: import("../../layer/VectorImage.js").default);
    /**
     * @private
     * @type {import("./VectorLayer.js").default}
     */
    private vectorRenderer_;
    /**
     * @private
     * @type {number}
     */
    private layerImageRatio_;
    /**
     * @override
     */
    override getWorldWidth(): undefined;
    /**
     * @override
     */
    override postRender(): void;
    /**
     */
    renderDeclutter(): void;
}
import CanvasImageLayerRenderer from './ImageLayer.js';
//# sourceMappingURL=VectorImageLayer.d.ts.map