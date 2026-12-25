
using System;

namespace VehicleRentalSystem.Models
{
    public class Vehicle
    {
        // 1. Instance Fields
        private int vehicleId;
        private string vehicleName;
        private string registrationNumber;
        private decimal rentalPricePerDay;
        private bool isAvailable;

        // 2. Static Fields
        public static string companyName;
        public static int totalVehicles;
        public static int totalBookings;
        public static decimal totalRevenue;

        // 3. Constant Fields
        public const decimal GST_RATE = 18;
        public const int MAX_RENTAL_DAYS = 30;

        // 4. Readonly Field
        public readonly DateTime registrationDate;

        private static int nextVehicleId = 100;

        // 5. Properties

        // Read-only property
        public int VehicleId
        {
            get { return vehicleId; }
        }

        // Read-write property
        public decimal RentalPricePerDay
        {
            get { return rentalPricePerDay; }

            set
            {
                if (value > 0)
                {
                    rentalPricePerDay = value;
                }
                else
                {
                    Console.WriteLine(
                        "Invalid rental price. Price must be greater than zero.");
                }
            }
        }

        // Auto-implemented properties
        public string VehicleName { get; set; }
        public string VehicleColor { get; set; }

        // Init-only property
        public string RegistrationNumber { get; init; }

        // Write-only property
        private string customerPin;

        public string CustomerPin
        {
            set
            {
                if (value.Length == 4 &&
                    int.TryParse(value, out _))
                {
                    customerPin = value;
                    Console.WriteLine("Customer PIN accepted.");
                }
                else
                {
                    Console.WriteLine(
                        "PIN must contain exactly four digits.");
                }
            }
        }

        // Computed properties
        public int RentalDays { get; set; }

        public decimal TotalRentalAmount =>
            RentalPricePerDay * RentalDays;

        public decimal GSTAmount =>
            TotalRentalAmount * GST_RATE / 100;

        // 6. Static Constructor
        static Vehicle()
        {
            companyName = "ABC Vehicle Rentals";
            totalVehicles = 0;
            totalBookings = 0;
            totalRevenue = 0;

            Console.WriteLine(
                "Vehicle class initialized successfully.");
        }

        // 7. Parameterless Constructor
        public Vehicle() : this(NextId(), "Default Vehicle", 1000)
        {
            Console.WriteLine("Parameterless constructor executed.");
        }

        // 8. Constructor with two parameters
        public Vehicle(int vehicleId, string vehicleName)
            : this(vehicleId, vehicleName, 1000)
        {
            Console.WriteLine("Two parameter constructor executed.");
        }

        // 9. Parameterized Constructor
        public Vehicle(
            int vehicleId,
            string vehicleName,
            decimal rentalPricePerDay)
            : this(vehicleId, vehicleName, rentalPricePerDay,
                   "TEMP" + vehicleId)
        {
        }

        public Vehicle(
            int vehicleId,
            string vehicleName,
            decimal rentalPricePerDay,
            string registrationNumber)
        {
            this.vehicleId = vehicleId;
            this.vehicleName = vehicleName;
            VehicleName = vehicleName;

            RentalPricePerDay = rentalPricePerDay;

            RegistrationNumber = registrationNumber;

            VehicleColor = "White";
            isAvailable = true;

            registrationDate = DateTime.Now;

            totalVehicles++;

            Console.WriteLine(
                "Main Vehicle constructor executed.");
        }

        // 10. Copy Constructor
        public Vehicle(Vehicle existingVehicle)
            : this(
                NextId(),
                existingVehicle.VehicleName + " Copy",
                existingVehicle.RentalPricePerDay,
                "COPY" + NextId())
        {
            VehicleColor = existingVehicle.VehicleColor;

            Console.WriteLine("Copy constructor executed.");
        }

        private static int NextId()
        {
            return ++nextVehicleId;
        }

        // 11. Static Methods

