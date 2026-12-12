
package com.expensetracker.expense_tracker.Service;

import com.expensetracker.expense_tracker.Model.*;
import com.expensetracker.expense_tracker.Repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@Transactional
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final PaymentMethodRepository paymentMethodRepository;

    // Constructor injection
    public ExpenseService(
            ExpenseRepository expenseRepository,
            UserRepository userRepository,
            CategoryRepository categoryRepository,
            PaymentMethodRepository paymentMethodRepository) {

        this.expenseRepository = expenseRepository;
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.paymentMethodRepository = paymentMethodRepository;
    }

    // CREATE EXPENSE
    public Expense addExpense(
            Expense expense,
            Long userId,
            Long categoryId,
            Long paymentMethodId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        PaymentMethod paymentMethod = paymentMethodRepository
                .findById(paymentMethodId)
                .orElseThrow(() -> new RuntimeException("Payment method not found"));

        expense.setUser(user);
        expense.setCategory(category);
        expense.setPaymentMethod(paymentMethod);

        return expenseRepository.save(expense);
    }

    // READ ALL EXPENSES
    public List<Expense> getAllExpenses(Long userId) {
        return expenseRepository.findByUserId(userId);
    }

    // READ EXPENSE BY ID
    public Expense getExpenseById(Long id, Long userId) {

        Expense expense = expenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Expense not found"));

        if (!expense.getUser().getId().equals(userId)) {
            throw new RuntimeException("Access denied");
        }

        return expense;
    }

    // UPDATE EXPENSE
    public Expense updateExpense(
            Long id,
            Expense updatedExpense,
            Long userId,
            Long categoryId,
            Long paymentMethodId) {

        Expense expense = getExpenseById(id, userId);

        Category category = categoryRepository.findById(categoryId)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        PaymentMethod paymentMethod = paymentMethodRepository
                .findById(paymentMethodId)
                .orElseThrow(() -> new RuntimeException("Payment method not found"));

        expense.setTitle(updatedExpense.getTitle());
        expense.setAmount(updatedExpense.getAmount());
        expense.setDescription(updatedExpense.getDescription());
        expense.setDate(updatedExpense.getDate());
        expense.setCategory(category);
        expense.setPaymentMethod(paymentMethod);

        return expenseRepository.save(expense);
    }

    // DELETE EXPENSE
    public void deleteExpense(Long id, Long userId) {
        Expense expense = getExpenseById(id, userId);
        expenseRepository.delete(expense);
    }

    // CALCULATE TOTAL EXPENSE
    public BigDecimal getTotalExpense(Long userId) {
        return expenseRepository.getTotalExpenseByUserId(userId);
    }
}
