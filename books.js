const SITE_TITLE = "Books";

const BOOKS = [
  {
    id: "lisbon",              // used in the link, no spaces
    title: "Lisbon, Spring",
    folder: "books/lisbon",
    count: 3,                  // files named 1.png, 2.png, 3.png ...
    ext: "png"
  },
  {
    id: "notes-2026",
    title: "Notes 2026",
    folder: "books/notes-2026",
    // or list filenames yourself, in order (first one is the cover):
    pages: ["cover.jpg", "IMG_0412.PNG", "IMG_0413.PNG"]
  }
];
