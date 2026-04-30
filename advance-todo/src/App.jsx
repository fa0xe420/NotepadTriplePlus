import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";

import { NavBar } from "./components/navbar";
import { SideMenu } from "./components/sidemenu";
import { NotePad } from "./components/notepad";
import { useState, useEffect } from "react";

function App() {
  // check for the stat of sidebar
  const [stat, setStat] = useState(true);
  // check for the creation of a new note
  const [isCreating, setIsCreating] = useState(false);
  const [selectedNoteId, setSelectedNoteId] = useState(null);

  const [isMarkdown, setIsMarkdown] = useState(false);
  
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  // each time there is a modification in the [notes] save the notes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  function startCreatingNote() {
    if (isCreating) return;
    setIsCreating(true);
  }

  return (
    <Box sx={{ display: "flex" }}>
      <NavBar stat={stat} setStat={setStat} startCreatingNote={startCreatingNote} isCreating={isCreating} isMarkdown={isMarkdown} setIsMarkdown={setIsMarkdown} />

      <SideMenu stat={stat} notes={notes} setNotes={setNotes} isCreating={isCreating} setIsCreating={setIsCreating} setSelectedNoteId={setSelectedNoteId} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 2,
        }}
      >
        <Toolbar />
        <NotePad notes={notes} setNotes={setNotes} selectedNoteId={selectedNoteId} isMarkdown={isMarkdown} />
      </Box>
    </Box>
  );
}

export default App;
