
using System;
using System.Collections.Generic;
using System.Linq;
using VehicleRentalSystem.Models;

namespace VehicleRentalSystem.Services
{
    public class RentalService
    {
        private List<Vehicle> vehicles = new List<Vehicle>();

        private List<Customer> customers = new List<Customer>();

        private List<Rental> bookings = new List<Rental>();

        private int nextBookingId = 1000;

        // Add Vehicle
        public void AddVehicle(Vehicle vehicle)
        {
            vehicles.Add(vehicle);

            Console.WriteLine("Vehicle added successfully.");
        }

        // Display all vehicles
        public void DisplayAllVehicles()
        {
            if (vehicles.Count == 0)
            {
                Console.WriteLine("No vehicles available.");
                return;
            }

            foreach (Vehicle vehicle in vehicles)
            {
                vehicle.DisplayVehicleDetails();
            }
        }

        // Display available vehicles
        public void DisplayAvailableVehicles()
        {
            var availableVehicles =
                vehicles.Where(v => v.IsAvailable()).ToList();

            if (availableVehicles.Count == 0)
            {
                Console.WriteLine("No available vehicles.");
                return;
            }

            foreach (Vehicle vehicle in availableVehicles)
            {
                vehicle.DisplayVehicleDetails();
            }
        }

        // Register Customer using named arguments
        public void RegisterCustomer(
            string customerName,
            string email,
            string phoneNumber,
            int age,
            string city)
        {
            Customer customer = new Customer(
                customerName,
                email,
                phoneNumber,
                age,
                city
            );

            customers.Add(customer);

            Console.WriteLine("Customer registered successfully.");

            customer.DisplayCustomerDetails();
        }

        // Method 1: CalculateBill with one parameter
        public decimal CalculateBill(decimal price)
        {
            return price;
        }

        // Method 2: CalculateBill with two parameters
        public decimal CalculateBill(decimal price, int days)
        {
            return price * days;
        }

        // Method 3: CalculateBill with three parameters
        public decimal CalculateBill(
            decimal price,
            int days,
            decimal discount)
        {
            decimal amount = price * days;

            return amount - (amount * discount / 100);
        }

        // SearchVehicle by ID
        public Vehicle SearchVehicle(int vehicleId)
        {
            return vehicles.FirstOrDefault(
                v => v.VehicleId == vehicleId);
        }

        // SearchVehicle by name
        public Vehicle SearchVehicle(string vehicleName)
        {
            return vehicles.FirstOrDefault(
                v => v.VehicleName.Equals(
                    vehicleName,
                    StringComparison.OrdinalIgnoreCase));
        }

        // SearchVehicle by maximum price
        public List<Vehicle> SearchVehicle(decimal maximumRentalPrice)
        {
            return vehicles.Where(
                v => v.RentalPricePerDay <= maximumRentalPrice
            ).ToList();
        }

        // DisplayBooking - first variation
        public static void DisplayBooking(
            int bookingId,
            string customerName)
        {
            Console.WriteLine(
                "Booking ID: " + bookingId +
                ", Customer: " + customerName);
        }

        // DisplayBooking - second variation
        public static void DisplayBooking(
            string customerName,
            int bookingId)
        {
            Console.WriteLine(
                "Customer: " + customerName +
                ", Booking ID: " + bookingId);
        }

        // Book vehicle
        public void BookVehicle(
            int vehicleId,
            string customerName,
            int rentalDays,
            bool insuranceRequired,
            decimal discountPercentage)
        {
            Vehicle vehicle = SearchVehicle(vehicleId);

            if (vehicle == null)
            {
                Console.WriteLine("Vehicle not found.");
                return;
            }

            if (!vehicle.IsAvailable())
            {
                Console.WriteLine("Vehicle is already rented.");
                return;
            }

            if (!Vehicle.ValidateRentalDays(rentalDays))
            {
                Console.WriteLine("Invalid rental days.");
                return;
            }

            Customer customer = customers.FirstOrDefault(
                c => c.CustomerName.Equals(
                    customerName,
                    StringComparison.OrdinalIgnoreCase));

            if (customer == null)
            {
                Console.WriteLine("Customer not registered.");
                return;
            }

            // Runtime polymorphism
            decimal baseAmount =
                vehicle.CalculateRentalAmount(rentalDays);

            // Remove fixed vehicle-specific charge
            decimal extraCharge = vehicle switch
            {
                Car => 500,
                Bike => 100,
                Truck => 1000,
                _ => 0
            };

            decimal insuranceCharge = 0;

            if (insuranceRequired && vehicle is not Car)
            {
                insuranceCharge = 500;
            }

            extraCharge += insuranceCharge;

            // Calculate subtotal
            decimal subtotal = baseAmount;

            if (vehicle is Car)
            {
                subtotal += insuranceCharge;
            }
            else
            {
                subtotal += insuranceCharge;
            }

            // Calculate discount
            decimal discount =
                subtotal * discountPercentage / 100;

            decimal taxableAmount = subtotal - discount;

            decimal gst = Vehicle.CalculateGST(taxableAmount);

            decimal finalAmount = taxableAmount + gst;

            // Mark vehicle unavailable
            vehicle.RentVehicle();

            Rental rental = new Rental(
                ++nextBookingId,
                customer,
                vehicle,
                rentalDays,
                baseAmount,
                extraCharge,
                discount,
                gst,
                finalAmount
            );

            bookings.Add(rental);

            Vehicle.totalBookings++;

            Vehicle.totalRevenue += finalAmount;

            rental.DisplayBookingDetails();

            Console.WriteLine("Vehicle booked successfully!");
        }

        // Return vehicle
        public void ReturnVehicle(int vehicleId)
        {
            Vehicle vehicle = SearchVehicle(vehicleId);

            if (vehicle == null)
            {
                Console.WriteLine("Vehicle not found.");
                return;
            }

            if (vehicle.IsAvailable())
            {
                Console.WriteLine("Vehicle is already available.");
                return;
            }

            vehicle.ReturnVehicle();
        }

        // Display booking history
        public void DisplayBookingHistory()
        {
            if (bookings.Count == 0)
            {
                Console.WriteLine("No booking history found.");
                return;
            }

            foreach (Rental rental in bookings)
            {
                rental.DisplayBookingDetails();
            }
        }

        // Add customer
        public void AddSampleCustomer()
        {
            customers.Add(new Customer(
                "Ravi Kumar",
                "ravi@gmail.com",
                "9876543210",
                25,
                "Hyderabad"
            ));

            customers.Add(new Customer(
                "Priya Sharma",
                "priya@gmail.com",
                "9123456780",
                23,
                "Vijayawada"
            ));
        }

        // Display all registered customers
        public void DisplayCustomers()
        {
            foreach (Customer customer in customers)
            {
                customer.DisplayCustomerDetails();
            }
        }

        // Display all vehicles for internal use
        public List<Vehicle> GetVehicles()
        {
            return vehicles;
        }

        // Search by name and display
        public void SearchAndDisplayVehicle()
        {
            Console.Write("Enter vehicle name: ");

            string name = Console.ReadLine() ?? "";

            Vehicle vehicle = SearchVehicle(name);

            if (vehicle == null)
            {
                Console.WriteLine("Vehicle not found.");
            }
            else
            {
                vehicle.DisplayVehicleDetails();
            }
        }
    }
}
