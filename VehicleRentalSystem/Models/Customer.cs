
namespace VehicleRentalSystem.Models
{
    public class Customer
    {
        public string CustomerName { get; set; }

        public string CustomerEmail { get; set; }

        public string PhoneNumber { get; set; }

        public int Age { get; set; }

        public string City { get; set; }

        public Customer(
            string customerName,
            string email,
            string phoneNumber,
            int age,
            string city)
        {
            CustomerName = customerName;
            CustomerEmail = email;
            PhoneNumber = phoneNumber;
            Age = age;
            City = city;
        }

        public void DisplayCustomerDetails()
        {
            System.Console.WriteLine("\n===== CUSTOMER DETAILS =====");

            System.Console.WriteLine("Name: " + CustomerName);
            System.Console.WriteLine("Email: " + CustomerEmail);
            System.Console.WriteLine("Phone: " + PhoneNumber);
            System.Console.WriteLine("Age: " + Age);
            System.Console.WriteLine("City: " + City);
        }
    }
}
