using CourierManagement.Exceptions;
using CourierManagement.Interfaces;
using CourierManagement.Models;
using CourierManagement.Services;
using CourierManagement.Utilities;

namespace CourierManagementSystem
{
    internal class Program
    {
        // Arrays for storing application data.
        private static readonly Shipment[] Shipments = new Shipment[100];

        private static readonly Customer[] Customers = new Customer[50];

        private static readonly TrackingDetails?[] Tracking =
            new TrackingDetails[100];

        private static int shipmentCount = 0;
        private static int customerCount = 0;
        private static int dailyBookingCount = 0;

        private static DateTime bookingDay = DateTime.Today;

        private static int nextShipmentNumber = 1001;

        // Creating service objects.
        private static readonly ShipmentService ShipmentService = new();

        private static readonly DeliveryService DeliveryService = new();

        // Main method.
        private static void Main()
        {
            Console.WriteLine(
                "Welcome to Courier and Logistics Management System!");

            bool running = true;

            while (running)
            {
                DisplayMenu();

                int choice = InputHelper.ReadInt("Enter your choice: ");

                try
                {
                    switch (choice)
                    {
                        case 1:
                            RegisterCustomer();
                            break;

                        case 2:
                            BookDomesticShipment();
                            break;

                        case 3:
                            BookInternationalShipment();
                            break;

                        case 4:
                            BookExpressShipment();
                            break;

                        case 5:
                            DisplayAllShipments();
                            break;

                        case 6:
                            TrackShipment();
                            break;

                        case 7:
                            CalculateCharges();
                            break;

                        case 8:
                            CalculateDimensions();
                            break;

                        case 9:
                            UpdateShipmentStatus();
                            break;

                        case 10:
                            CancelShipment();
                            break;

                        case 11:
                            DisplayStatistics();
                            break;

                        case 12:
                            running = false;

                            Console.WriteLine(
                                "Thank you for using the courier system.");

                            break;

                        default:
                            Console.WriteLine(
                                "Please select a number from 1 to 12.");

                            break;
                    }
                }
                catch (InvalidWeightException ex)
                {
                    Console.WriteLine("Weight Error: " + ex.Message);
                }
                catch (ShipmentNotFoundException ex)
                {
                    Console.WriteLine("Tracking Error: " + ex.Message);
                }
                catch (InvalidDestinationException ex)
                {
                    Console.WriteLine("Destination Error: " + ex.Message);
                }
                catch (DeliveryLimitExceededException ex)
                {
                    Console.WriteLine("Booking Error: " + ex.Message);
                }
                catch (FormatException)
                {
                    Console.WriteLine(
                        "Input format error. Please enter the correct value.");
                }
                catch (OverflowException)
                {
                    Console.WriteLine(
                        "The number is too large or too small.");
                }
                catch (DivideByZeroException)
                {
                    Console.WriteLine(
                        "A calculation attempted to divide by zero.");
                }
                catch (IndexOutOfRangeException)
                {
                    Console.WriteLine(
                        "The requested array position is not valid.");
                }
                catch (ArgumentException ex)
                {
                    Console.WriteLine("Invalid argument: " + ex.Message);
                }
                catch (Exception ex)
                {
                    Console.WriteLine("Unexpected error: " + ex.Message);
                }
                finally
                {
                    Console.WriteLine("\nOperation completed.\n");
                }
            }
        }

        // Display menu.
        private static void DisplayMenu()
        {
            Console.WriteLine("========================================");
            Console.WriteLine("     COURIER AND LOGISTICS SYSTEM");
            Console.WriteLine("========================================");

            Console.WriteLine("1. Register Customer");
            Console.WriteLine("2. Book Domestic Shipment");
            Console.WriteLine("3. Book International Shipment");
            Console.WriteLine("4. Book Express Shipment");
            Console.WriteLine("5. Display All Shipments");
            Console.WriteLine("6. Track Shipment");
            Console.WriteLine("7. Calculate Delivery Charges");
            Console.WriteLine("8. Calculate Package Dimensions");
            Console.WriteLine("9. Update Delivery Status");
            Console.WriteLine("10. Cancel Shipment");
            Console.WriteLine("11. Display Shipment Statistics");
            Console.WriteLine("12. Exit");
        }

        // Register customer.
        private static void RegisterCustomer()
        {
            if (customerCount >= Customers.Length)
            {
                Console.WriteLine("Customer storage is full.");
                return;
            }

            int id = customerCount + 1;

            string name = InputHelper.ReadText("Customer name: ");

            string email = InputHelper.ReadText("Email: ");

            string phone = InputHelper.ReadText("Phone number: ");

            string address = InputHelper.ReadText("Address: ");

            Customers[customerCount++] =
                new Customer(id, name, email, phone, address);

            Console.WriteLine(
                $"Customer registered successfully. Customer ID: {id}");
        }

        // Booking methods.
        private static void BookDomesticShipment()
        {
            BookShipment("DOMESTIC");
        }

        private static void BookInternationalShipment()
        {
            BookShipment("INTERNATIONAL");
        }

