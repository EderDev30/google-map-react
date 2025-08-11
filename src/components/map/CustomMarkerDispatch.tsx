import { InfoWindow, Marker } from "@react-google-maps/api";
import { Dispatch, SetStateAction, useState } from "react";
import StoreIcon from "/assets/store-icon.png";
import { Despacho } from "../../types/dispatch.types";

type CustomMarkerDispatchProps = {
  Despacho: Despacho;
};

export default function CustomMarkerDispatch(props: CustomMarkerDispatchProps) {
  const { Despacho } = props;

  return (
    <Marker
      key={
        Despacho.NombreVendedor +
        Despacho.Ruc +
        Despacho.DNI +
        Despacho.CodCorporativo +
        Despacho.color
      }
      position={new google.maps.LatLng(Despacho.x, Despacho.y)}
      icon={{
        url: `/assets/geoicons/4${Despacho.color}1.png`,
        scaledSize: new google.maps.Size(50, 50),
        labelOrigin: new google.maps.Point(33, 70),
      }}
      // label={{
      //   text: Despacho.cnomb_clie,
      //   fontWeight: "bold",
      //   fontSize: "20px",
      // }}
    ></Marker>
  );
}
