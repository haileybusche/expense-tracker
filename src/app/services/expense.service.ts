import { inject, Injectable, signal } from '@angular/core';
import { Expense } from '../models/expense.model';
import { Firestore, collection, collectionData, addDoc, deleteDoc, doc, updateDoc } from '@angular/fire/firestore';
import { toSignal } from '@angular/core/rxjs-interop';
import { query } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private firestore = inject(Firestore);
  
  private expenseCollection = collection(this.firestore, 'transactions');

expenses = signal<Expense[]>([
    { id: '1', title: 'Groceries at Hornbacher\'s', amount: 85.50, category: 'Food', date: '2026-04-20', type: 'Expense' },
    { id: '2', title: 'Monthly Rent', amount: 650.00, category: 'Rent', date: '2026-04-01', type: 'Expense' },
    { id: '3', title: 'Part-time Job Pay', amount: 450.00, category: 'Income', date: '2026-04-15', type: 'Income' },
    { id: '4', title: 'Gas for car', amount: 40.00, category: 'Travel', date: '2026-04-18', type: 'Expense' },
    { id: '5', title: 'Coffee Study Sesh', amount: 6.75, category: 'Food', date: '2026-04-21', type: 'Expense' }
  ]);

  async addExpense(expense: Omit<Expense, 'id'>) {
    const cleanData = {
      ...expense,
      amount: Number(expense.amount),
      date: new Date().toISOString()
    };
    return addDoc(this.expenseCollection, cleanData);
  }

  async deleteExpense(id: string) {
    const docRef = doc(this.firestore, `transactions/${id}`);
    return deleteDoc(docRef);
  }

  async updateExpense(updatedExpense: Expense) {
    const { id, ...data } = updatedExpense;
    const docRef = doc(this.firestore, `transactions/${id}`);
    return updateDoc(docRef, {
      ...data,
      amount: Number(data.amount)
    });
  }
}