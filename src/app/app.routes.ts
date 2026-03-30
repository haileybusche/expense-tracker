import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { ExpenseList } from './components/expense-list/expense-list';
import { ExpenseFormComponent } from './components/expense-form/expense-form';
import { EditExpenseComponent } from './components/edit-expense/edit-expense';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'add', component: ExpenseFormComponent },
  { path: 'view-expenses', component: ExpenseList },
  { path: 'edit/:id', component: EditExpenseComponent },
  { path: '**', redirectTo: '' }
];