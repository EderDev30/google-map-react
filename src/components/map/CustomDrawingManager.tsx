import { DrawingManager } from "@react-google-maps/api";
import { MutableRefObject } from "react";
import { DrawingShape } from "../../types/index.types";

type CustomDrawingManagerProps = {
  drawingManagerRef: MutableRefObject<google.maps.drawing.DrawingManager | null>;
  selectedShapeRef: MutableRefObject<DrawingShape | null>;
};

export default function CustomDrawingManager(props: CustomDrawingManagerProps) {
  const { drawingManagerRef, selectedShapeRef } = props;

  const handleOnLoad = (drawing: google.maps.drawing.DrawingManager) => {
    drawingManagerRef.current = drawing;
    drawingManagerRef.current.setDrawingMode(
      google.maps.drawing.OverlayType.RECTANGLE
    );
  };

  const isDrawingShape = (shape: any): shape is DrawingShape => {
    return (
      shape.type === "rectangle" ||
      shape.type === "circle" ||
      shape.type === "polygon"
    );
  };

  const handleOnOverlayComplete = (
    e: google.maps.drawing.OverlayCompleteEvent
  ) => {
    if (isDrawingShape(e)) {
      selectedShapeRef.current = e as DrawingShape;
      selectedShapeRef.current.overlay.setEditable(true);
      // console.log(selectedShapeRef.current);
    }
    drawingManagerRef.current!.setDrawingMode(null);
    drawingManagerRef.current!.setMap(null);
  };
  return (
    <DrawingManager
      onLoad={handleOnLoad}
      onOverlayComplete={handleOnOverlayComplete}
      options={{
        drawingControlOptions: {
          position: google.maps.ControlPosition.TOP_CENTER,
          drawingModes: [
            google.maps.drawing.OverlayType.RECTANGLE,
            google.maps.drawing.OverlayType.CIRCLE,
            google.maps.drawing.OverlayType.POLYGON,
          ],
        },
      }}
    />
  );
}
