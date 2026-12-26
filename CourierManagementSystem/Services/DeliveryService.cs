using CourierManagement.Interfaces;

namespace CourierManagement.Services
{
    public class DeliveryService
    {
        // Track a shipment using an interface reference.
        public void TrackPackage(ITrackable shipment)
        {
            shipment.TrackShipment();

            Console.WriteLine(
                "Current Location: " + shipment.GetCurrentLocation());
        }

        // Deliver a shipment.
        public void DeliverPackage(IDeliverable shipment)
        {
            shipment.DeliverShipment();
        }

        // Update delivery status.
        public void UpdatePackageStatus(IDeliverable shipment)
        {
            shipment.UpdateDeliveryStatus();
        }
    }
}