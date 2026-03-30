import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';
import { FormsModule } from '@angular/forms';
import { Expense } from '../../models/expense.model';

@Component({
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit-expense.html'
})
export class EditExpenseComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  public expenseService = inject(ExpenseService);

  editingExpense = signal<Expense | undefined>(undefined);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const found = this.expenseService.expenses().find(e => e.id === id);
    this.editingExpense.set(found ? { ...found } : undefined);
  }

  update() {
    const updated = this.editingExpense();
    if (updated) {
      this.expenseService.updateExpense(updated);
      this.router.navigate(['/']);
    }
  }
}