
namespace VehicleRentalSystem.Configuration
{
    public class RentalConfiguration
    {
        public string CompanyName { get; private set; }

        public decimal GSTRate { get; private set; }

        private RentalConfiguration()
        {
            CompanyName = "ABC Vehicle Rentals";
            GSTRate = 18;
        }

        public static RentalConfiguration CreateConfiguration()
        {
            return new RentalConfiguration();
        }

        public void DisplayConfiguration()
        {
            System.Console.WriteLine("\n===== RENTAL CONFIGURATION =====");

            System.Console.WriteLine(
                "Company Name: " + CompanyName);

            System.Console.WriteLine(
                "GST Rate: " + GSTRate + "%");
        }
    }
}
