package com.financeapp.service;
import java.math.BigDecimal;
/** Future real price providers implement this boundary. MVP intentionally accepts manual prices only. */
public interface MarketPriceService { BigDecimal currentPrice(String symbol); }
