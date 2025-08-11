import { Box, Button, Container } from "@mui/material";
import {
  GoogleMap,
  MarkerClusterer,
  useJsApiLoader,
} from "@react-google-maps/api";
import { useState, useRef, useCallback } from "react";
import CustomDrawingManager from "../components/map/CustomDrawingManager";
import CustomMarker from "../components/map/CustomMarker";
import CustomGrid from "../components/grid/CustomGrid";
import { DrawingShape, Libraries } from "../types/index.types";
import MultipleStoreIcon from "/assets/multiples-store.png";
import { Client } from "../types/client.types";
import NewClient from "../components/client-info/new-client/NewClient";
import { ConsultaVenta } from "../components/consultas/consulta-ventas/ConsultaVenta";
import { ConsultaDevolucion } from "../components/consultas/consulta-devoluciones/ConsultaDevolucion";
import { ConsultaCuentaCorriente } from "../components/consultas/consulta-cuenta-corriente/ConsultaCuentaCorriente";

const libraries: Libraries = ["drawing"];
const containerStyle = {
  width: "100%",
  height: "50vh",
};
const center: google.maps.LatLngLiteral = {
  lat: -12.046374,
  lng: -77.042793,
};

export const ClientPage = () => {
  const [selectedMarker, setSelectedMarker] = useState<string>("");
  const drawingManagerRef = useRef<google.maps.drawing.DrawingManager | null>(
    null
  );
  const mapRef = useRef<GoogleMap>();
  const [showDrawingManager, setShowDrawingManager] = useState(false);
  const selectedShapeRef = useRef<DrawingShape | null>(null);
  const [isDisabledSelectionButton, setIsDisabledSelectionButton] =
    useState(false);
  const [filteredClients, setFilteredClients] = useState<Client[]>([]);
  const [openDialogClient, setOpenDialogClient] = useState(false);
  const [openDialogConsultaVentas, setOpenDialogConsultaVentas] =
    useState(false);
  const [openDialogConsultaDevoluciones, setOpenDialogConsultaDevoluciones] =
    useState(false);
  const [
    openDialogConsultaCuentasCorrientes,
    setOpenDialogConsultaCuentasCorrientes,
  ] = useState(false);
  const [clientsInShape, setClientsInShape] = useState<Client[]>([]);

  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: import.meta.env.VITE_MAP_API,
    libraries: libraries,
  });

  const getClientsInsideShape = (shapeType: string): Client[] => {
    let clients: Client[] = [];
    let client: Client;

    if (shapeType === "rectangle") {
      for (client of filteredClients) {
        let latLng = new google.maps.LatLng(client.x, client.y);
        let selectedShape = selectedShapeRef.current!
          .overlay as google.maps.Rectangle;
        let isInsideShape: Boolean = selectedShape
          .getBounds()!
          .contains(latLng);
        if (isInsideShape) {
          // console.log("selectedShape: rectangle");
          clients.push(client);
        }
      }
    }

    if (shapeType === "circle") {
      for (client of filteredClients) {
        let latLng = new google.maps.LatLng(client.x, client.y);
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
          clients.push(client);
        }
      }
    }

    if (shapeType === "polygon") {
      for (client of filteredClients) {
        let latLng = new google.maps.LatLng(client.x, client.y);
        let selectedShape = selectedShapeRef.current!
          .overlay as google.maps.Polygon;
        let isInsideShape: Boolean = google.maps.geometry.poly.containsLocation(
          latLng,
          selectedShape
        );
        if (isInsideShape) {
          // console.log("selectedShape: polygon");
          clients.push(client);
        }
      }
    }

    return clients;
  };

  const handleClickVentas = () => {
    if (selectedShapeRef.current === null) {
      alert("debe realizar una seleccion");
      return;
    }

    setClientsInShape(getClientsInsideShape(selectedShapeRef.current.type!));
    setOpenDialogConsultaVentas(true);
  };

  const handleClickDevoluciones = () => {
    if (selectedShapeRef.current === null) {
      alert("debe realizar una seleccion");
      return;
    }

    setClientsInShape(getClientsInsideShape(selectedShapeRef.current.type!));
    setOpenDialogConsultaDevoluciones(true);
  };

  const handleClickCuentasCorrientes = () => {
    if (selectedShapeRef.current === null) {
      alert("debe realizar una seleccion");
      return;
    }

    setClientsInShape(getClientsInsideShape(selectedShapeRef.current.type!));
    setOpenDialogConsultaCuentasCorrientes(true);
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

  return isLoaded ? (
    <Container maxWidth={false}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          margin: "20px",
        }}
      >
        <h1>Cliente</h1>
      </Box>
      <Button
        sx={{
          margin: "20px",
        }}
        variant="contained"
        onClick={handleClickVentas}
      >
        Ventas
      </Button>

      <Button
        sx={{
          margin: "20px",
        }}
        variant="contained"
        onClick={handleClickDevoluciones}
      >
        Devoluciones
      </Button>

      <Button
        sx={{
          margin: "20px",
        }}
        variant="contained"
        onClick={handleClickCuentasCorrientes}
      >
        Cuentas Corrientes
      </Button>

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
        onClick={() => setOpenDialogClient(true)}
      >
        Cliente
      </Button>

      {openDialogClient && (
        <NewClient
          openDialog={openDialogClient}
          setOpenDialog={setOpenDialogClient}
        />
      )}

      {openDialogConsultaVentas && (
        <ConsultaVenta
          openDialog={openDialogConsultaVentas}
          setOpenDialog={setOpenDialogConsultaVentas}
          clientsInShape={clientsInShape}
        />
      )}

      {openDialogConsultaDevoluciones && (
        <ConsultaDevolucion
          openDialog={openDialogConsultaDevoluciones}
          setOpenDialog={setOpenDialogConsultaDevoluciones}
          clientsInShape={clientsInShape}
        />
      )}

      {openDialogConsultaCuentasCorrientes && (
        <ConsultaCuentaCorriente
          openDialog={openDialogConsultaCuentasCorrientes}
          setOpenDialog={setOpenDialogConsultaCuentasCorrientes}
          clientsInShape={clientsInShape}
        />
      )}

      <CustomGrid
        mapRef={mapRef}
        setFilteredClients={setFilteredClients}
        selectedMarker={selectedMarker}
        setSelectedMarker={setSelectedMarker}
      />

      <Box>
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={13}
          onLoad={onLoad}
        >
          <MarkerClusterer
            styles={[
              {
                url: MultipleStoreIcon,
                height: 60,
                width: 60,
                textSize: 35,
              },
            ]}
          >
            {(clusterer) => (
              <div>
                {filteredClients.map((client) => (
                  <CustomMarker
                    key={client.codRow}
                    client={client}
                    selectedMarker={selectedMarker}
                    setSelectedMarker={setSelectedMarker}
                    clusterer={clusterer}
                  />
                ))}
              </div>
            )}
          </MarkerClusterer>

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
