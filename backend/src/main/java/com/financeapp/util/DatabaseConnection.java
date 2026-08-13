package com.financeapp.util;
import java.sql.*;
public final class DatabaseConnection { private DatabaseConnection(){} public static Connection get() throws SQLException { return DriverManager.getConnection(env("DB_URL","jdbc:mysql://localhost:3306/personal_finance?useSSL=false&serverTimezone=UTC"),env("DB_USER","root"),env("DB_PASSWORD","")); } private static String env(String k,String d){String v=System.getenv(k); return v==null||v.isBlank()?d:v;} }