        public static void DisplayCompanyDetails()
        {
            Console.WriteLine("\nCompany Name: " + companyName);
            Console.WriteLine("GST Rate: " + GST_RATE + "%");
            Console.WriteLine("Maximum Rental Days: " +
                              MAX_RENTAL_DAYS);
        }

        public static void DisplayStatistics()
        {
            Console.WriteLine("\n===== COMPANY STATISTICS =====");

            Console.WriteLine("Total Vehicles: " + totalVehicles);
            Console.WriteLine("Total Bookings: " + totalBookings);
            Console.WriteLine("Total Revenue: Rs. " + totalRevenue);
        }

        public static decimal CalculateGST(decimal amount)
        {
            return amount * GST_RATE / 100;
        }

        public static bool ValidateRentalDays(int days)
        {
            return days > 0 && days <= MAX_RENTAL_DAYS;
        }

        // 12. Non-static Methods

        public virtual void DisplayVehicleDetails()
        {
            Console.WriteLine("\n===== VEHICLE DETAILS =====");

            Console.WriteLine("Vehicle ID: " + VehicleId);
            Console.WriteLine("Vehicle Name: " + VehicleName);
            Console.WriteLine("Registration Number: " +
                              RegistrationNumber);

            Console.WriteLine("Rental Price Per Day: Rs. " +
                              RentalPricePerDay);

            Console.WriteLine("Vehicle Color: " + VehicleColor);

            Console.WriteLine("Registration Date: " +
                              registrationDate);

            Console.WriteLine("Availability: " +
                (isAvailable ? "Available" : "Rented"));
        }

        public void RentVehicle()
        {
            if (isAvailable)
            {
                isAvailable = false;
                Console.WriteLine("Vehicle rented successfully.");
            }
            else
            {
                Console.WriteLine("Vehicle is already rented.");
            }
        }

        public void ReturnVehicle()
        {
            if (!isAvailable)
            {
                isAvailable = true;
                Console.WriteLine("Vehicle returned successfully.");
            }
            else
            {
                Console.WriteLine("Vehicle was not rented.");
            }
        }

        public decimal CalculateRental(int days)
        {
            return RentalPricePerDay * days;
        }

        public void UpdateRentalPrice(decimal price)
        {
            RentalPricePerDay = price;
        }

        public bool IsAvailable()
        {
            return isAvailable;
        }

        // 13. Virtual method for overriding
        public virtual decimal CalculateRentalAmount(int days)
        {
            return RentalPricePerDay * days;
        }

        // 14. Out Parameter
        public static void CalculateRentalBill(
            decimal price,
            int days,
            out decimal baseAmount,
            out decimal gstAmount,
            out decimal finalAmount)
        {
            baseAmount = price * days;

            gstAmount = CalculateGST(baseAmount);

            finalAmount = baseAmount + gstAmount;
        }

        // 15. In Parameter
        public static void DisplayRentalPrice(in decimal price)
        {
            Console.WriteLine(
                "Rental Price: Rs. " + price);

            // price = 500; 
            // Not allowed because price is an in parameter.
        }

        // 16. Additional Charges using params
        public static decimal CalculateTotalAdditionalCharges(
            params decimal[] charges)
        {
            decimal total = 0;

            foreach (decimal charge in charges)
            {
                total += charge;
            }

            return total;
        }

        // 17. Optional Parameters
        public static void BookVehicle(
            int vehicleId,
            string customerName,
            int rentalDays = 1,
            bool insuranceRequired = false,
            decimal discountPercentage = 0)
        {
            Console.WriteLine("\n===== BOOKING INFORMATION =====");

            Console.WriteLine("Vehicle ID: " + vehicleId);
            Console.WriteLine("Customer Name: " + customerName);
            Console.WriteLine("Rental Days: " + rentalDays);
            Console.WriteLine("Insurance Required: " +
                              insuranceRequired);
            Console.WriteLine("Discount: " +
                              discountPercentage + "%");
        }
    }
}
