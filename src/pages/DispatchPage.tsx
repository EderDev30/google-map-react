import {
  Box,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
} from "@mui/material";
import { GoogleMap, useJsApiLoader } from "@react-google-maps/api";
import { useState, useRef, useCallback } from "react";
import CustomDrawingManager from "../components/map/CustomDrawingManager";
import { DrawingShape, Libraries } from "../types/index.types";
import { Despacho, FilteredDespachosObject } from "../types/dispatch.types";
import CustomGridDispatch from "../components/grid/CustomGridDispatch";
import { Carrier } from "../types/dispatch.types";
import CustomMarkerDispatch from "../components/map/CustomMarkerDispatch";
import { useUpdateDespacho } from "../hooks/useDispatch";
import { CustomDialogTitle } from "../custom-mui-components/CustomDialogConfig";
import CircularProgress from "@mui/material/CircularProgress";
import { useQueryClient } from "@tanstack/react-query";

const libraries: Libraries = ["drawing"];
const containerStyle = {
  width: "100%",
  height: "50vh",
};
const center: google.maps.LatLngLiteral = {
  lat: -12.046374,
  lng: -77.042793,
};

export const DispatchPage = () => {
  const [selectedMarker, setSelectedMarker] = useState<string>("");
  const drawingManagerRef = useRef<google.maps.drawing.DrawingManager | null>(
    null
  );
  const mapRef = useRef<GoogleMap>();
  const [showDrawingManager, setShowDrawingManager] = useState(false);
  const selectedShapeRef = useRef<DrawingShape | null>(null);
  const [isDisabledSelectionButton, setIsDisabledSelectionButton] =
    useState(false);
  const [filteredDespachos, setFilteredDespachos] = useState<Despacho[]>([]);
  const [selectedCarrier, setSelectedCarrier] = useState<Carrier | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogDesc, setDialogDesc] = useState("");
  const [loadingDialog, setLoadingDialog] = useState(false);
  const [showResultDialog, setShowResultDialog] = useState(false);
  const queryClient = useQueryClient();

  const mutationUpdateDespacho = useUpdateDespacho();

  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: import.meta.env.VITE_MAP_API,
    libraries: libraries,
  });

  const getDespachosInsideShape = (shapeType: string): Despacho[] => {
    let Despachos: Despacho[] = [];
    let Despacho: Despacho;

    if (shapeType === "rectangle") {
      for (Despacho of filteredDespachos) {
        let latLng = new google.maps.LatLng(Despacho.x, Despacho.y);
        let selectedShape = selectedShapeRef.current!
          .overlay as google.maps.Rectangle;
        let isInsideShape: Boolean = selectedShape
          .getBounds()!
          .contains(latLng);
        if (isInsideShape) {
          // console.log("selectedShape: rectangle");
          Despachos.push(Despacho);
        }
      }
    }

    if (shapeType === "circle") {
      for (Despacho of filteredDespachos) {
        let latLng = new google.maps.LatLng(Despacho.x, Despacho.y);
        let selectedShape = selectedShapeRef.current!
          .overlay as google.maps.Circle;
        let isInsideShape: Boolean =
          selectedShape.getBounds()!.contains(latLng) &&
          google.maps.geometry.spherical.computeDistanceBetween(
            selectedShape.getCenter()!,
            latLng
          ) <= selectedShape.getRadius();
        if (isInsideShape) {
          // console.log("selectedShape: circle");
          Despachos.push(Despacho);
        }
      }
    }

    if (shapeType === "polygon") {
      for (Despacho of filteredDespachos) {
        let latLng = new google.maps.LatLng(Despacho.x, Despacho.y);
        let selectedShape = selectedShapeRef.current!
          .overlay as google.maps.Polygon;
        let isInsideShape: Boolean = google.maps.geometry.poly.containsLocation(
          latLng,
          selectedShape
        );
        if (isInsideShape) {
          // console.log("selectedShape: polygon");
          Despachos.push(Despacho);
        }
      }
    }

    return Despachos;
  };

  const handleClickSelection = () => {
    setShowDrawingManager(true);
    setIsDisabledSelectionButton(true);
  };

  const handleClickCancelSelection = () => {
    drawingManagerRef.current?.setMap(null);
    drawingManagerRef.current = null;
    selectedShapeRef.current?.overlay.setMap(null);
    selectedShapeRef.current = null;
    setShowDrawingManager(false);
    setIsDisabledSelectionButton(false);
  };

  const onLoad = useCallback((map: any) => (mapRef.current = map), []);

  const handleClickSave = () => {
    if (selectedShapeRef.current === null) {
      alert("debe realizar una seleccion");
      return;
    }

    if (selectedCarrier === null) {
      alert("debe seleccionar un transportista");
      return;
    }
    setOpenDialog(true);
    setShowResultDialog(false);
    setLoadingDialog(false);
    setDialogDesc(
      `Esta seguro de asignar los clientes al transportista: <strong>${
        selectedCarrier!.Chofer
      }</strong>?`
    );
  };

  const handleCloseDialog = (event: object, reason?: string) => {
    if (reason !== "backdropClick") {
      setOpenDialog(false);
    }
  };

  const handleOkDialog = async () => {
    setLoadingDialog(true);
    let despachos = getDespachosInsideShape(selectedShapeRef!.current!.type);
    // console.log("DespachosInShape: ", despachos);
    let newDespachos = [];
    let despacho: Despacho;
    for (despacho of despachos) {
      newDespachos.push(despacho.cid_direnvio);
    }

    let updateDespachoData = {
      cia: "1",
      ofi: "01",
      transportista: selectedCarrier!.Movi,
      vehiculo: selectedCarrier!.cvehiculo_id,
      direnvio: newDespachos,
    };

    setLoadingDialog(true);
    await mutationUpdateDespacho.mutateAsync(updateDespachoData, {
      onSuccess: async () => {
        const filteredDespachosCopy: Despacho[] = filteredDespachos.map(
          (despacho) => {
            if (updateDespachoData.direnvio.includes(despacho.cid_direnvio)) {
              despacho.color = selectedCarrier!.color;
            }
            return despacho;
          }
        );
        setFilteredDespachos(filteredDespachosCopy);
        await queryClient.refetchQueries();

        setLoadingDialog(false);
        setShowResultDialog(true);
        setDialogDesc("clientes asignados a nuevo transportista");
      },
      onError: (error) => {
        setLoadingDialog(false);
        setShowResultDialog(true);
        setDialogDesc(
          `Error al asignar a nuevo transportista. Error: ${error}`
        );
      },
    });
  };

  return isLoaded ? (
    <Container maxWidth={false}>
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        aria-labelledby="alert-dialog-dispatch-page-title"
        aria-describedby="alert-dialog-dispatch-page-description"
        maxWidth={false}
        sx={{
          "& .MuiDialog-container": {
            "& .MuiPaper-root": {
              width: "500px",
              maxWidth: "1200px", // Set your width here
            },
          },
        }}
      >
        <CustomDialogTitle
          id="alert-dialog-dispatch-page-title"
          onClose={handleCloseDialog}
        >
          Asignar Clientes a Transportista
        </CustomDialogTitle>

        {loadingDialog ? (
          <DialogContent>
            <Box sx={{ display: "flex", justifyContent: "center", m: "5px" }}>
              <CircularProgress />
            </Box>
          </DialogContent>
        ) : (
          <>
            <DialogContent>
              <DialogContentText
                id="alert-dialog-dispatch-page-description"
                dangerouslySetInnerHTML={{ __html: dialogDesc }}
              />
            </DialogContent>
            <DialogActions>
              {showResultDialog ? (
                <Button variant="outlined" onClick={handleCloseDialog}>
                  Ok
                </Button>
              ) : (
                <>
                  <Button variant="outlined" onClick={handleCloseDialog}>
                    No
                  </Button>
                  <Button variant="outlined" onClick={handleOkDialog} autoFocus>
                    Si
                  </Button>
                </>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          margin: "20px",
        }}
      >
        <h1>Despacho</h1>
      </Box>
      <Button
        sx={{
          margin: "20px",
        }}
        variant="contained"
        onClick={handleClickSelection}
        disabled={isDisabledSelectionButton}
      >
        Selection
      </Button>

      <Button
        sx={{
          margin: "20px",
        }}
        variant="contained"
        onClick={handleClickCancelSelection}
      >
        Cancel Selection
      </Button>

      <Button
        sx={{
          margin: "20px",
        }}
        variant="contained"
        onClick={handleClickSave}
      >
        Save
      </Button>

      <CustomGridDispatch
        filteredDespachos={filteredDespachos}
        setSelectedCarrier={setSelectedCarrier}
        setFilteredDespachos={setFilteredDespachos}
      />

      <Box>
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={13}
          onLoad={onLoad}
        >
          <div>
            {filteredDespachos.map((Despacho) => (
              <CustomMarkerDispatch
                key={
                  Despacho.NombreVendedor +
                  Despacho.Ruc +
                  Despacho.DNI +
                  Despacho.CodCorporativo +
                  Despacho.color
                }
                Despacho={Despacho}
              />
            ))}
          </div>

          {showDrawingManager && (
            <CustomDrawingManager
              drawingManagerRef={drawingManagerRef}
              selectedShapeRef={selectedShapeRef}
            />
          )}
        </GoogleMap>
      </Box>
    </Container>
  ) : (
    <></>
  );
};
