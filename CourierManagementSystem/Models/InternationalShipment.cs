using CourierManagement.Interfaces;

namespace CourierManagement.Models
{
    public class InternationalShipment : Shipment,
        ITrackable, IInsurable, IDeliverable
    {
        public string DestinationCountry { get; set; }
        public decimal CustomsCharge { get; set; }
        public decimal InternationalShippingCharge { get; set; }

        public InternationalShipment(string shipmentId,
            string senderName, string receiverName,
            string source, string destination, double weight,
            string destinationCountry, decimal customsCharge,
            decimal internationalShippingCharge)
            : base(shipmentId, senderName, receiverName,
                  source, destination, weight)
        {
            DestinationCountry = destinationCountry;
            CustomsCharge = customsCharge;
            InternationalShippingCharge = internationalShippingCharge;
        }

        public override decimal CalculateDeliveryCharge()
        {
            return (decimal)Weight * 500m + CustomsCharge;
        }

        public override void DisplayShipmentDetails()
        {
            base.DisplayShipmentDetails();

            Console.WriteLine("Shipment Type: International");
            Console.WriteLine($"Destination Country: {DestinationCountry}");
            Console.WriteLine($"Customs Charge: Rs. {CustomsCharge:N2}");
            Console.WriteLine($"International Shipping Charge: Rs. {InternationalShippingCharge:N2}");
        }

        public void TrackShipment()
        {
            Console.WriteLine($"Tracking {ShipmentId}. Status: {DeliveryStatus}");
        }

        public string GetCurrentLocation()
        {
            return DeliveryStatus == "Delivered" ? Destination : Source;
        }

        public decimal CalculateInsurance()
        {
            return (decimal)Weight * 10m;
        }

        public void DisplayInsuranceDetails()
        {
            Console.WriteLine($"Insurance Charge: Rs. {CalculateInsurance():N2}");
        }

        public void DeliverShipment()
        {
            UpdateDeliveryStatus();
        }

        public void UpdateDeliveryStatus()
        {
            base.UpdateDeliveryStatus("Delivered");
            Console.WriteLine("International shipment marked as Delivered.");
        }
    }
}