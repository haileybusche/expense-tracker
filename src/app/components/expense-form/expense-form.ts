import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';
import { Expense } from '../../models/expense.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-expense-form',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatSelectModule, 
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './expense-form.html'
})
export class ExpenseFormComponent {
  private expenseService = inject(ExpenseService);
  private router = inject(Router);

  newExpense: any = {
    title: '',
    amount: 0,
    category: 'Food',
    type: 'Expense',
    date: new Date(),
    notes: ''
  };

  async saveExpense() {
  try {
    const dataToSave = {
      ...this.newExpense,
      amount: Number(this.newExpense.amount),
      date: new Date().toISOString()
    };

    await this.expenseService.addExpense(dataToSave);
    
    console.log('Expense saved successfully!');
    this.router.navigate(['/']); // Redirect to dashboard
  } catch (error) {
    console.error('Error saving to Firebase:', error);
  }
}
}