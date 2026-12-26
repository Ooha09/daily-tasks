namespace CourierManagement.Models
{
    public class Shipment
    {
        public string ShipmentId { get; set; }
        public string SenderName { get; set; }
        public string ReceiverName { get; set; }
        public string Source { get; set; }
        public string Destination { get; set; }
        public double Weight { get; set; }
        public DateTime BookingDate { get; set; }
        public string DeliveryStatus { get; set; }

        public Shipment(string shipmentId, string senderName,
            string receiverName, string source, string destination,
            double weight)
        {
            ShipmentId = shipmentId;
            SenderName = senderName;
            ReceiverName = receiverName;
            Source = source;
            Destination = destination;
            Weight = weight;
            BookingDate = DateTime.Now;
            DeliveryStatus = "Booked";
        }

        public virtual void DisplayShipmentDetails()
        {
            Console.WriteLine($"Shipment ID: {ShipmentId}");
            Console.WriteLine($"Sender: {SenderName}");
            Console.WriteLine($"Receiver: {ReceiverName}");
            Console.WriteLine($"Source: {Source}");
            Console.WriteLine($"Destination: {Destination}");
            Console.WriteLine($"Weight: {Weight} kg");
            Console.WriteLine($"Booking Date: {BookingDate:g}");
            Console.WriteLine($"Status: {DeliveryStatus}");
        }

        public virtual decimal CalculateDeliveryCharge()
        {
            return 0m;
        }

        public virtual void UpdateDeliveryStatus(string status)
        {
            DeliveryStatus = status;
        }
    }
}