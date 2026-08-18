const Book = require('../Model/Book');
const Member = require('../Model/Member');
const Loan = require('../Model/Loan');

exports.getDashboardSummary = async (req, res) => {
    try {
        const totalBooks = await Book.countDocuments();

        const totalMembers = await Member.countDocuments();

        const totalLoans = await Loan.countDocuments();

        const borrowedBooks = await Loan.countDocuments({
            status: 'borrowed'
        });

        const returnedBooks = await Loan.countDocuments({
            status: 'returned'
        });

        const availableBooks = totalBooks - borrowedBooks;

        res.status(200).json({
            totalBooks,
            totalMembers,
            totalLoans,
            availableBooks,
            loanStatus: {
                borrowed: borrowedBooks,
                returned: returnedBooks
            }
        });
    } catch (error) {
        res.status(500).json({
            message: 'Gagal mengambil data dashboard',
            error: error.message
        });
    }
};