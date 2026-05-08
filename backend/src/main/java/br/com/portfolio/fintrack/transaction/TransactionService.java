package br.com.portfolio.fintrack.transaction;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class TransactionService {

    private final List<Transaction> transactions = new ArrayList<>(List.of(
            new Transaction(UUID.randomUUID(), "Salario", new BigDecimal("5000.00"), TransactionType.INCOME, "Trabalho", LocalDate.now().withDayOfMonth(5)),
            new Transaction(UUID.randomUUID(), "Aluguel", new BigDecimal("1500.00"), TransactionType.EXPENSE, "Moradia", LocalDate.now().withDayOfMonth(8)),
            new Transaction(UUID.randomUUID(), "Mercado", new BigDecimal("420.75"), TransactionType.EXPENSE, "Alimentacao", LocalDate.now())
    ));

    public List<Transaction> findAll() {
        return transactions.stream()
                .sorted((first, second) -> second.date().compareTo(first.date()))
                .toList();
    }

    public Transaction create(CreateTransactionRequest request) {
        Transaction transaction = new Transaction(
                UUID.randomUUID(),
                request.description(),
                request.amount(),
                request.type(),
                request.category(),
                request.date()
        );

        transactions.add(transaction);
        return transaction;
    }

    public SummaryResponse summarize() {
        BigDecimal income = totalBy(TransactionType.INCOME);
        BigDecimal expense = totalBy(TransactionType.EXPENSE);
        return new SummaryResponse(income.subtract(expense), income, expense);
    }

    private BigDecimal totalBy(TransactionType type) {
        return transactions.stream()
                .filter(transaction -> transaction.type() == type)
                .map(Transaction::amount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }
}
