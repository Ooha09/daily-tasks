
using System;

namespace VehicleRentalSystem.Models
{
    public class Car : Vehicle
    {
        public int NumberOfSeats { get; set; }

        public string FuelType { get; set; }

        public bool IsACAvailable { get; set; }

        public Car(
            int vehicleId,
            string vehicleName,
            decimal rentalPricePerDay,
            string registrationNumber,
            int numberOfSeats,
            string fuelType,
            bool isACAvailable)
            : base(
                vehicleId,
                vehicleName,
                rentalPricePerDay,
                registrationNumber)
        {
            NumberOfSeats = numberOfSeats;
            FuelType = fuelType;
            IsACAvailable = isACAvailable;
        }

        // Method overriding
        public override decimal CalculateRentalAmount(int days)
        {
            decimal baseAmount = base.CalculateRentalAmount(days);

            decimal insuranceCharge = 500;

            return baseAmount + insuranceCharge;
        }

        // Display method overriding
        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();

            Console.WriteLine("Vehicle Type: Car");
            Console.WriteLine("Number of Seats: " + NumberOfSeats);
            Console.WriteLine("Fuel Type: " + FuelType);

            Console.WriteLine("AC Available: " +
                (IsACAvailable ? "Yes" : "No"));

            Console.WriteLine("Insurance Charge: Rs. 500");
        }
    }
}
