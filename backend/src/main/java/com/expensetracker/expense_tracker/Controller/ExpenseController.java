
package com.expensetracker.expense_tracker.Controller;

import com.expensetracker.expense_tracker.Model.Expense;
import com.expensetracker.expense_tracker.Model.User;
import com.expensetracker.expense_tracker.Repository.UserRepository;
import com.expensetracker.expense_tracker.Service.ExpenseService;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin(origins = "http://localhost:5173")
public class ExpenseController {

    private final ExpenseService expenseService;
    private final UserRepository userRepository;

    public ExpenseController(
            ExpenseService expenseService,
            UserRepository userRepository) {
        this.expenseService = expenseService;
        this.userRepository = userRepository;
    }

    private Long getUserId(Authentication authentication) {
        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return user.getId();
    }

    @PostMapping
    public Expense addExpense(
            @RequestBody Expense expense,
            @RequestParam Long categoryId,
            @RequestParam Long paymentMethodId,
            Authentication authentication) {

        return expenseService.addExpense(
                expense,
                getUserId(authentication),
                categoryId,
                paymentMethodId
        );
    }

    @GetMapping
    public List<Expense> getAllExpenses(Authentication authentication) {
        return expenseService.getAllExpenses(getUserId(authentication));
    }

    @PutMapping("/{id}")
    public Expense updateExpense(
            @PathVariable Long id,
            @RequestBody Expense expense,
            @RequestParam Long categoryId,
            @RequestParam Long paymentMethodId,
            Authentication authentication) {

        return expenseService.updateExpense(
                id,
                expense,
                getUserId(authentication),
                categoryId,
                paymentMethodId
        );
    }

    @DeleteMapping("/{id}")
    public String deleteExpense(
            @PathVariable Long id,
            Authentication authentication) {

        expenseService.deleteExpense(id, getUserId(authentication));
        return "Expense deleted successfully";
    }

    @GetMapping("/total")
    public Object getTotalExpense(Authentication authentication) {
        return expenseService.getTotalExpense(getUserId(authentication));
    }
}
