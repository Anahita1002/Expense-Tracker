import type { Expense } from "../data/setValues";

interface Props {
  expenses: Expense[];
  onDelete: (id ?: number) => void;
}

export function ExpenseList({ expenses, onDelete }: Props) {
  if (expenses.length === 0) {
    return null;
  }
  return (
    <>
        <div className="mb-3"></div>
      <table className="table table-bordered table-hover">
        <thead>
          <tr className="table-primary">
            <th></th>
            <th>Description</th>
            <th>Amount</th>
            <th>Categories</th>
            <th></th>
          </tr>
        </thead>
        <tbody className="table-group-divider">
          {expenses.map((each_expense) => (
            <tr key={each_expense.id}>
              <td>{each_expense.id}</td>
              <td>{each_expense.Description}</td>
              <td>{each_expense.Amount}</td>
              <td>{each_expense.Category}</td>
              <td>
                <button
                  className="btn btn-danger"
                  onClick={() => onDelete(each_expense.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td></td>
            <td>Total Amount</td>
            <td>
              $
              {expenses.reduce(
                (sum, each_expense) => sum + each_expense.Amount,
                0
              )}
            </td>
            <td></td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </>
  );
}
