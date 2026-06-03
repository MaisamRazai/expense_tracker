import { ExpensesProvider } from '../context/ExpensesContext';
import ExpensesDashboard from '../components/ExpensesDashboard';

/**
 * Route entry point for the expenses module. Owns the module's provider so its
 * data/context stays scoped to this feature and isn't lifted into the shell.
 */
export default function ExpensesPage() {
  return (
    <ExpensesProvider>
      <ExpensesDashboard />
    </ExpensesProvider>
  );
}
