import { useEffect, useState } from "react";
import {
  createTransaction,
  updateTransaction,
} from "../services/transactionService";

const categoryOptions = {
  income: ["Salary", "Freelance", "Investment", "Other"],
  expense: [
    "Food",
    "Transport",
    "Shopping",
    "Bills",
    "Entertainment",
    "Health",
    "Education",
    "Other",
  ],
};

const getInitialFormData = () => ({
  title: "",
  amount: "",
  type: "expense",
  category: "Food",
  date: new Date().toISOString().split("T")[0],
  note: "",
});

function TransactionForm({
  onTransactionChanged,
  editingTransaction,
  onCancelEdit,
}) {
  const [formData, setFormData] = useState(getInitialFormData());
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (editingTransaction) {
      setFormData({
        title: editingTransaction.title,
        amount: editingTransaction.amount,
        type: editingTransaction.type,
        category: editingTransaction.category,
        date: new Date(editingTransaction.date).toISOString().split("T")[0],
        note: editingTransaction.note || "",
      });
      setMessage("");
    }
  }, [editingTransaction]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name === "type") {
      setFormData((previousData) => ({
        ...previousData,
        type: value,
        category: categoryOptions[value][0],
      }));
      return;
    }

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSubmitting(true);
      setMessage("");

      const transactionData = {
        ...formData,
        amount: Number(formData.amount),
      };

      if (editingTransaction) {
        await updateTransaction(editingTransaction._id, transactionData);
        setMessage("Transaction updated successfully.");
        onCancelEdit();
      } else {
        await createTransaction(transactionData);
        setMessage("Transaction added successfully.");
      }

      setFormData(getInitialFormData());
      onTransactionChanged();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to save transaction.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    setFormData(getInitialFormData());
    setMessage("");
    onCancelEdit();
  };

  return (
    <section className="transaction-form-card">
      <div className="section-heading">
        <div>
          <p className="section-label">
            {editingTransaction ? "UPDATE RECORD" : "NEW RECORD"}
          </p>
          <h2>{editingTransaction ? "Edit Transaction" : "Add Transaction"}</h2>
        </div>

        <span className="form-badge">
          {editingTransaction ? "Editing" : "Quick Add"}
        </span>
      </div>

      <form className="transaction-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Transaction title</label>
          <input
            id="title"
            type="text"
            name="title"
            placeholder="e.g. Grocery shopping"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount</label>

          <div className="amount-input">
            <span>₹</span>
            <input
              id="amount"
              type="number"
              name="amount"
              placeholder="0.00"
              min="0.01"
              step="0.01"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="type">Type</label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              {categoryOptions[formData.type].map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="date">Transaction date</label>
          <input
            id="date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="note">
            Note <span>Optional</span>
          </label>
          <textarea
            id="note"
            name="note"
            placeholder="Add a short note..."
            value={formData.note}
            onChange={handleChange}
            maxLength="250"
          />
        </div>

        <button className="primary-button" type="submit" disabled={submitting}>
          {submitting
            ? "Saving..."
            : editingTransaction
              ? "Update Transaction"
              : "Add Transaction"}
        </button>

        {editingTransaction && (
          <button
            className="secondary-button"
            type="button"
            onClick={handleCancel}
          >
            Cancel Editing
          </button>
        )}
      </form>

      {message && <p className="form-message">{message}</p>}
    </section>
  );
}

export default TransactionForm;