        private static void BookExpressShipment()
        {
            BookShipment("EXPRESS");
        }

        // Common shipment booking method.
        private static void BookShipment(string type)
        {
            ResetDailyLimitIfNeeded();

            if (dailyBookingCount >= 20)
            {
                throw new DeliveryLimitExceededException();
            }

            if (shipmentCount >= Shipments.Length)
            {
                Console.WriteLine("Shipment storage is full.");
                return;
            }

            Console.WriteLine($"\n--- {type} SHIPMENT BOOKING ---");

            string sender = InputHelper.ReadText("Sender name: ");

            string receiver = InputHelper.ReadText("Receiver name: ");

            string source = InputHelper.ReadText("Source: ");

            string destination =
                InputHelper.ReadText("Destination: ");

            ShipmentService.ValidateDestination(source, destination);

            double weight =
                InputHelper.ReadDouble("Package weight (kg): ");

            ShipmentService.ValidateWeight(weight);

            string id = "SH" + nextShipmentNumber++;

            Shipment shipment;

            decimal insurance = 0m;

            decimal customs = 0m;

            // Domestic shipment.
            if (type == "DOMESTIC")
            {
                double distance =
                    InputHelper.ReadDouble("Distance (km): ");

                string state = InputHelper.ReadText("State: ");

                shipment = new DomesticShipment(
                    id, sender, receiver, source,
                    destination, weight, distance, state);
            }

            // Express shipment.
            else if (type == "EXPRESS")
            {
                double distance =
                    InputHelper.ReadDouble("Distance (km): ");

                string state = InputHelper.ReadText("State: ");

                string priority =
                    InputHelper.ReadText("Priority level: ");

                int hours =
                    InputHelper.ReadInt("Expected delivery hours: ");

                shipment = new ExpressShipment(
                    id, sender, receiver, source,
                    destination, weight, distance,
                    state, priority, hours);
            }

            // International shipment.
            else
            {
                string country =
                    InputHelper.ReadText("Destination country: ");

                customs =
                    InputHelper.ReadDecimal("Customs charge (Rs.): ");

                decimal internationalCharge =
                    InputHelper.ReadDecimal(
                        "International shipping charge (Rs.): ");

                insurance = (decimal)weight * 10m;

                shipment = new InternationalShipment(
                    id, sender, receiver, source,
                    destination, weight, country,
                    customs, internationalCharge);
            }

            // Runtime polymorphism.
            Shipments[shipmentCount] = shipment;

            Tracking[shipmentCount] = new TrackingDetails(
                id, source, "Booked", DateTime.Now);

            decimal delivery = shipment.CalculateDeliveryCharge();

            if (type == "EXPRESS")
            {
                insurance = (decimal)weight * 10m;
            }

            var bill = ShipmentService.CalculateShipmentBill(
                delivery, insurance, customs);

            shipmentCount++;

            dailyBookingCount++;

            Console.WriteLine("\n===== SHIPMENT BOOKING DETAILS =====");

            shipment.DisplayShipmentDetails();

            Console.WriteLine("\n===== SHIPMENT INVOICE =====");

            Console.WriteLine($"Delivery Charge: Rs. {delivery:N2}");

            Console.WriteLine($"Insurance Charge: Rs. {insurance:N2}");

            Console.WriteLine($"Customs Charge: Rs. {customs:N2}");

            Console.WriteLine($"Subtotal: Rs. {bill.Subtotal:N2}");

            Console.WriteLine($"GST (18%): Rs. {bill.GSTAmount:N2}");

            Console.WriteLine($"Final Amount: Rs. {bill.FinalAmount:N2}");

            Console.WriteLine("\nShipment Booked Successfully!");

            Console.WriteLine($"Your tracking ID is {id}");
        }

        // Display all shipments.
        private static void DisplayAllShipments()
        {
            if (shipmentCount == 0)
            {
                Console.WriteLine("No shipments have been booked.");
                return;
            }

            for (int i = 0; i < shipmentCount; i++)
            {
                Console.WriteLine($"\n--- Shipment {i + 1} ---");

                Shipments[i].DisplayShipmentDetails();
            }
        }

        // Track shipment.
        private static void TrackShipment()
        {
            string id = InputHelper.ReadText("Enter shipment ID: ");

            Shipment shipment =
                ShipmentService.FindShipment(Shipments, shipmentCount, id);

            if (shipment is ITrackable trackable)
            {
                DeliveryService.TrackPackage(trackable);
            }
            else
            {
                Console.WriteLine(
                    $"Shipment {id} is currently at {shipment.Source}.");
            }

            int index = Array.FindIndex(
                Shipments, 0, shipmentCount,
                item => item.ShipmentId.Equals(
                    id, StringComparison.OrdinalIgnoreCase));

            if (index >= 0 && Tracking[index] is not null)
            {
                Console.WriteLine(Tracking[index]);
            }
        }

