
using System;
using VehicleRentalSystem.Models;
using VehicleRentalSystem.Services;
using VehicleRentalSystem.Configuration;

namespace VehicleRentalSystem
{
    internal class Program
    {
        static void Main(string[] args)
        {
            RentalService service = new RentalService();

            // Create two Car objects
            Car car1 = new Car(
                101,
                "Hyundai Creta",
                1500,
                "AP39AB1234",
                5,
                "Petrol",
                true
            );

            Car car2 = new Car(
                102,
                "Tata Nexon",
                1800,
                "AP39CD1234",
                5,
                "Diesel",
                true
            );

            // Create two Bike objects
            Bike bike1 = new Bike(
                103,
                "Honda Activa",
                500,
                "AP39EF1234",
                110,
                true,
                45
            );

            Bike bike2 = new Bike(
                104,
                "Royal Enfield",
                800,
                "AP39GH1234",
                350,
                true,
                35
            );

            // Create two Truck objects
            Truck truck1 = new Truck(
                105,
                "Tata Truck",
                3000,
                "AP39IJ1234",
                10,
                6,
                8
            );

            Truck truck2 = new Truck(
                106,
                "Ashok Leyland",
                3500,
                "AP39KL1234",
                15,
                10,
                12
            );

            // Add vehicles to service
            service.AddVehicle(car1);
            service.AddVehicle(car2);
            service.AddVehicle(bike1);
            service.AddVehicle(bike2);
            service.AddVehicle(truck1);
            service.AddVehicle(truck2);

            // Add sample customers
            service.AddSampleCustomer();

            // Private constructor demonstration
            RentalConfiguration configuration =
                RentalConfiguration.CreateConfiguration();

            configuration.DisplayConfiguration();

            // Company details
            Vehicle.DisplayCompanyDetails();

            // Demonstrate other C# concepts
            DemonstrateMethodParameters(service);

            DemonstrateConstructors(car1);

            DemonstrateTypeCasting(car1, bike1, truck1);

            DemonstrateMethodOverloading(service);

            // Main menu
            bool running = true;

            while (running)
            {
                Console.WriteLine("\n========================================");
                Console.WriteLine("       VEHICLE RENTAL MANAGEMENT");
                Console.WriteLine("========================================");

                Console.WriteLine("1. Add Vehicle");
                Console.WriteLine("2. Display All Vehicles");
                Console.WriteLine("3. Display Available Vehicles");
                Console.WriteLine("4. Register Customer");
                Console.WriteLine("5. Search Vehicle");
                Console.WriteLine("6. Book Vehicle");
                Console.WriteLine("7. Return Vehicle");
                Console.WriteLine("8. Calculate Rental Bill");
                Console.WriteLine("9. Display Booking History");
                Console.WriteLine("10. Display Company Statistics");
                Console.WriteLine("11. Exit");

                Console.Write("\nEnter your choice: ");

                if (!int.TryParse(Console.ReadLine(), out int choice))
                {
                    Console.WriteLine("Please enter a valid number.");
                    continue;
                }

                switch (choice)
                {
                    case 1:
                        AddNewVehicle(service);
                        break;

                    case 2:
                        service.DisplayAllVehicles();
                        break;

                    case 3:
                        service.DisplayAvailableVehicles();
                        break;

                    case 4:
                        RegisterNewCustomer(service);
                        break;

                    case 5:
                        service.SearchAndDisplayVehicle();
                        break;

                    case 6:
                        BookNewVehicle(service);
                        break;

                    case 7:
                        ReturnVehicle(service);
                        break;

                    case 8:
                        CalculateBill();
                        break;

                    case 9:
                        service.DisplayBookingHistory();
                        break;

                    case 10:
                        Vehicle.DisplayStatistics();
                        break;

                    case 11:
                        running = false;
                        Console.WriteLine("Thank you for using ABC Vehicle Rentals.");
                        break;

                    default:
                        Console.WriteLine("Invalid choice. Try again.");
                        break;
                }
            }
        }

