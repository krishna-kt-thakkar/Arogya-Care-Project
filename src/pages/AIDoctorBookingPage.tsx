import { Link } from 'react-router-dom';
import { Card, Page } from '../ui';
import './part3.css';

export default function AIDoctorBookingPage() {
  return (
    <Page title="Doctor booking">
      <Link to="/dashboard" className="p3-back">Back to dashboard</Link>
      <Card>
        <h2 className="font-semibold mb-2">Booking is not available</h2>
        <p className="mb-4">We do not have verified doctors yet, so no appointments can be booked here.</p>
        <p className="mb-4"><Link className="underline" to="/nearby">Find hospitals and clinics near you</Link></p>
        <div className="flex flex-wrap gap-3"><a className="p3-call" href="tel:112">Emergency 112</a><a className="p3-call" href="tel:108">Ambulance 108</a></div>
      </Card>
    </Page>
  );
}
