using System;

class BankAccount
{
    public long accountNumber;
    public string accountHolderName = "";
    public decimal balance;
    public string accountType = "";
    public int age;
    public char gender;
    public bool isActive;

    public static string bankName = "ABC Bank";
    public static int totalAccounts = 0;
    public static int totalTransactions = 0;

    public const decimal MINIMUM_BALANCE = 500m;
    public const decimal MAXIMUM_WITHDRAWAL = 25000m;

    public readonly DateTime accountCreatedDate = DateTime.Now;
}