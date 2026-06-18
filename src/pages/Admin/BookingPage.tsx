import SectionTitleDashboard from "@/common/SectionTitleDashboard";
import BookingManagementTable from "@/components/AdminDashboard/Booking/BookingManagementTable";

const BookingPage = () => {
  return (
    <div className="space-y-6">
      <SectionTitleDashboard
        title="Booking Management"
        description="View and manage all platform bookings and sessions."
      />
      <BookingManagementTable />
    </div>
  );
};

export default BookingPage;
