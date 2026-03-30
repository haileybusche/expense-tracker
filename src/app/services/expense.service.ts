import { Injectable, signal } from '@angular/core';
import { Expense } from '../models/expense.model';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private expensesSignal = signal<Expense[]>([]);

  expenses = this.expensesSignal.asReadonly();

  addExpense(expense: Expense) {
    this.expensesSignal.update(all => [...all, expense]);
  }

  deleteExpense(id: number) {
    this.expensesSignal.update(all => all.filter(e => e.id !== id));
  }

  updateExpense(updatedExpense: Expense) {
    this.expensesSignal.update(all => 
      all.map(item => item.id === updatedExpense.id ? updatedExpense : item)
    );
}
}
