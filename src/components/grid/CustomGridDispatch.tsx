import { DataGrid, esES } from "@mui/x-data-grid";
import {
  GridRowSelectionModel,
  GridRowId,
  GridRowParams,
  GridColDef,
  GridRenderCellParams,
} from "@mui/x-data-grid/models";
import { Dispatch, SetStateAction, useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import "./CustomGrid.css";
import { useGetCarriers, useGetDespachos } from "../../hooks/useDispatch";
import { Carrier, FilteredDespachosObject } from "../../types/dispatch.types";
import { Avatar } from "@mui/material";
import { Despacho } from "../../types/dispatch.types";
import CircularProgress from "@mui/material/CircularProgress";

type CustomGridDispatchProps = {
  filteredDespachos: Despacho[];
  setFilteredDespachos: Dispatch<SetStateAction<Despacho[]>>;
  setSelectedCarrier: Dispatch<SetStateAction<Carrier | null>>;
};

export default function CustomGridDispatch(props: CustomGridDispatchProps) {
  const { filteredDespachos, setFilteredDespachos, setSelectedCarrier } = props;

  const [selectionModel, setSelectionModel] = useState<GridRowId[]>([]);
  const [paginationModel, setPaginationModel] = useState({
    pageSize: 5,
    page: 0,
  });
  const [selectedVehiculoId, setSelectedVehiculoId] = useState("0");
  const [selectedCarrierColor, setSelectedCarrierColor] =
    useState("rgb(97, 97, 97)");
  // const { status, error, data } = useGetCarriers();
  const {
    status: statusDespachos,
    error: errorDespachos,
    data: dataDespachos,
  } = useGetDespachos(selectedVehiculoId, selectedCarrierColor);

  useEffect(() => {
    if (dataDespachos) {
      // concat array a nivel de cid_direnvio
      const merged = [
        ...filteredDespachos
          .concat(dataDespachos)
          .reduce(
            (m, o) =>
              m.set(
                o.cid_direnvio,
                Object.assign(m.get(o.cid_direnvio) || {}, o)
              ),
            new Map()
          )
          .values(),
      ];
      setFilteredDespachos(merged);
    }
  }, [dataDespachos]);

  let data: Carrier[] = [
    {
      Movi: "000000001",
      Placa: "0213322        ",
      Chofer: "OFICINA                                 ",
      Clientes: 0,
      Pedidos: 0,
      Peso: 0,
      tara: 200000,
      libre: 200000,
      Guia: "0              ",
      ClteSinXY: 0,
      icono: "                                        ",
      numero: 0,
      color: "green",
      Rgb: "           ",
      color_hex: "       ",
      PorcentajeOcupado: 100,
      cvehiculo_id: "000001",
      cia: "1 ",
      oficina: "*",
    },
    {
      Movi: "00000001",
      Placa: "ATS - 887      ",
      Chofer: "ESPINOZA HUANGAL, WILFREDO              ",
      Clientes: 0,
      Pedidos: 0,
      Peso: 0,
      tara: 300000,
      libre: 300000,
      Guia: "0              ",
      ClteSinXY: 0,
      icono: "                                        ",
      numero: 0,
      color: "magenda",
      Rgb: "           ",
      color_hex: "       ",
      PorcentajeOcupado: 100,
      cvehiculo_id: "000002",
      cia: "1 ",
      oficina: "*",
    },
    {
      Movi: "00000002",
      Placa: "ATS-884        ",
      Chofer: "MATA PARIONA JOSE                       ",
      Clientes: 0,
      Pedidos: 0,
      Peso: 0,
      tara: 500000,
      libre: 500000,
      Guia: "0              ",
      ClteSinXY: 0,
      icono: "                                        ",
      numero: 0,
      color: "blue",
      Rgb: "           ",
      color_hex: "       ",
      PorcentajeOcupado: 100,
      cvehiculo_id: "000003",
      cia: "1",
      oficina: "*",
    },
    {
      Movi: "00000003",
      Placa: "ATT-900        ",
      Chofer: "MONTEVERDE CALDERON JAMY ANDERSON       ",
      Clientes: 0,
      Pedidos: 0,
      Peso: 0,
      tara: 5000000,
      libre: 5000000,
      Guia: "0              ",
      ClteSinXY: 0,
      icono: "                                        ",
      numero: 0,
      color: "red",
      Rgb: "           ",
      color_hex: "       ",
      PorcentajeOcupado: 100,
      cvehiculo_id: "000004",
      cia: "1 ",
      oficina: "*",
    },
  ];

  const columns: GridColDef[] = [
    {
      field: "cia",
      headerName: "Cia",
      width: 50,
    },
    {
      field: "oficina",
      headerName: "ofi",
      width: 50,
    },
    {
      field: "Movi",
      headerName: "Nro",
      width: 100,
    },
    {
      field: "Placa",
      headerName: "Placa",
      width: 100,
    },
    {
      field: "Chofer",
      headerName: "Chofer",
      width: 300,
    },
    {
      field: "Despachoes",
      headerName: "Despachoes",
      width: 70,
      type: "number",
    },
    {
      field: "Pedidos",
      headerName: "Pedidos",
      width: 70,
      type: "number",
    },
    {
      field: "Peso",
      headerName: "Peso",
      width: 50,
      type: "number",
    },
    {
      field: "tara",
      headerName: "Tara",
      width: 100,
      type: "number",
    },
    {
      field: "libre",
      headerName: "Libre",
      width: 100,
      type: "number",
    },
    {
      field: "Guia",
      headerName: "Guia",
      width: 100,
      type: "number",
    },
    {
      field: "ClteSinXY",
      headerName: "Sin Ubic!",
      width: 70,
      type: "number",
    },
    {
      field: "icono",
      headerName: "",
      width: 50,
      renderCell: (params: GridRenderCellParams<Carrier>) => {
        return (
          <Avatar sx={{ bgcolor: getColorIcon(params.row.color) }}>1</Avatar>
        );
      },
    },
    {
      field: "numero",
      headerName: "Numero",
      width: 70,
      renderCell: (params: GridRenderCellParams<Carrier>) => {
        return (
          <Box
            sx={{
              bgcolor: getColorIcon(params.row.color),
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: "right",
              alignItems: "center",
              paddingRight: "2px",
            }}
          >
            1
          </Box>
        );
      },
    },
  ];

  const getColorIcon = (color: string) => {
    switch (color) {
      case "black":
        return "rgb(97, 97, 97)";
      case "blue":
        return "rgb(16, 111, 160)";
      case "brown":
        return "rgb(160, 66, 17)";
      case "green":
        return "rgb(87, 167, 22)";
      case "magenda":
        return "rgb(164, 20, 143)";
      case "red":
        return "rgb(160, 16, 53)";
      case "violet":
        return "rgb(238, 130, 238)";
      case "yellow":
        return "rgb(255, 255, 0)";
      case "grey":
        return "rgb(192, 192, 192)";
      default:
        return "rgb(0, 0, 0)";
    }
  };

  const getSelectedCarrier = (selection: GridRowSelectionModel): Carrier => {
    return data.find((data: Carrier) => data.Movi === selection[0])!;
  };

  const handleOnSelectionChange = (selection: GridRowSelectionModel) => {
    if (selection.length > 1) {
      const selectionSet = new Set(selectionModel);
      const result = selection.filter((s) => !selectionSet.has(s));
      setSelectionModel(result);
      setSelectedCarrier(getSelectedCarrier(result));
    } else {
      setSelectionModel(selection);
      setSelectedCarrier(getSelectedCarrier(selection));
    }
  };

  const handleOnRowDoubleClick = (params: GridRowParams<Carrier>) => {
    setSelectedVehiculoId(params.row.cvehiculo_id);
    setSelectedCarrierColor(params.row.color);
  };

  return (
    <>
      <Modal
        open={statusDespachos === "loading" && selectedVehiculoId !== "0"}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: "absolute" as "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 250,
            bgcolor: "background.paper",
            border: "2px solid #000",
            boxShadow: 24,
            p: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Cargando Despachos ...
          <CircularProgress sx={{ m: "5px" }} />
        </Box>
      </Modal>
      <Box
        sx={{
          height: "365px",
          width: "100%",
        }}
      >
        <DataGrid
          sx={{
            "& .MuiDataGrid-columnHeaderCheckbox .MuiDataGrid-columnHeaderTitleContainer":
              {
                display: "none",
              },
          }}
          loading={status === "loading"}
          rows={data || []}
          columns={columns}
          getRowId={(row) => row.Movi}
          checkboxSelection
          columnHeaderHeight={32}
          paginationModel={paginationModel}
          onPaginationModelChange={setPaginationModel}
          pageSizeOptions={[5, 10, 12, 20]}
          localeText={esES.components.MuiDataGrid.defaultProps.localeText}
          rowSelectionModel={selectionModel}
          onRowSelectionModelChange={handleOnSelectionChange}
          onRowDoubleClick={handleOnRowDoubleClick}
          disableRowSelectionOnClick
        />
      </Box>
    </>
  );
}
