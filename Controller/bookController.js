const Book = require('../Model/Book');

exports.getAllBooks = async (req, res) => {
    try {
        const books = await Book.find();

        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({
            message: "Gagal mengambil data buku",
            error: error.message
        });
    }
};

exports.createBook = async (req, res) => {
    try {
        const { title, author, genre } = req.body;

        if (!title || !author || !genre) {
            return res.status(400).json({
                message: "Title, Author, dan Genre wajib diisi"
            });
        }

        const newBook = await Book.create({
            title,
            author,
            genre
        });

        res.status(201).json({
            message: "Buku berhasil ditambahkan",
            data: newBook
        });
    } catch (error) {
        res.status(500).json({
            message: "Gagal menambahkan buku",
            error: error.message
        });
    }
};

exports.updateBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Buku tidak ditemukan"
            });
        }

        const { title, author, genre } = req.body;

        if (title) {
            book.title = title;
        }

        if (author) {
            book.author = author;
        }

        if (genre) {
            book.genre = genre;
        }

        await book.save();

        res.status(200).json({
            message: "Data buku berhasil diperbarui",
            data: book
        });
    } catch (error) {
        res.status(500).json({
            message: "Gagal memperbarui data buku",
            error: error.message
        });
    }
};

exports.deleteBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Buku tidak ditemukan"
            });
        }

        await book.deleteOne();

        res.status(200).json({
            message: "Buku berhasil dihapus"
        });
    } catch (error) {
        res.status(500).json({
            message: "Gagal menghapus buku",
            error: error.message
        });
    }
};