using CourierManagement.Exceptions;
using CourierManagement.Models;

namespace CourierManagement.Services
{
    public class ShipmentService
    {
        // Method overloading: same method name with different parameters.

        public decimal CalculateCharge(double weight)
        {
            return (decimal)weight * 50m;
        }

        public decimal CalculateCharge(double weight, double distance)
        {
            return (decimal)(weight * distance);
        }

        public decimal CalculateCharge(double weight, double distance,
            decimal insuranceCharge)
        {
            return (decimal)(weight * distance) + insuranceCharge;
        }

        // Validate package weight.
        public void ValidateWeight(double weight)
        {
            if (weight <= 0 || weight > 50)
            {
                throw new InvalidWeightException();
            }
        }

        // Validate shipment destination.
        public void ValidateDestination(string source, string destination)
        {
            if (string.IsNullOrWhiteSpace(destination) ||
                string.Equals(source.Trim(), destination.Trim(),
                    StringComparison.OrdinalIgnoreCase))
            {
                throw new InvalidDestinationException();
            }
        }

        // Calculate bill and GST.
        public (decimal Subtotal, decimal GSTAmount, decimal FinalAmount)
            CalculateShipmentBill(decimal deliveryCharge,
                decimal insuranceCharge, decimal customsCharge)
        {
            decimal subtotal = deliveryCharge +
                               insuranceCharge +
                               customsCharge;

            decimal gst = subtotal * 0.18m;

            return (subtotal, gst, subtotal + gst);
        }

        // Calculate shipment statistics.
        public (int TotalShipments, int DeliveredShipments,
            int PendingShipments, int CancelledShipments)
            GetShipmentStatistics(Shipment[] shipments, int count)
        {
            int delivered = 0;
            int pending = 0;
            int cancelled = 0;

            for (int i = 0; i < count; i++)
            {
                if (shipments[i].DeliveryStatus == "Delivered")
                {
                    delivered++;
                }
                else if (shipments[i].DeliveryStatus == "Cancelled")
                {
                    cancelled++;
                }
                else
                {
                    pending++;
                }
            }

            return (count, delivered, pending, cancelled);
        }

        // Find shipment using tracking ID.
        public Shipment FindShipment(Shipment[] shipments,
            int count, string shipmentId)
        {
            for (int i = 0; i < count; i++)
            {
                if (shipments[i].ShipmentId.Equals(shipmentId,
                    StringComparison.OrdinalIgnoreCase))
                {
                    return shipments[i];
                }
            }

            throw new ShipmentNotFoundException();
        }
    }
}