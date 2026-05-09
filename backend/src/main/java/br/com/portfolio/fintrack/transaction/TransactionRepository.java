package br.com.portfolio.fintrack.transaction;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

public interface TransactionRepository extends JpaRepository<TransactionEntity, UUID> {

    List<TransactionEntity> findAllByOrderByDateDesc();

    @Query("select coalesce(sum(transaction.amount), 0) from TransactionEntity transaction where transaction.type = :type")
    BigDecimal sumAmountByType(@Param("type") TransactionType type);
}
