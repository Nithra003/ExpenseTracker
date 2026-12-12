
package com.expensetracker.expense_tracker.Repository;

import com.expensetracker.expense_tracker.Model.PaymentMethod;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentMethodRepository extends JpaRepository<PaymentMethod, Long> {

}
