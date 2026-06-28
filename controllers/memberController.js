const User = require('../models/User');
const Borrow = require('../models/Borrow');

const getMembers = async (req, res, next) => {
  try {
    const members = await User.find({ role: 'member' }).select('-password').sort({ createdAt: -1 });
    res.json({ success: true, members });
  } catch (error) {
    next(error);
  }
};

const deleteMember = async (req, res, next) => {
  const { id } = req.params;

  try {
    const member = await User.findById(id);
    if (!member || member.role !== 'member') {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }

    await User.deleteOne({ _id: member._id });
    res.json({ success: true, message: 'Member removed successfully' });
  } catch (error) {
    next(error);
  }
};

const getMyBorrowedBooks = async (req, res, next) => {
  const memberId = req.user._id;

  try {
    const borrowedBooks = await Borrow.find({ memberId, status: 'borrowed' })
      .populate('bookId', 'title author isbn category')
      .sort({ borrowDate: -1 });

    res.json({ success: true, borrowedBooks });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMembers, deleteMember, getMyBorrowedBooks };
