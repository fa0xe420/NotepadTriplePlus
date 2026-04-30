import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import TextField from "@mui/material/TextField";
import Toolbar from "@mui/material/Toolbar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useState } from "react";

export function SideMenu({
  stat,
  notes,
  setNotes,
  isCreating,
  setIsCreating,
  setSelectedNoteId,
}) {
  const drawerWidth = 240;

  const [name, setName] = useState("");

  // for the right click menu
  const [contextMenu, setContextMenu] = useState(null);

  function createNotes() {
    if (name.trim() === "") return;

    const newNote = {
      id: crypto.randomUUID(),
      name: name.trim(),
      content: "",
    };

    setNotes([...notes, newNote]);
    setName("");
    setIsCreating(false);
  }

  function handleEnter(event) {
    if (event.key === "Enter") {
      createNotes();
    }
  }

  // connected with onBlur which make to cancel the creation of a new note when I click some where else
  function cancelCreate() {
    setName("");
    setIsCreating(false);
  }

  function handleDelete(id) {
    // 여기서 local로 안 지우는 이유가 내가 모든 노트를 스테이트 하나에 저장을 해놨잖아
    // 가장 최근 값이 prevNotes임 filter는 여기서 id를 제외한 모든 id를 살려둠
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
    setContextMenu(null);
  }

  return (
    <Drawer
      anchor="left"
      open={stat}
      hideBackdrop
      variant="persistent"
      sx={{
        // this give order that this laywill take this space
        width: stat ? drawerWidth : 0,
        flexShrink: 0,
        // this is for the visualizing
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
        },
      }}
    >
      <Toolbar />
      <List>
        {isCreating && (
          <ListItem>
            <TextField
              fullWidth
              autoFocus
              placeholder="New note name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              onKeyDown={handleEnter}
              onBlur={cancelCreate}
            />
          </ListItem>
        )}

        {notes.map((item) => (
          <ListItem
            button
            key={item.id}
            onClick={() => setSelectedNoteId(item.id)}
            onContextMenu={(event) => {
              event.preventDefault();
              console.log(item);
              setContextMenu({
                mouseX: event.clientX,
                mouseY: event.clientY,
                noteId: item.id,
              });
            }}
          >
            {item.name}
          </ListItem>
        ))}
      </List>

      <Menu
        open={contextMenu !== null}     // null이 아닐때면 존재해라
        onClose={() => setContextMenu(null)} // onClose이거는 nui가 알아서 언제 닫혀있어야하는 알려줌.
        anchorReference="anchorPosition"
        anchorPosition={
          contextMenu !== null
            ? { top: contextMenu.mouseY, left: contextMenu.mouseX }
            : undefined
        }
      >
        <MenuItem onClick={() => handleDelete(contextMenu.noteId)}>
          delete
        </MenuItem>
      </Menu>
    </Drawer>
  );
}
