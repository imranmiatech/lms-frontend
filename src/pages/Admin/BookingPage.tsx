import SectionTitleDashboard from "@/common/SectionTitleDashboard";
import BookingManagementTable from "@/components/AdminDashboard/Booking/BookingManagementTable";

const BookingPage = () => {
  return (
    <div className="space-y-6 mt-6 sm:mt-4 lg:mt-0">
      <SectionTitleDashboard
        title="Booking Management"
        description="View and manage all platform bookings and sessions."
      />
      <BookingManagementTable />
    </div>
  );
};

export default BookingPage;
