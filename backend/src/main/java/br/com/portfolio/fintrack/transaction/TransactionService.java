package br.com.portfolio.fintrack.transaction;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
public class TransactionService {

    private final TransactionRepository repository;

    public TransactionService(TransactionRepository repository) {
        this.repository = repository;
    }

    public List<Transaction> findAll() {
        return repository.findAllByOrderByDateDesc().stream()
                .map(TransactionEntity::toResponse)
                .toList();
    }

    public Transaction create(CreateTransactionRequest request) {
        TransactionEntity transaction = new TransactionEntity(
                UUID.randomUUID(),
                request.description(),
                request.amount(),
                request.type(),
                request.category(),
                request.date()
        );

        return repository.save(transaction).toResponse();
    }

    public SummaryResponse summarize() {
        BigDecimal income = totalBy(TransactionType.INCOME);
        BigDecimal expense = totalBy(TransactionType.EXPENSE);
        return new SummaryResponse(income.subtract(expense), income, expense);
    }

    private BigDecimal totalBy(TransactionType type) {
        return Objects.requireNonNullElse(repository.sumAmountByType(type), BigDecimal.ZERO);
    }
}
