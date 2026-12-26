namespace CourierManagement.Utilities
{
    public static class InputHelper
    {
        // Read text input.
        public static string ReadText(string prompt)
        {
            while (true)
            {
                Console.Write(prompt);

                string? value = Console.ReadLine();

                if (!string.IsNullOrWhiteSpace(value))
                {
                    return value.Trim();
                }

                Console.WriteLine(
                    "Input cannot be empty. Please try again.");
            }
        }

        // Read integer input.
        public static int ReadInt(string prompt)
        {
            while (true)
            {
                Console.Write(prompt);

                if (int.TryParse(Console.ReadLine(), out int value))
                {
                    return value;
                }

                Console.WriteLine(
                    "Please enter a valid whole number.");
            }
        }

        // Read decimal number input.
        public static double ReadDouble(string prompt)
        {
            while (true)
            {
                Console.Write(prompt);

                if (double.TryParse(Console.ReadLine(), out double value))
                {
                    return value;
                }

                Console.WriteLine(
                    "Please enter a valid number.");
            }
        }

        // Read currency or decimal amount.
        public static decimal ReadDecimal(string prompt)
        {
            while (true)
            {
                Console.Write(prompt);

                if (decimal.TryParse(Console.ReadLine(), out decimal value))
                {
                    return value;
                }

                Console.WriteLine(
                    "Please enter a valid amount.");
            }
        }
    }
}