import { InfoWindow, Marker } from "@react-google-maps/api";
import { Dispatch, SetStateAction, useState } from "react";
import StoreIcon from "/assets/store-icon.png";
import { Client } from "../../types/client.types";
import ClientInfo from "../client-info/ClientInfo";
import ClientInfoVentas from "../client-info/ClientInfoVentas";
import ClientInfoDevoluciones from "../client-info/ClientInfoDevoluciones";
import ClientInfoMotivoDevolucion from "../client-info/ClientInfoMotivosDevoluciones";

type CustomMarkerProps = {
  client: Client;
  selectedMarker: string;
  setSelectedMarker: Dispatch<SetStateAction<string>>;
  clusterer: any;
};

export default function CustomMarker(props: CustomMarkerProps) {
  const { client, selectedMarker, setSelectedMarker, clusterer } = props;

  const [isRightClickMarker, setIsRightClickMarker] = useState(false);

  const handleClickMarker = () => {
    setSelectedMarker(client.codRow);
    setIsRightClickMarker(false);
  };

  const handleRightClickMarker = () => {
    setSelectedMarker(client.codRow);
    setIsRightClickMarker(true);
  };

  const handleCloseInfoWindow = () => {
    setSelectedMarker("");
    setIsRightClickMarker(false);
  };

  return (
    <Marker
      key={client.codRow}
      position={new google.maps.LatLng(client.x, client.y)}
      onClick={() => handleClickMarker()}
      onRightClick={() => handleRightClickMarker()}
      clusterer={clusterer}
      icon={{
        url: StoreIcon,
        scaledSize: new google.maps.Size(50, 50),
        labelOrigin: new google.maps.Point(33, 70),
      }}
      label={{
        text: client.cnomb_clie,
        fontWeight: "bold",
        fontSize: "20px",
      }}
    >
      {selectedMarker === client.codRow && (
        <InfoWindow onCloseClick={handleCloseInfoWindow}>
          {isRightClickMarker ? (
            <div
              style={{
                minWidth: "300px",
                minHeight: "300px",
                // height: "500px",
              }}
            >
              <ClientInfoVentas clientId={client.cid_clie} />
              <ClientInfoDevoluciones clientId={client.cid_clie} />
              <ClientInfoMotivoDevolucion clientId={client.cid_clie} />
            </div>
          ) : (
            <ClientInfo client={client} />
          )}
        </InfoWindow>
      )}
    </Marker>
  );
}
