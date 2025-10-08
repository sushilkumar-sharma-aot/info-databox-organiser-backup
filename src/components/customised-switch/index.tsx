"use client";
import * as React from "react";
import { styled } from "@mui/material/styles";
import FormGroup from "@mui/material/FormGroup";
import Switch, { SwitchProps } from "@mui/material/Switch";

const IOSSwitch = styled((props: SwitchProps) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => {
  const isDarkMode = theme.palette.mode === "dark";

  return {
    width: 36,
    height: 20,
    padding: 0,
    "& .MuiSwitch-switchBase": {
      padding: 0,
      margin: 2,
      bottom: "2px",
      transitionDuration: "300ms",
      "&.Mui-checked": {
        transform: "translateX(16px)", // 👈 was 23px, adjusted
        color: "#fff",
        "& + .MuiSwitch-track": {
          backgroundColor: isDarkMode ? "#2ECA45" : "#65C466",
          opacity: 1,
          border: 0,
        },
        "&.Mui-disabled + .MuiSwitch-track": {
          opacity: 0.5,
        },
      },
      "&.Mui-focusVisible .MuiSwitch-thumb": {
        color: "#33cf4d",
        border: "6px solid #fff",
      },
      "&.Mui-disabled .MuiSwitch-thumb": {
        color: isDarkMode ? theme.palette.grey[600] : theme.palette.grey[100],
      },
      "&.Mui-disabled + .MuiSwitch-track": {
        opacity: isDarkMode ? 0.3 : 0.7,
      },
    },
    "& .MuiSwitch-thumb": {
      boxSizing: "border-box",
      width: 16,
      height: 16,
    },
    "& .MuiSwitch-track": {
      borderRadius: 10,
      backgroundColor: isDarkMode ? "#39393D" : "#E9E9EA",
      opacity: 1,
      transition: theme.transitions.create(["background-color"], {
        duration: 500,
      }),
    },
  };
});

interface Props {
  checked: boolean;
  handleChange: () => void;
}

export default function CustomizedSwitches(props: Props) {
  return (
    <FormGroup>
      <IOSSwitch
        sx={{ m: 1 }}
        checked={props.checked}
        onChange={props.handleChange}
      />
    </FormGroup>
  );
}