        // Calculate shipment charges.
        private static void CalculateCharges()
        {
            string id = InputHelper.ReadText("Enter shipment ID: ");

            Shipment shipment =
                ShipmentService.FindShipment(Shipments, shipmentCount, id);

            decimal delivery = shipment.CalculateDeliveryCharge();

            decimal insurance = shipment is IInsurable insurable
                ? insurable.CalculateInsurance()
                : (decimal)shipment.Weight * 10m;

            decimal customs = shipment is InternationalShipment international
                ? international.CustomsCharge
                : 0m;

            var bill = ShipmentService.CalculateShipmentBill(
                delivery, insurance, customs);

            Console.WriteLine($"Delivery: Rs. {delivery:N2}");

            Console.WriteLine($"Insurance: Rs. {insurance:N2}");

            Console.WriteLine($"Customs: Rs. {customs:N2}");

            Console.WriteLine($"Subtotal: Rs. {bill.Subtotal:N2}");

            Console.WriteLine($"GST: Rs. {bill.GSTAmount:N2}");

            Console.WriteLine($"Final amount: Rs. {bill.FinalAmount:N2}");
        }

        // Calculate package dimensions.
        private static void CalculateDimensions()
        {
            double length =
                InputHelper.ReadDouble("Length (cm): ");

            double width =
                InputHelper.ReadDouble("Width (cm): ");

            double height =
                InputHelper.ReadDouble("Height (cm): ");

            PackageDimensions dimensions =
                new(length, width, height);

            dimensions.DisplayDimensions();

            // Demonstrating struct copy.
            PackageDimensions copied = dimensions;

            copied.Length += 10;

            Console.WriteLine("\nStruct copy demonstration:");

            Console.WriteLine(
                $"Original length: {dimensions.Length} cm");

            Console.WriteLine(
                $"Copied length: {copied.Length} cm");
        }

        // Update shipment status.
        private static void UpdateShipmentStatus()
        {
            string id = InputHelper.ReadText("Enter shipment ID: ");

            Shipment shipment =
                ShipmentService.FindShipment(Shipments, shipmentCount, id);

            Console.WriteLine(
                "1. Booked  2. In Transit  3. Out for Delivery  4. Delivered");

            int choice = InputHelper.ReadInt("Select new status: ");

            string status = choice switch
            {
                1 => "Booked",
                2 => "In Transit",
                3 => "Out for Delivery",
                4 => "Delivered",
                _ => throw new ArgumentException(
                    "Select a status from 1 to 4.")
            };

            shipment.UpdateDeliveryStatus(status);

            UpdateTrackingRecord(shipment);

            Console.WriteLine("Shipment status updated.");
        }

        // Cancel shipment.
        private static void CancelShipment()
        {
            string id =
                InputHelper.ReadText("Enter shipment ID to cancel: ");

            Shipment shipment =
                ShipmentService.FindShipment(Shipments, shipmentCount, id);

            shipment.UpdateDeliveryStatus("Cancelled");

            UpdateTrackingRecord(shipment);

            Console.WriteLine("Shipment cancelled.");
        }

        // Update tracking record.
        private static void UpdateTrackingRecord(Shipment shipment)
        {
            int index = Array.FindIndex(
                Shipments, 0, shipmentCount,
                item => item.ShipmentId == shipment.ShipmentId);

            if (index >= 0)
            {
                string location =
                    shipment.DeliveryStatus == "Delivered"
                    ? shipment.Destination
                    : shipment.Source;

                Tracking[index] = new TrackingDetails(
                    shipment.ShipmentId,
                    location,
                    shipment.DeliveryStatus,
                    DateTime.Now);
            }
        }

        // Display shipment statistics.
        private static void DisplayStatistics()
        {
            var stats =
                ShipmentService.GetShipmentStatistics(
                    Shipments, shipmentCount);

            Console.WriteLine($"Total Shipments: {stats.TotalShipments}");

            Console.WriteLine(
                $"Delivered Shipments: {stats.DeliveredShipments}");

            Console.WriteLine(
                $"Pending Shipments: {stats.PendingShipments}");

            Console.WriteLine(
                $"Cancelled Shipments: {stats.CancelledShipments}");

            // Tuple deconstruction.
            var (total, delivered, pending, cancelled) = stats;

            Console.WriteLine(
                $"Deconstructed values: {total}, {delivered}, {pending}, {cancelled}");
        }

        // Reset daily booking limit.
        private static void ResetDailyLimitIfNeeded()
        {
            if (DateTime.Today != bookingDay)
            {
                bookingDay = DateTime.Today;

                dailyBookingCount = 0;
            }
        }

        // Dynamic type demonstration.
        private static void DemonstrateDynamic()
        {
            dynamic value = 123;

            DisplayTrackingInformation(value);

            value = "SH1001";

            DisplayTrackingInformation(value);

            value = true;

            DisplayTrackingInformation(value);

            try
            {
                Console.WriteLine(value.NonExistingMember);
            }
            catch (Microsoft.CSharp.RuntimeBinder.RuntimeBinderException)
            {
                Console.WriteLine(
                    "Handled dynamic runtime binding error.");
            }
        }

        private static void DisplayTrackingInformation(dynamic information)
        {
            Console.WriteLine($"Tracking information: {information}");

            Console.WriteLine(
                $"Runtime type: {information?.GetType()}");
        }
    }
}