        // Add vehicle method
        static void AddNewVehicle(RentalService service)
        {
            Console.WriteLine("\n1. Car");
            Console.WriteLine("2. Bike");
            Console.WriteLine("3. Truck");

            Console.Write("Select vehicle type: ");

            if (!int.TryParse(Console.ReadLine(), out int type))
            {
                Console.WriteLine("Invalid vehicle type.");
                return;
            }

            Console.Write("Enter Vehicle ID: ");

            if (!int.TryParse(Console.ReadLine(), out int id))
                return;

            Console.Write("Enter Vehicle Name: ");
            string name = Console.ReadLine() ?? "";

            Console.Write("Enter Registration Number: ");
            string registration = Console.ReadLine() ?? "";

            Console.Write("Enter Rental Price Per Day: ");

            if (!decimal.TryParse(Console.ReadLine(), out decimal price))
                return;

            if (price <= 0)
            {
                Console.WriteLine("Price must be greater than zero.");
                return;
            }

            Vehicle vehicle;

            switch (type)
            {
                case 1:
                    Console.Write("Enter Number of Seats: ");

                    if (!int.TryParse(Console.ReadLine(), out int seats))
                        return;

                    Console.Write("Enter Fuel Type: ");
                    string fuel = Console.ReadLine() ?? "";

                    Console.Write("AC Available? (true/false): ");

                    if (!bool.TryParse(Console.ReadLine(), out bool ac))
                        return;

                    vehicle = new Car(
                        id, name, price, registration,
                        seats, fuel, ac);
                    break;

                case 2:
                    Console.Write("Enter Engine Capacity: ");

                    if (!int.TryParse(Console.ReadLine(), out int engine))
                        return;

                    Console.Write("Helmet Available? (true/false): ");

                    if (!bool.TryParse(Console.ReadLine(), out bool helmet))
                        return;

                    Console.Write("Enter Mileage: ");

                    if (!decimal.TryParse(Console.ReadLine(), out decimal mileage))
                        return;

                    vehicle = new Bike(
                        id, name, price, registration,
                        engine, helmet, mileage);
                    break;

                case 3:
                    Console.Write("Enter Loading Capacity: ");

                    if (!decimal.TryParse(Console.ReadLine(), out decimal capacity))
                        return;

                    Console.Write("Enter Number of Wheels: ");

                    if (!int.TryParse(Console.ReadLine(), out int wheels))
                        return;

                    Console.Write("Enter Maximum Load: ");

                    if (!decimal.TryParse(Console.ReadLine(), out decimal load))
                        return;

                    vehicle = new Truck(
                        id, name, price, registration,
                        capacity, wheels, load);
                    break;

                default:
                    Console.WriteLine("Invalid vehicle type.");
                    return;
            }

            service.AddVehicle(vehicle);
        }

        // Register customer
        static void RegisterNewCustomer(RentalService service)
        {
            Console.Write("\nEnter Customer Name: ");
            string name = Console.ReadLine() ?? "";

            Console.Write("Enter Email: ");
            string email = Console.ReadLine() ?? "";

            Console.Write("Enter Phone Number: ");
            string phone = Console.ReadLine() ?? "";

            Console.Write("Enter Age: ");

            if (!int.TryParse(Console.ReadLine(), out int age))
                return;

            Console.Write("Enter City: ");
            string city = Console.ReadLine() ?? "";

            // Named arguments
            service.RegisterCustomer(
                customerName: name,
                email: email,
                phoneNumber: phone,
                age: age,
                city: city
            );
        }

        // Book vehicle
        static void BookNewVehicle(RentalService service)
        {
            Console.Write("\nEnter Vehicle ID: ");

            if (!int.TryParse(Console.ReadLine(), out int id))
                return;

            Console.Write("Enter Customer Name: ");
            string customer = Console.ReadLine() ?? "";

            Console.Write("Enter Rental Days: ");

            if (!int.TryParse(Console.ReadLine(), out int days))
                return;

            Console.Write("Insurance Required? (true/false): ");

            if (!bool.TryParse(Console.ReadLine(), out bool insurance))
                return;

            Console.Write("Enter Discount Percentage: ");

            if (!decimal.TryParse(Console.ReadLine(), out decimal discount))
                return;

            service.BookVehicle(
                id,
                customer,
                days,
                insurance,
                discount
            );
        }

        // Return vehicle
        static void ReturnVehicle(RentalService service)
        {
            Console.Write("\nEnter Vehicle ID: ");

            if (!int.TryParse(Console.ReadLine(), out int id))
                return;

            service.ReturnVehicle(id);
        }

        // Rental bill using out parameters
        static void CalculateBill()
        {
            Console.Write("\nEnter Rental Price Per Day: ");

            if (!decimal.TryParse(Console.ReadLine(), out decimal price))
                return;

            Console.Write("Enter Rental Days: ");

            if (!int.TryParse(Console.ReadLine(), out int days))
                return;

            if (price <= 0 || !Vehicle.ValidateRentalDays(days))
            {
                Console.WriteLine("Invalid price or rental duration.");
                return;
            }

            decimal baseAmount;
            decimal gst;
            decimal finalAmount;

            Vehicle.CalculateRentalBill(
                price,
                days,
                out baseAmount,
                out gst,
                out finalAmount
            );

            Console.WriteLine("\n===== RENTAL BILL =====");

            Console.WriteLine("Base Amount: Rs. " + baseAmount);
            Console.WriteLine("GST Amount: Rs. " + gst);
            Console.WriteLine("Final Amount: Rs. " + finalAmount);
        }

