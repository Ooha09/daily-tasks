using CourierManagement.Interfaces;

namespace CourierManagement.Models
{
    public class ExpressShipment : DomesticShipment,
        ITrackable, IDeliverable
    {
        public string PriorityLevel { get; set; }
        public int ExpectedDeliveryHours { get; set; }

        public ExpressShipment(string shipmentId, string senderName,
            string receiverName, string source, string destination,
            double weight, double distance, string state,
            string priorityLevel, int expectedDeliveryHours)
            : base(shipmentId, senderName, receiverName,
                  source, destination, weight, distance, state)
        {
            PriorityLevel = priorityLevel;
            ExpectedDeliveryHours = expectedDeliveryHours;
        }

        public override decimal CalculateDeliveryCharge()
        {
            return base.CalculateDeliveryCharge() + 200m;
        }

        public override void DisplayShipmentDetails()
        {
            base.DisplayShipmentDetails();

            Console.WriteLine("Shipment Type: Express");
            Console.WriteLine($"Priority Level: {PriorityLevel}");
            Console.WriteLine($"Expected Delivery: {ExpectedDeliveryHours} hours");
        }

        public void TrackShipment()
        {
            Console.WriteLine($"Tracking express shipment {ShipmentId}. Status: {DeliveryStatus}");
        }

        public string GetCurrentLocation()
        {
            return DeliveryStatus == "Delivered" ? Destination : Source;
        }

        public void DeliverShipment()
        {
            UpdateDeliveryStatus();
        }

        public void UpdateDeliveryStatus()
        {
            base.UpdateDeliveryStatus("Delivered");
            Console.WriteLine("Express shipment marked as Delivered.");
        }
    }
}