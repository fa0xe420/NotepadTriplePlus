import Toolbar from "@mui/material/Toolbar";
import AppBar from "@mui/material/AppBar";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import AddIcon from "@mui/icons-material/Add";
import RateReviewIcon from '@mui/icons-material/RateReview';
import Button from "@mui/material/Button";
import { useColorMode } from "../context/ThemeContext";

export function NavBar({ stat, setStat, startCreatingNote, isCreating, isMarkdown, setIsMarkdown }) {
  const { mode, toggleColorMode } = useColorMode();

  function openCloseDrawer() {
    setStat(!stat);
  }
  
  function handleChangeView() {
    setIsMarkdown(!isMarkdown);
  }

  return (
    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar>
        <IconButton onClick={openCloseDrawer}>
          <MenuIcon />
        </IconButton>

        <IconButton onClick={toggleColorMode} color="inherit">
          {mode === "dark" ? <DarkModeIcon /> : <LightModeIcon />}
        </IconButton>

        <Button
          startIcon={<AddIcon />}
          onClick={startCreatingNote}
          disabled={isCreating}
        >
          add notes
        </Button>

        <Button
          startIcon={<RateReviewIcon />}
          onClick={handleChangeView}
        >
          View in .md
        </Button>

      </Toolbar>
    </AppBar>
  );
}