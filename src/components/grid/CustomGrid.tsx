import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  Snackbar,
  Alert,
  AlertColor,
} from "@mui/material";
import { DataGrid, esES } from "@mui/x-data-grid";
import {
  GridRowSelectionModel,
  GridRowId,
  GridRowParams,
  GridRowClassNameParams,
} from "@mui/x-data-grid/models";
import { GoogleMap } from "@react-google-maps/api";
import { Dispatch, SetStateAction, useState, MutableRefObject } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import "./CustomGrid.css";
import { useGetClients, useUpdateClientXY } from "../../hooks/useClient";
import { Client } from "../../types/client.types";
import { useQueryClient } from "@tanstack/react-query";
import { CustomDialogTitle } from "../../custom-mui-components/CustomDialogConfig";

type CustomGridProps = {
  mapRef: MutableRefObject<GoogleMap | undefined>;
  setFilteredClients: Dispatch<SetStateAction<Client[]>>;
  selectedMarker: string;
  setSelectedMarker: Dispatch<SetStateAction<string>>;
};

export default function CustomGrid(props: CustomGridProps) {
  const { setFilteredClients, mapRef, selectedMarker, setSelectedMarker } =
    props;

  const [selectionModel, setSelectionModel] = useState<GridRowId[]>([]);
  const [paginationModel, setPaginationModel] = useState({
    pageSize: 5,
    page: 0,
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogDesc, setDialogDesc] = useState("");
  const [openAlert, setOpenAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [severityAlert, setSeverityAlert] = useState<AlertColor>("success");
  const [selectedRow, setSelectedRow] = useState<Client>();
  const [loadingDialog, setLoadingDialog] = useState(false);
  const [showResultDialog, setShowResultDialog] = useState(false);
  const [showResultError, setShowResultError] = useState(false);
  const { status, error, data } = useGetClients();
  const mutationUpdateClientXY = useUpdateClientXY();
  const queryClient = useQueryClient();

  const columns = [
    {
      field: "cid_clie",
      headerName: "cid_clie",
      width: 100,
    },
    {
      field: "cnomb_clie",
      headerName: "cnomb_clie",
      width: 150,
    },
    {
      field: "mdirec_env",
      headerName: "mdirec_env",
      width: 300,
    },
    {
      field: "x",
      headerName: "LAT",
      width: 100,
      type: "number",
    },
    {
      field: "y",
      headerName: "LNG",
      width: 100,
      type: "number",
    },
  ];

  const handleOnSelectionChange = (selection: GridRowSelectionModel) => {
    const selectionSet = new Set(selection);

    // ocultar info de marker si no esta seleccionado
    if (!selectionSet.has(selectedMarker) && selectedMarker !== "") {
      setSelectedMarker("");
    }

    const result = data!.filter((client: Client) => {
      return selectionSet.has(client.codRow);
    });
    setFilteredClients(result);
    setSelectionModel(selection);
  };

  const handleOnRowDoubleClick = (params: GridRowParams<Client>) => {
    // no buscar cuando ya tienen lat y lng
    if (params.row.x !== 0 && params.row.y !== 0) {
      const selectionSet = new Set(selectionModel);
      if (selectionSet.has(params.row.codRow)) {
        mapRef.current!.panTo({
          lat: params.row.x,
          lng: params.row.y,
        });
      }
    } else {
      setSelectedRow(params.row);
      setShowResultDialog(false);
      setDialogDesc(
        `Desea Intentar buscar la direccion automaticamente del cliente: <strong>${params.row.cnomb_clie}</strong>?`
      );
      handleClickOpenDialog();
    }
  };

  const handleGetRowClassName = (params: GridRowClassNameParams<Client>) => {
    if (params.row.x === 0 && params.row.y === 0) return "Mui-disabled-row";
    return "";
  };

  const handleClickOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = (event: object, reason?: string) => {
    if (reason !== "backdropClick") {
      setOpenDialog(false);
    }
  };

  const handleOkDialog = () => {
    setLoadingDialog(true);
    setShowResultError(false);
    const geocoder = new google.maps.Geocoder();

    // Test
    // const dataUpdated = [...data!];
    // const clientUpdated = dataUpdated.find(
    //   (data: Client) => data.codRow === selectedRow!.codRow
    // );
    // clientUpdated!.x = -12.009371;
    // clientUpdated!.y = -77.0012443;
    // queryClient.setQueryData(["clients"], dataUpdated);
    // handleOnSelectionChange([...selectionModel, clientUpdated!.codRow]);
    // mapRef.current!.panTo({
    //   lat: -12.009371,
    //   lng: -77.0012443,
    // });
    // setDialogDesc(`
    // Ubicacion encontrada (${-12.009371},${-77.0012443})
    // </br>
    // Desea guardar la ubicacion?`);
    // setShowResultDialog(true);
    // setLoadingDialog(false);

    geocoder.geocode(
      { address: selectedRow?.mdirec_env },
      (results, status) => {
        if (status == "OK") {
          const resultLocation = results![0].geometry.location;

          const dataUpdated = [...data!];
          const clientUpdated = dataUpdated.find(
            (data: Client) => data.codRow === selectedRow!.codRow
          );
          clientUpdated!.x = resultLocation.lat();
          clientUpdated!.y = resultLocation.lng();
          queryClient.setQueryData(["clients"], dataUpdated);
          handleOnSelectionChange([...selectionModel, clientUpdated!.codRow]);
          mapRef.current!.panTo(resultLocation);
          setDialogDesc(
            `Ubicacion encontrada (${resultLocation.lat()},${resultLocation.lng()})
            <br />
            <strong>Desea guardar la ubicacion?</strong>`
          );
        } else {
          setDialogDesc(
            "Geocode was not successful for the following reason: " + status
          );
          setShowResultError(true);
        }
        setShowResultDialog(true);
        setLoadingDialog(false);
      }
    );
  };

  const handleSaveGeoDialog = async () => {
    const newGeoCliente = {
      cliente: selectedRow!.cid_clie,
      x: selectedRow!.x,
      y: selectedRow!.y,
      direnvio: selectedRow!.cid_direnvio,
      // cliente: "00000004",
      // x: 0,
      // y: 0,
      // direnvio: "000004",
    };
    setLoadingDialog(true);
    await mutationUpdateClientXY.mutateAsync(newGeoCliente, {
      onSuccess: () => {
        setOpenDialog(false);
        setLoadingDialog(false);
        setOpenAlert(true);
        setAlertMessage("Ubicacion guardada correctamente");
        setSeverityAlert("success");
      },
      onError: (error) => {
        setLoadingDialog(false);
        setOpenAlert(true);
        setAlertMessage(`Error al guardar la ubicacion. Error: ${error}`);
        setSeverityAlert("warning");
      },
    });
  };

  const handleCloseAlert = (
    event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenAlert(false);
  };

  return (
    <>
      <Snackbar
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        open={openAlert}
        onClose={handleCloseAlert}
        key="update-cliente-geo-alert"
        autoHideDuration={5000}
      >
        <Alert
          onClose={handleCloseAlert}
          severity={severityAlert}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {alertMessage}
        </Alert>
      </Snackbar>
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        aria-labelledby="alert-dialog-grid-title"
        aria-describedby="alert-dialog-grid-description"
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
          id="alert-dialog-grid-title"
          onClose={handleCloseDialog}
        >
          Ubicacion de Cliente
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
                id="alert-dialog-grid-description"
                dangerouslySetInnerHTML={{ __html: dialogDesc }}
              >
                {/* {dialogDesc} */}
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              {showResultDialog ? (
                showResultError ? (
                  <Button variant="outlined" onClick={handleCloseDialog}>
                    Ok
                  </Button>
                ) : (
                  <>
                    <Button variant="outlined" onClick={handleCloseDialog}>
                      No
                    </Button>
                    <Button variant="outlined" onClick={handleSaveGeoDialog}>
                      Si
                    </Button>
                  </>
                )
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
          height: "365px",
          width: "100%",
        }}
      >
        <DataGrid
          loading={status === "loading"}
          rows={data || []}
          columns={columns}
          getRowId={(row) => row.codRow}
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
          getRowClassName={handleGetRowClassName}
        />
      </Box>
    </>
  );
}
