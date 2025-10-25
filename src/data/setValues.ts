

export const categories = ["Groceries", "Utilities", "Entertainment", "Transportation", "Healthcare", "Dining Out", "Education", "Personal Care", "Miscellaneous"] as const;

export const testData = [{id: 1, Description: "Grocery shopping", Amount: 150.75, Category: categories[0]},
{ id: 2, Description: "Electricity bill", Amount: 60.00, Category: categories[1]},
{ id: 3, Description: "Movie tickets", Amount: 30.00, Category: categories[2]},
{ id: 4, Description: "Bus pass", Amount: 25.00, Category: categories[3]}];

export interface Expense {
    id?: number;
    Description: string;
    Amount: number;
    Category: typeof categories[number];
}