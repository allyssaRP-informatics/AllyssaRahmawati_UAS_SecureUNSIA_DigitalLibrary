const Member = require('../Model/Member');

exports.getAllMembers = async (req, res) => {
    try {
        const members = await Member.find();

        res.status(200).json(members);
    } catch (error) {
        res.status(500).json({
            message: 'Gagal mengambil data anggota',
            error: error.message
        });
    }
};

exports.getMemberById = async (req, res) => {
    try {
        const member = await Member.findById(req.params.id);

        if (!member) {
            return res.status(404).json({
                message: 'Anggota tidak ditemukan'
            });
        }

        res.status(200).json(member);
    } catch (error) {
        res.status(500).json({
            message: 'Gagal mengambil data anggota',
            error: error.message
        });
    }
};

exports.createMember = async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;

        if (!name || !email || !phone || !address) {
            return res.status(400).json({
                message: 'Name, email, phone, dan address wajib diisi'
            });
        }

        const existingMember = await Member.findOne({ email });

        if (existingMember) {
            return res.status(400).json({
                message: 'Email anggota sudah terdaftar'
            });
        }

        const member = await Member.create({
            name,
            email,
            phone,
            address
        });

        res.status(201).json({
            message: 'Anggota berhasil ditambahkan',
            data: member
        });
    } catch (error) {
        res.status(500).json({
            message: 'Gagal menambahkan anggota',
            error: error.message
        });
    }
};

exports.updateMember = async (req, res) => {
    try {
        const member = await Member.findById(req.params.id);

        if (!member) {
            return res.status(404).json({
                message: 'Anggota tidak ditemukan'
            });
        }

        const { name, email, phone, address } = req.body;

        if (name) member.name = name;
        if (email) member.email = email;
        if (phone) member.phone = phone;
        if (address) member.address = address;

        await member.save();

        res.status(200).json({
            message: 'Data anggota berhasil diperbarui',
            data: member
        });
    } catch (error) {
        res.status(500).json({
            message: 'Gagal memperbarui data anggota',
            error: error.message
        });
    }
};

exports.deleteMember = async (req, res) => {
    try {
        const member = await Member.findById(req.params.id);

        if (!member) {
            return res.status(404).json({
                message: 'Anggota tidak ditemukan'
            });
        }

        await member.deleteOne();

        res.status(200).json({
            message: 'Anggota berhasil dihapus'
        });
    } catch (error) {
        res.status(500).json({
            message: 'Gagal menghapus anggota',
            error: error.message
        });
    }
};