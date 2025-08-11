
export type DrawingShape = {
  overlay: google.maps.Polygon | google.maps.Rectangle | google.maps.Circle;
  type: string;
};

export type Libraries = (
  | "drawing"
  | "geometry"
  | "localContext"
  | "places"
  | "visualization"
)[];
