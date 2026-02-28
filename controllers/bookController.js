const Book = require("../models/Book");
//USR TRY ,CATCH  & VALIDATE
const reserveBooks = async (req, res) => {
  try{
  const { bookIds } = req.body;
if (!bookIds || !Array.isArray(bookIds) || bookIds.length === 0) {
   
      return res.status(400).json({ msg: "No book IDs provided" });
    }

  const reservedCount = 0;

  bookIds.forEach(async (id) => {
    await Book.findByIdAndUpdate(id, { isAvailable: false });
    reservedCount++;
  });

  res
    .status(200)
    .json({ msg: "Books reserved successfully", count: reservedCount });
 } catch (error) {
    console.error("Reserve Books Error:", error);
    res.status(500).json({ msg: "Server Error" });
  }
};

const deleteBook = async (req, res) => {
  try {
  const { id } = req.params;

  const deletedBook = await Book.findByIdAndRemove(id);

  if (!deletedBook) return res.status(404).json({ msg: "Book not found" });
  res.status(200).json({ msg: "Book deleted" });
} catch (error) {
    console.error("Delete Book Error:", error);
    res.status(500).json({ msg: "Server Error" });
  }
};

module.exports = { reserveBooks, deleteBook };
