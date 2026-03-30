import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseService } from '../../services/expense.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html'
})
export class DashboardComponent {
  expenseService = inject(ExpenseService);

  totalExpenses = computed(() => 
    this.expenseService.expenses().reduce((sum, e) => sum + e.amount, 0)
  );

  count = computed(() => this.expenseService.expenses().length);

  highestExpense = computed(() => 
    Math.max(0, ...this.expenseService.expenses().map(e => e.amount))
  );

  averageExpense = computed(() => 
    this.count() > 0 ? this.totalExpenses() / this.count() : 0
  );
}