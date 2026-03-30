import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Required for ngModel
import { Router } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';
import { Expense } from '../../models/expense.model';

@Component({
  selector: 'app-expense-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './expense-form.html'
})
export class ExpenseFormComponent {
  private expenseService = inject(ExpenseService);
  private router = inject(Router);

  newExpense: Expense = {
    id: Date.now(), 
    title: '',
    amount: 0,
    category: 'Food',
    date: new Date()
  };

  saveExpense() {
    this.expenseService.addExpense({ ...this.newExpense });
    
    this.router.navigate(['/']);
  }
}