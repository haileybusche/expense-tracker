import { Component, inject, OnInit, signal, effect } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';
import { FormsModule } from '@angular/forms';
import { Expense } from '../../models/expense.model';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './edit-expense.html'
})
export class EditExpenseComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  public expenseService = inject(ExpenseService);

  editingExpense = signal<Expense | undefined>(undefined);

  constructor() {
    effect(() => {
      const id = this.route.snapshot.paramMap.get('id');
      const allExpenses = this.expenseService.expenses() as Expense[];
      
      if (id && allExpenses.length > 0 && !this.editingExpense()) {
        const found = allExpenses.find(e => e.id === id);
        if (found) {
          this.editingExpense.set({ ...found });
        }
      }
    });
  }

  ngOnInit() {
  }

  async update() {
    const updated = this.editingExpense();
    if (updated && updated.id) {
      await this.expenseService.updateExpense(updated);
      this.router.navigate(['/view-expenses']);
    }
  }
}