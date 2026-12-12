
package com.expensetracker.expense_tracker.Repository;

import com.expensetracker.expense_tracker.Model.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category, Long> {

}