        // Demonstrate method parameters
        static void DemonstrateMethodParameters(RentalService service)
        {
            Console.WriteLine("\n===== METHOD PARAMETERS =====");

            // In parameter
            decimal price = 1500;

            Vehicle.DisplayRentalPrice(in price);

            // Params with different argument counts
            Console.WriteLine("\nAdditional Charges:");

            Console.WriteLine(
                "Zero arguments: Rs. " +
                Vehicle.CalculateTotalAdditionalCharges());

            Console.WriteLine(
                "Two arguments: Rs. " +
                Vehicle.CalculateTotalAdditionalCharges(100, 200));

            Console.WriteLine(
                "Three arguments: Rs. " +
                Vehicle.CalculateTotalAdditionalCharges(100, 500, 200));

            Console.WriteLine(
                "Five arguments: Rs. " +
                Vehicle.CalculateTotalAdditionalCharges(
                    100, 200, 300, 400, 500));

            // Optional parameters
            Vehicle.BookVehicle(101, "Ravi Kumar");

            Vehicle.BookVehicle(
                102,
                "Priya Sharma",
                5,
                true,
                10
            );

            // Named arguments in different order
            service.RegisterCustomer(
                city: "Hyderabad",
                age: 25,
                phoneNumber: "9876543210",
                email: "demo@gmail.com",
                customerName: "Demo Customer"
            );

            // Remove the demonstration customer from future booking
            // is not necessary for this example.
        }

        // Demonstrate constructors
        static void DemonstrateConstructors(Vehicle vehicle)
        {
            Console.WriteLine("\n===== CONSTRUCTORS =====");

            // Parameterless constructor
            Vehicle v1 = new Vehicle();

            // Two parameter constructor
            Vehicle v2 = new Vehicle(201, "Sample Vehicle");

            // Parameterized constructor
            Vehicle v3 = new Vehicle(
                202,
                "Sample Car",
                1200
            );

            // Copy constructor
            Vehicle v4 = new Vehicle(vehicle);

            Console.WriteLine("Created vehicle using all constructor types.");

            // Access static fields using class name
            Console.WriteLine(
                "Total Vehicles: " + Vehicle.totalVehicles);
        }

        // Demonstrate method overloading
        static void DemonstrateMethodOverloading(RentalService service)
        {
            Console.WriteLine("\n===== METHOD OVERLOADING =====");

            Console.WriteLine(
                "One parameter: " +
                service.CalculateBill(1000));

            Console.WriteLine(
                "Two parameters: " +
                service.CalculateBill(1000, 5));

            Console.WriteLine(
                "Three parameters: " +
                service.CalculateBill(1000, 5, 10));

            RentalService.DisplayBooking(1001, "Ravi Kumar");

            RentalService.DisplayBooking("Priya Sharma", 1002);
        }

        // Demonstrate type casting and polymorphism
        static void DemonstrateTypeCasting(
            Car car,
            Bike bike,
            Truck truck)
        {
            Console.WriteLine("\n===== TYPE CASTING =====");

            // 1. Implicit Type Casting

            byte smallNumber = 10;
            int integerNumber = smallNumber;

            int number = 100;
            long largeNumber = number;

            double decimalNumber = number;

            char letter = 'A';
            int characterNumber = letter;

            Console.WriteLine("\nImplicit Casting:");

            Console.WriteLine("Byte to Int: " + integerNumber);
            Console.WriteLine("Int to Long: " + largeNumber);
            Console.WriteLine("Int to Double: " + decimalNumber);
            Console.WriteLine("Char to Int: " + characterNumber);

            // 2. Explicit Type Casting

            double d = 100.75;
            int convertedInt = (int)d;

            decimal money = 500.85m;
            int convertedMoney = (int)money;

            long longValue = 50000;
            int convertedLong = (int)longValue;

            int ascii = 65;
            char convertedChar = (char)ascii;

            Console.WriteLine("\nExplicit Casting:");

            Console.WriteLine("Double to Int: " + convertedInt);
            Console.WriteLine("Decimal to Int: " + convertedMoney);
            Console.WriteLine("Long to Int: " + convertedLong);
            Console.WriteLine("Int to Char: " + convertedChar);

            // 3. Upcasting

            Console.WriteLine("\nUpcasting:");

            Vehicle vehicle1 = car;
            Vehicle vehicle2 = bike;
            Vehicle vehicle3 = truck;

            vehicle1.DisplayVehicleDetails();
            vehicle2.DisplayVehicleDetails();
            vehicle3.DisplayVehicleDetails();

            // Runtime polymorphism
            Console.WriteLine("\nRuntime Polymorphism:");

            Console.WriteLine(
                "Car Rental: Rs. " +
                vehicle1.CalculateRentalAmount(2));

            Console.WriteLine(
                "Bike Rental: Rs. " +
                vehicle2.CalculateRentalAmount(2));

            Console.WriteLine(
                "Truck Rental: Rs. " +
                vehicle3.CalculateRentalAmount(2));

            // 4. Downcasting

            Console.WriteLine("\nDowncasting:");

            if (vehicle1 is Car convertedCar)
            {
                Console.WriteLine(
                    "Car Seats: " + convertedCar.NumberOfSeats);
            }

            if (vehicle2 is Bike convertedBike)
            {
                Console.WriteLine(
                    "Bike Mileage: " + convertedBike.Mileage);
            }

            if (vehicle3 is Truck convertedTruck)
            {
                Console.WriteLine(
                    "Truck Loading Capacity: " +
                    convertedTruck.LoadingCapacity);
            }

            // Invalid cast prevention
            if (vehicle1 is Bike)
            {
                Bike invalidBike = (Bike)vehicle1;
            }
            else
            {
                Console.WriteLine(
                    "Cannot convert Car object into Bike object.");
            }
        }
    }
}
