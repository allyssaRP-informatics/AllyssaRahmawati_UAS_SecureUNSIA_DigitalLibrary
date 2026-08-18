const Loan = require('../Model/Loan');
const Book = require('../Model/Book');
const Member = require('../Model/Member');

exports.getAllLoans = async (req, res) => {
    try {
        const loans = await Loan.find()
            .populate('book')
            .populate('member');

        res.status(200).json(loans);
    } catch (error) {
        res.status(500).json({
            message: 'Gagal mengambil data peminjaman',
            error: error.message
        });
    }
};

exports.createLoan = async (req, res) => {
    try {
        const { book, member, dueDate } = req.body;

        if (!book || !member || !dueDate) {
            return res.status(400).json({
                message: 'Book, member, dan dueDate wajib diisi'
            });
        }

        const existingBook = await Book.findById(book);

        if (!existingBook) {
            return res.status(404).json({
                message: 'Buku tidak ditemukan'
            });
        }

        const existingMember = await Member.findById(member);

        if (!existingMember) {
            return res.status(404).json({
                message: 'Anggota tidak ditemukan'
            });
        }

        const activeLoan = await Loan.findOne({
            book,
            status: 'borrowed'
        });

        if (activeLoan) {
            return res.status(400).json({
                message: 'Buku sedang dipinjam'
            });
        }

        const loan = await Loan.create({
            book,
            member,
            dueDate
        });

        const result = await Loan.findById(loan._id)
            .populate('book')
            .populate('member');

        res.status(201).json({
            message: 'Peminjaman berhasil dicatat',
            data: result
        });
    } catch (error) {
        res.status(500).json({
            message: 'Gagal mencatat peminjaman',
            error: error.message
        });
    }
};

exports.returnLoan = async (req, res) => {
    try {
        const loan = await Loan.findById(req.params.id);

        if (!loan) {
            return res.status(404).json({
                message: 'Data peminjaman tidak ditemukan'
            });
        }

        if (loan.status === 'returned') {
            return res.status(400).json({
                message: 'Buku sudah dikembalikan'
            });
        }

        loan.status = 'returned';
        loan.returnDate = new Date();

        await loan.save();

        const result = await Loan.findById(loan._id)
            .populate('book')
            .populate('member');

        res.status(200).json({
            message: 'Buku berhasil dikembalikan',
            data: result
        });
    } catch (error) {
        res.status(500).json({
            message: 'Gagal mengembalikan buku',
            error: error.message
        });
    }
};