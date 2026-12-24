
using System;

class Program
{
    static void Main()
    {
        Console.WriteLine("===== BANKING MANAGEMENT SYSTEM =====");
        Console.WriteLine("Bank Name: " + BankAccount.bankName);

        // Create bank account object
        BankAccount account1 = new BankAccount();

        // Get customer details
        Console.WriteLine();
        Console.WriteLine("===== CREATE BANK ACCOUNT =====");

        Console.Write("Enter Account Holder Name: ");
        account1.accountHolderName = Console.ReadLine() ?? "";

        Console.Write("Enter Account Number: ");
        long.TryParse(Console.ReadLine(), out account1.accountNumber);

        Console.Write("Enter Initial Balance: ");
        decimal.TryParse(Console.ReadLine(), out account1.balance);

        Console.Write("Enter Account Type: ");
        account1.accountType = Console.ReadLine() ?? "";

        Console.Write("Enter Age: ");
        int.TryParse(Console.ReadLine(), out account1.age);

        Console.Write("Enter Gender (M/F): ");
        string genderInput = Console.ReadLine() ?? "M";

        if (genderInput.Length > 0)
        {
            account1.gender = char.ToUpper(genderInput[0]);
        }
        else
        {
            account1.gender = 'M';
        }

        // Set account status
        account1.isActive = true;

        // Update account count
        BankAccount.totalAccounts++;

        // Display account details
        Console.WriteLine();
        Console.WriteLine("===== ACCOUNT CREATED SUCCESSFULLY =====");

        Console.WriteLine("Bank Name: " + BankAccount.bankName);
        Console.WriteLine("Account Number: " + account1.accountNumber);
        Console.WriteLine("Account Holder: " + account1.accountHolderName);
        Console.WriteLine("Balance: Rs. " + account1.balance);
        Console.WriteLine("Account Type: " + account1.accountType);
        Console.WriteLine("Age: " + account1.age);
        Console.WriteLine("Gender: " + account1.gender);
        Console.WriteLine("Active: " + account1.isActive);
        Console.WriteLine("Created Date: " + account1.accountCreatedDate);

        // IF STATEMENT: Check account status
        Console.WriteLine();
        Console.WriteLine("===== ACCOUNT STATUS =====");

        if (account1.isActive == true)
        {
            Console.WriteLine("Your bank account is active.");
            Console.WriteLine("You can perform banking transactions.");
        }
        else
        {
            Console.WriteLine("Warning: Your bank account is inactive.");
        }

        // IF-ELSE STATEMENT: Deposit amount
        Console.WriteLine();
        Console.WriteLine("===== DEPOSIT AMOUNT =====");

        Console.Write("Enter deposit amount: ");
        decimal depositAmount;

        if (decimal.TryParse(Console.ReadLine(), out depositAmount))
        {
            if (depositAmount > 0 && account1.isActive)
            {
                account1.balance = account1.balance + depositAmount;

                BankAccount.totalTransactions++;

                Console.WriteLine("Deposit successful!");
                Console.WriteLine("Deposited Amount: Rs. " + depositAmount);
                Console.WriteLine("Updated Balance: Rs. " + account1.balance);
            }
            else
            {
                Console.WriteLine("Error: Enter a positive amount and ensure your account is active.");
            }
        }
        else
        {
            Console.WriteLine("Error: Please enter a valid number.");
        }

        // ELSE-IF STATEMENT: Customer category
        Console.WriteLine();
        Console.WriteLine("===== CUSTOMER CATEGORY =====");

        if (account1.balance >= 100000)
        {
            Console.WriteLine("Customer Category: Platinum");
        }
        else if (account1.balance >= 50000)
        {
            Console.WriteLine("Customer Category: Gold");
        }
        else if (account1.balance >= 10000)
        {
            Console.WriteLine("Customer Category: Silver");
        }
        else
        {
            Console.WriteLine("Customer Category: Regular");
        }

        // NESTED IF-ELSE: Withdraw amount
        Console.WriteLine();
        Console.WriteLine("===== WITHDRAW AMOUNT =====");

        Console.Write("Enter withdrawal amount: ");
        decimal withdrawAmount;

        if (account1.isActive == true)
        {
            if (decimal.TryParse(Console.ReadLine(), out withdrawAmount))
            {
                if (withdrawAmount > 0)
                {
                    if (withdrawAmount <= BankAccount.MAXIMUM_WITHDRAWAL)
                    {
                        if (withdrawAmount <= account1.balance)
                        {
                            if (account1.balance - withdrawAmount >= BankAccount.MINIMUM_BALANCE)
                            {
                                account1.balance = account1.balance - withdrawAmount;

                                BankAccount.totalTransactions++;

                                Console.WriteLine("Withdrawal successful!");
                                Console.WriteLine("Withdrawn Amount: Rs. " + withdrawAmount);
                                Console.WriteLine("Remaining Balance: Rs. " + account1.balance);
                            }
                            else
                            {
                                Console.WriteLine("Error: Minimum balance of Rs. 500 must be maintained.");
                            }
                        }
                        else
                        {
                            Console.WriteLine("Error: Insufficient balance.");
                        }
                    }
                    else
                    {
                        Console.WriteLine("Error: Maximum withdrawal limit is Rs. 25000.");
                    }
                }
                else
                {
                    Console.WriteLine("Error: Withdrawal amount must be greater than zero.");
                }
            }
            else
            {
                Console.WriteLine("Error: Please enter a valid number.");
            }
        }
        else
        {
            Console.WriteLine("Warning: Your account is inactive.");
        }

        // Display final account balance
        Console.WriteLine();
        Console.WriteLine("===== FINAL ACCOUNT DETAILS =====");

        Console.WriteLine("Account Holder: " + account1.accountHolderName);
        Console.WriteLine("Account Number: " + account1.accountNumber);
        Console.WriteLine("Final Balance: Rs. " + account1.balance);
        Console.WriteLine("Account Type: " + account1.accountType);
        Console.WriteLine("Account Active: " + account1.isActive);

        // Display account and transaction counts
        Console.WriteLine();
        Console.WriteLine("===== BANK STATISTICS =====");

        Console.WriteLine("Total Accounts: " + BankAccount.totalAccounts);
        Console.WriteLine("Total Transactions: " + BankAccount.totalTransactions);

        Console.WriteLine();
        Console.WriteLine("Banking application completed.");

        Console.WriteLine();
        Console.WriteLine("Press any key to exit...");
        Console.ReadKey();
    }
}
