import * as React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

interface NewClientTabProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

export function NewClientTabPanel(props: NewClientTabProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`new-client-tabpanel-${index}`}
      aria-labelledby={`new-client-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}
