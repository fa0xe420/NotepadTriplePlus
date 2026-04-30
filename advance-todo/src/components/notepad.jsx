import TextField from "@mui/material/TextField";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function NotePad({
  notes,
  setNotes,
  selectedNoteId,
  isMarkdown,
}) {
  const selectedNote = notes.find((note) => note.id === selectedNoteId);

  function handleContentInput(event) {
    const newContent = event.target.value;

    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === selectedNoteId
          ? { ...note, content: newContent }
          : note
      )
    );
  }

  return isMarkdown ? (
    <ReactMarkdown remarkPlugins={[remarkGfm]}>
      {selectedNote?.content || ""}
    </ReactMarkdown>
  ) : (
    <TextField
      multiline
      fullWidth
      variant="standard"
      slotProps={{
        input: {
          disableUnderline: true,
          sx: {
            height: "100%",
            alignItems: "flex-start",
          },
        },
      }}
      sx={{
        height: "100%",
      }}
      value={selectedNote?.content || ""}
      onChange={handleContentInput}
    />
  );
}