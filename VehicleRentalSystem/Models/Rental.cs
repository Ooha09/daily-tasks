
namespace VehicleRentalSystem.Models
{
    public class Rental
    {
        public int BookingId { get; set; }

        public Customer Customer { get; set; }

        public Vehicle Vehicle { get; set; }

        public int RentalDays { get; set; }

        public decimal BaseAmount { get; set; }

        public decimal ExtraCharge { get; set; }

        public decimal Discount { get; set; }

        public decimal GST { get; set; }

        public decimal FinalAmount { get; set; }

        public Rental(
            int bookingId,
            Customer customer,
            Vehicle vehicle,
            int rentalDays,
            decimal baseAmount,
            decimal extraCharge,
            decimal discount,
            decimal gst,
            decimal finalAmount)
        {
            BookingId = bookingId;
            Customer = customer;
            Vehicle = vehicle;
            RentalDays = rentalDays;
            BaseAmount = baseAmount;
            ExtraCharge = extraCharge;
            Discount = discount;
            GST = gst;
            FinalAmount = finalAmount;
        }

        public void DisplayBookingDetails()
        {
            System.Console.WriteLine("\n===== RENTAL INVOICE =====");

            System.Console.WriteLine("Booking ID: " + BookingId);

            System.Console.WriteLine(
                "Customer Name: " + Customer.CustomerName);

            System.Console.WriteLine(
                "Vehicle Name: " + Vehicle.VehicleName);

            System.Console.WriteLine(
                "Rental Days: " + RentalDays);

            System.Console.WriteLine(
                "Base Rental Amount: Rs. " + BaseAmount);

            System.Console.WriteLine(
                "Additional Charges: Rs. " + ExtraCharge);

            System.Console.WriteLine(
                "Discount: Rs. " + Discount);

            System.Console.WriteLine(
                "GST: Rs. " + GST);

            System.Console.WriteLine("--------------------------------");

            System.Console.WriteLine(
                "Final Rental Amount: Rs. " + FinalAmount);

            System.Console.WriteLine("--------------------------------");
        }
    }
}
