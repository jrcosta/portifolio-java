package br.com.portfolio.fintrack.transaction;

import java.math.BigDecimal;

public record SummaryResponse(
        BigDecimal balance,
        BigDecimal income,
        BigDecimal expense
) {
}
