const Transaction = require('../models/Transaction');

exports.getTransactions = async (req, res) => {
    const transactions = await Transaction.find({ userId: req.userId }).sort({ date: -1 });
    res.json(transactions);
};

exports.addTransaction = async (req, res) => {
    const transaction = new Transaction({ ...req.body, userId: req.userId });
    await transaction.save();
    res.status(201).json(transaction);
};

exports.deleteTransaction = async (req, res) => {
    await Transaction.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    res.json({ msg: "Transaction deleted" });
};

