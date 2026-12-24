
using System;

public class BankAccount
{
    // Instance variables
    public long accountNumber;
    public string accountHolderName = "";
    public decimal balance;
    public string accountType = "";
    public int age;
    public char gender;
    public bool isActive;

    // Static variables
    public static string bankName = "ABC Bank";
    public static int totalAccounts = 0;
    public static int totalTransactions = 0;

    // Constant fields
    public const decimal MINIMUM_BALANCE = 500;
    public const decimal MAXIMUM_WITHDRAWAL = 25000;

    // Readonly field
    public readonly DateTime accountCreatedDate = DateTime.Now;
}
