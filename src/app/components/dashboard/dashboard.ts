import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseService } from '../../services/expense.service';
import { Expense } from '../../models/expense.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html'
})
export class DashboardComponent {
  private expenseService = inject(ExpenseService);

expenses = this.expenseService.expenses;

totalExpenses = computed(() =>
  (this.expenses() as Expense[]).reduce((sum, e) => sum + e.amount, 0)
);

count = computed(() => (this.expenses() as Expense[]).length);

highestExpense = computed(() =>
  Math.max(0, ...(this.expenses() as Expense[]).map(e => e.amount))
);

  averageExpense = computed(() =>
    this.count() > 0 ? this.totalExpenses() / this.count() : 0
  );
}