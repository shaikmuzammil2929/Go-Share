import React from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Phone,
  Share2,
  ShieldAlert,
  Star,
  TicketPercent,
  Package,
  Navigation,
  FileText,
  Landmark,
  HelpCircle,
  Bell,
  Download,
} from 'lucide-react';
import { AvatarBadge, VehicleIllustration } from '../components/Graphics';
import {
  COUPONS,
  PickupType,
  RideBooking,
  VehicleListing,
} from '../data/mockData';

const SubpageHeader: React.FC<{ title: string; onBack: () => void }> = ({ title, onBack }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '12px 14px',
      background: '#FFFFFF',
      borderBottom: '1px solid #EFEAF7',
      position: 'sticky',
      top: 0,
      zIndex: 10,
    }}
  >
    <button
      onClick={onBack}
      style={{
        width: 34,
        height: 34,
        borderRadius: 10,
        background: '#F4EEFC',
        color: '#7029C9',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <ArrowLeft size={18} />
    </button>
    <h2 style={{ fontSize: 17, fontWeight: 800, color: '#1A1329' }}>{title}</h2>
  </div>
);

/* ─── VEHICLE DETAILS PAGE ─── */
export const VehicleDetailsView: React.FC<{
  vehicle: VehicleListing;
  pickupType: PickupType;
  onBack: () => void;
  onProceedToBook: (seats: number, goodsInfo?: { category: string; weight: string; desc: string }) => void;
}> = ({ vehicle, pickupType, onBack, onProceedToBook }) => {
  const [seats, setSeats] = React.useState(1);
  const [goodsCategory, setGoodsCategory] = React.useState('Electronics / Boxes');
  const [goodsWeight, setGoodsWeight] = React.useState('45 kg');
  const [goodsDesc, setGoodsDesc] = React.useState('2 medium cartons');

  const isGoods = vehicle.category === 'mini-truck';

  return (
    <div style={{ paddingBottom: 24 }}>
      <SubpageHeader title="Vehicle Details" onBack={onBack} />
      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          className="gs-card"
          style={{
            padding: 14,
            background: 'linear-gradient(135deg, #F4EEFC 0%, #FFFFFF 100%)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <VehicleIllustration category={vehicle.category} width={104} height={70} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 900, color: '#1A1329' }}>
              {vehicle.model}
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#7029C9', marginTop: 2 }}>
              {vehicle.categoryLabel} • {vehicle.regNumber}
            </div>
            <div style={{ fontSize: 12, color: '#119831', fontWeight: 700, marginTop: 4 }}>
              {isGoods
                ? `Available Load: ${vehicle.goodsCapacityKg} kg`
                : `${vehicle.seatsAvailable} of ${vehicle.totalSeats} Seats Available`}
            </div>
          </div>
        </div>

        {/* Driver Card */}
        <div className="gs-card" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
          <AvatarBadge name={vehicle.driverName} variant={vehicle.driverAvatar} size={50} />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 15, fontWeight: 800 }}>{vehicle.driverName}</span>
              <span
                style={{
                  background: '#EAF9EE',
                  color: '#119831',
                  fontSize: 10.5,
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: 99,
                }}
              >
                ✓ Verified
              </span>
            </div>
            <div style={{ fontSize: 12, color: '#5D5470', marginTop: 2 }}>
              ★ {vehicle.driverRating} Rating • 180+ Shared Trips
            </div>
          </div>
        </div>

        {/* Route Stops */}
        <div className="gs-card" style={{ padding: 12 }}>
          <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>Driver's Route</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            {vehicle.routeStops.map((stop, idx) => (
              <React.Fragment key={stop}>
                <span
                  style={{
                    background: idx === 0 ? '#EAF9EE' : idx === vehicle.routeStops.length - 1 ? '#F4EEFC' : '#F8FAFC',
                    color: idx === 0 ? '#119831' : idx === vehicle.routeStops.length - 1 ? '#7029C9' : '#334155',
                    padding: '4px 9px',
                    borderRadius: 8,
                    fontSize: 11.5,
                    fontWeight: 700,
                  }}
                >
                  {stop}
                </span>
                {idx < vehicle.routeStops.length - 1 && <span style={{ color: '#16B83E' }}>→</span>}
              </React.Fragment>
            ))}
          </div>
          <div style={{ fontSize: 12, color: '#5D5470', marginTop: 8 }}>
            Pickup: <strong>{pickupType}</strong> • ETA: <strong>{vehicle.etaMin} min</strong> • Trip:{' '}
            <strong>{vehicle.totalDistanceKm} km ({vehicle.durationMin} min)</strong>
          </div>
        </div>

        {/* Seat / Goods Selection */}
        {!isGoods ? (
          <div className="gs-card" style={{ padding: 12 }}>
            <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>Select Seats</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {Array.from({ length: vehicle.seatsAvailable }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => setSeats(n)}
                  style={{
                    flex: 1,
                    padding: '10px',
                    borderRadius: 10,
                    fontWeight: 800,
                    border: seats === n ? '2px solid #7029C9' : '1px solid #DFD4F2',
                    background: seats === n ? '#F4EEFC' : '#FFFFFF',
                    color: seats === n ? '#7029C9' : '#1A1329',
                  }}
                >
                  {n} {n === 1 ? 'Seat' : 'Seats'}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="gs-card" style={{ padding: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <Package size={17} color="#7029C9" />
              <span style={{ fontSize: 14, fontWeight: 800 }}>Goods Transportation Details</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <input
                value={goodsCategory}
                onChange={(e) => setGoodsCategory(e.target.value)}
                placeholder="Goods Category"
                style={{ padding: '8px 10px', borderRadius: 10, border: '1px solid #DFD4F2', fontSize: 13 }}
              />
              <input
                value={goodsWeight}
                onChange={(e) => setGoodsWeight(e.target.value)}
                placeholder="Estimated Weight (kg)"
                style={{ padding: '8px 10px', borderRadius: 10, border: '1px solid #DFD4F2', fontSize: 13 }}
              />
              <input
                value={goodsDesc}
                onChange={(e) => setGoodsDesc(e.target.value)}
                placeholder="Item Description & Handling Notes"
                style={{ padding: '8px 10px', borderRadius: 10, border: '1px solid #DFD4F2', fontSize: 13 }}
              />
            </div>
          </div>
        )}

        <button
          className="gs-btn-green"
          style={{ width: '100%', padding: 13, fontSize: 15.5 }}
          onClick={() =>
            onProceedToBook(
              seats,
              isGoods ? { category: goodsCategory, weight: goodsWeight, desc: goodsDesc } : undefined
            )
          }
        >
          Proceed to Book • ₹{vehicle.fare * seats}
        </button>
      </div>
    </div>
  );
};

/* ─── BOOKING CONFIRMATION PAGE ─── */
export const BookingConfirmationView: React.FC<{
  vehicle: VehicleListing;
  seats: number;
  pickup: string;
  drop: string;
  pickupType: PickupType;
  walletBalance: number;
  onBack: () => void;
  onConfirmBooking: (finalAmount: number, paymentMethod: string) => void;
}> = ({
  vehicle,
  seats,
  pickup,
  drop,
  pickupType,
  walletBalance,
  onBack,
  onConfirmBooking,
}) => {
  const [couponCode, setCouponCode] = React.useState('GET15');
  const [appliedDiscount, setAppliedDiscount] = React.useState(18);
  const [paymentMethod, setPaymentMethod] = React.useState('GoShare Wallet');

  const baseFare = vehicle.fare * seats;
  const pickupCharge = pickupType === 'House-location' ? 25 : pickupType === 'Main-road' ? 10 : 0;
  const platformFee = 12;
  const totalPayable = Math.max(0, baseFare + pickupCharge + platformFee - appliedDiscount);

  const applyCoupon = () => {
    const found = COUPONS.find((c) => c.code === couponCode.trim().toUpperCase());
    if (!found) {
      setAppliedDiscount(0);
      return;
    }
    const disc =
      found.discountType === 'percent'
        ? Math.min(found.maxDiscount, Math.round((baseFare * found.value) / 100))
        : found.value;
    setAppliedDiscount(disc);
  };

  return (
    <div style={{ paddingBottom: 24 }}>
      <SubpageHeader title="Booking Confirmation" onBack={onBack} />
      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="gs-card" style={{ padding: 12 }}>
          <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 6 }}>Trip Summary</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#1A1329' }}>
            {pickup} <span style={{ color: '#16B83E' }}>→</span> {drop}
          </div>
          <div style={{ fontSize: 12, color: '#5D5470', marginTop: 4 }}>
            {vehicle.categoryLabel} ({vehicle.model}) • {seats} Seat(s) • {pickupType} Pickup
          </div>
        </div>

        {/* Apply Coupon */}
        <div className="gs-card" style={{ padding: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 6 }}>Apply Coupon</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              placeholder="Enter code (GET15, SHARE30)"
              style={{
                flex: 1,
                padding: '8px 10px',
                borderRadius: 10,
                border: '1px solid #DFD4F2',
                fontWeight: 700,
                fontSize: 13,
              }}
            />
            <button
              onClick={applyCoupon}
              style={{
                padding: '8px 14px',
                borderRadius: 10,
                background: '#7029C9',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: 12.5,
              }}
            >
              Apply
            </button>
          </div>
        </div>

        {/* Fare Breakdown */}
        <div className="gs-card" style={{ padding: 12 }}>
          <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>Fare Breakdown</div>
          {[
            ['Base & Distance Fare', `₹${baseFare}`],
            [`Pickup Charge (${pickupType})`, `₹${pickupCharge}`],
            ['Platform Fee', `₹${platformFee}`],
            ['Coupon Discount', `-₹${appliedDiscount}`],
          ].map(([label, val]) => (
            <div
              key={label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 12.5,
                padding: '4px 0',
                color: label === 'Coupon Discount' ? '#16B83E' : '#334155',
              }}
            >
              <span>{label}</span>
              <strong>{val}</strong>
            </div>
          ))}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 16,
              fontWeight: 900,
              color: '#7029C9',
              borderTop: '1px solid #EFEAF7',
              paddingTop: 8,
              marginTop: 6,
            }}
          >
            <span>Final Payable</span>
            <span>₹{totalPayable}</span>
          </div>
        </div>

        {/* Payment Method */}
        <div className="gs-card" style={{ padding: 12 }}>
          <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 8 }}>Payment Method</div>
          {['GoShare Wallet', 'UPI', 'Cash on Pickup'].map((pm) => (
            <label
              key={pm}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 10px',
                borderRadius: 10,
                border: paymentMethod === pm ? '1.5px solid #7029C9' : '1px solid #EFEAF7',
                background: paymentMethod === pm ? '#FAF6FF' : '#FFFFFF',
                marginBottom: 6,
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <span>
                {pm} {pm === 'GoShare Wallet' ? `(₹${walletBalance.toFixed(0)})` : ''}
              </span>
              <input
                type="radio"
                checked={paymentMethod === pm}
                onChange={() => setPaymentMethod(pm)}
              />
            </label>
          ))}
        </div>

        <button
          className="gs-btn-green"
          style={{ width: '100%', padding: 13, fontSize: 15.5 }}
          onClick={() => onConfirmBooking(totalPayable, paymentMethod)}
        >
          Confirm Booking • ₹{totalPayable}
        </button>
      </div>
    </div>
  );
};

/* ─── LIVE RIDE TRACKING PAGE ─── */
export const LiveTrackingView: React.FC<{
  ride: RideBooking;
  onBack: () => void;
  onCancelRide: (id: string) => void;
  onCompleteAndRate: (id: string) => void;
}> = ({ ride, onBack, onCancelRide, onCompleteAndRate }) => {
  const [sosSent, setSosSent] = React.useState(false);
  const [rating, setRating] = React.useState(5);

  return (
    <div style={{ paddingBottom: 24 }}>
      <SubpageHeader title={`Live Tracking • ${ride.id}`} onBack={onBack} />
      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Map Visual */}
        <div className="gs-card" style={{ overflow: 'hidden', background: '#EFF5F0' }}>
          <svg viewBox="0 0 380 175" width="100%" style={{ display: 'block' }}>
            <path d="M0 40 L380 80 M0 130 L380 95 M100 0 L125 175 M260 0 L240 175" stroke="#DCE5DE" strokeWidth="6" />
            <path d="M60 110 Q160 40 315 70" stroke="#7029C9" strokeWidth="5.5" fill="none" strokeLinecap="round" />
            <circle cx="60" cy="110" r="9" fill="#16B83E" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="170" cy="68" r="11" fill="#7029C9" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="315" cy="70" r="9" fill="#E53935" stroke="#FFFFFF" strokeWidth="3" />
            <rect x="28" y="125" width="90" height="22" rx="11" fill="#16B83E" />
            <text x="73" y="140" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
              {ride.from}
            </text>
            <rect x="265" y="85" width="90" height="22" rx="11" fill="#7029C9" />
            <text x="310" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
              {ride.to}
            </text>
          </svg>
          <div
            style={{
              padding: '10px 12px',
              background: '#FFFFFF',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: 12, color: '#6E6680' }}>Ride Status</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#16B83E' }}>
                {ride.statusBadge || 'Driver Arriving'} • {ride.etaMin || 6} min away
              </div>
            </div>
            <div
              style={{
                background: '#F4EEFC',
                color: '#7029C9',
                padding: '6px 10px',
                borderRadius: 10,
                fontWeight: 900,
                fontSize: 13,
              }}
            >
              Start OTP: {ride.otp || '4829'}
            </div>
          </div>
        </div>

        {/* Driver Actions */}
        <div className="gs-card" style={{ padding: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <AvatarBadge name={ride.driverName} variant={ride.driverAvatar} size={46} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 800 }}>{ride.driverName}</div>
              <div style={{ fontSize: 12, color: '#5D5470' }}>
                {ride.categoryLabel} • {ride.regNumber}
              </div>
            </div>
            <span style={{ fontWeight: 800, color: '#119831', fontSize: 13 }}>
              ★ {ride.driverRating}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            <a
              href="tel:+919000000000"
              className="gs-btn-green"
              style={{ padding: 9, fontSize: 12, textDecoration: 'none' }}
            >
              <Phone size={14} /> Call Driver
            </a>
            <button
              className="gs-btn-purple-outline"
              style={{ padding: 9, fontSize: 12 }}
              onClick={() => alert(`Ride ${ride.id} live link copied!`)}
            >
              <Share2 size={14} /> Share Ride
            </button>
            <button
              onClick={() => setSosSent(true)}
              style={{
                padding: 9,
                fontSize: 12,
                fontWeight: 800,
                borderRadius: 12,
                background: '#FFEBEE',
                color: '#D32F2F',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 5,
              }}
            >
              <ShieldAlert size={14} /> SOS
            </button>
          </div>
          {sosSent && (
            <div style={{ marginTop: 8, fontSize: 12, color: '#D32F2F', fontWeight: 700 }}>
              Emergency alert triggered with GoShare Safety Team & live GPS shared.
            </div>
          )}
        </div>

        {/* Complete & Rate Demo */}
        <div className="gs-card" style={{ padding: 12 }}>
          <div style={{ fontSize: 13.5, fontWeight: 800, marginBottom: 6 }}>
            Rate Ride & Complete
          </div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            {[1, 2, 3, 4, 5].map((s) => (
              <button key={s} onClick={() => setRating(s)}>
                <Star
                  size={22}
                  color="#F59E0B"
                  fill={s <= rating ? '#F59E0B' : 'none'}
                />
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <button
              className="gs-btn-green"
              style={{ padding: 10, fontSize: 13 }}
              onClick={() => onCompleteAndRate(ride.id)}
            >
              Complete & Submit Rating
            </button>
            <button
              onClick={() => onCancelRide(ride.id)}
              style={{
                padding: 10,
                fontSize: 13,
                fontWeight: 700,
                borderRadius: 12,
                border: '1px solid #EF9A9A',
                color: '#D32F2F',
              }}
            >
              Cancel Ride
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── GENERIC ACCOUNT & DRIVER SUBPAGES ─── */
export const SubpageView: React.FC<{
  pageId: string;
  onBack: () => void;
  user: { name: string; phone: string; email: string };
  onUpdateUser: (name: string, phone: string) => void;
}> = ({ pageId, onBack, user, onUpdateUser }) => {
  const [nameInput, setNameInput] = React.useState(user.name);
  const [phoneInput, setPhoneInput] = React.useState(user.phone);
  const [savedMsg, setSavedMsg] = React.useState('');

  const titles: Record<string, string> = {
    offers: 'Offers & Coupons',
    notifications: 'Notifications',
    'edit-profile': 'Edit Profile',
    'personal-info': 'Personal Information',
    'saved-addresses': 'Saved Addresses',
    support: 'Help & Support',
    terms: 'Terms & Conditions',
    privacy: 'Privacy Policy',
    'driver-docs': 'Documents & Verification',
    'bank-details': 'Bank Account Details',
    'manage-vehicle': 'Manage Vehicle',
    'trip-history': 'Driver Trip History',
    'withdrawal-history': 'Withdrawal History',
    ratings: 'Ratings & Reviews',
    'active-trip': 'Active Trip Management',
  };

  return (
    <div style={{ paddingBottom: 24 }}>
      <SubpageHeader title={titles[pageId] || 'Details'} onBack={onBack} />
      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {pageId === 'offers' &&
          COUPONS.map((c) => (
            <div key={c.code} className="gs-card" style={{ padding: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    background: '#EAF9EE',
                    border: '1px dashed #16B83E',
                    color: '#119831',
                    fontWeight: 900,
                    padding: '4px 10px',
                    borderRadius: 8,
                    fontSize: 13,
                  }}
                >
                  {c.code}
                </span>
                <span style={{ fontSize: 11, color: '#6E6680' }}>Valid till {c.expiry}</span>
              </div>
              <div style={{ fontSize: 15, fontWeight: 800, marginTop: 8 }}>{c.title}</div>
              <div style={{ fontSize: 12, color: '#5D5470', marginTop: 2 }}>{c.desc}</div>
              <div style={{ fontSize: 11, color: '#7029C9', fontWeight: 700, marginTop: 6 }}>
                Min booking: ₹{c.minBooking}
              </div>
            </div>
          ))}

        {pageId === 'notifications' &&
          [
            { t: 'Driver Arriving in 6 mins', d: 'Ravi Kumar (TS 09 XX 4821) is on the way to Banjara Hills.', time: '2m ago' },
            { t: 'Wallet Recharged ₹500', d: 'TXN ID: WAL548921 completed via UPI.', time: '1h ago' },
            { t: 'Weekend Offer: GET15', d: 'Save 15% up to ₹50 on shared Auto & Car rides!', time: 'Yesterday' },
          ].map((n) => (
            <div key={n.t} className="gs-card" style={{ padding: 12, display: 'flex', gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: '#F4EEFC',
                  color: '#7029C9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Bell size={18} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 800 }}>{n.t}</div>
                <div style={{ fontSize: 12, color: '#5D5470', marginTop: 2 }}>{n.d}</div>
                <div style={{ fontSize: 10.5, color: '#7029C9', marginTop: 4 }}>{n.time}</div>
              </div>
            </div>
          ))}

        {(pageId === 'edit-profile' || pageId === 'personal-info') && (
          <div className="gs-card" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <label style={{ fontSize: 12.5, fontWeight: 700 }}>Full Name</label>
            <input
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              style={{ padding: 10, borderRadius: 10, border: '1px solid #DFD4F2', fontWeight: 700 }}
            />
            <label style={{ fontSize: 12.5, fontWeight: 700 }}>Mobile Number</label>
            <input
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              style={{ padding: 10, borderRadius: 10, border: '1px solid #DFD4F2', fontWeight: 700 }}
            />
            <label style={{ fontSize: 12.5, fontWeight: 700 }}>Google Email</label>
            <input
              value={user.email}
              disabled
              style={{ padding: 10, borderRadius: 10, border: '1px solid #EFEAF7', background: '#FAF8FE' }}
            />
            <button
              className="gs-btn-green"
              style={{ padding: 11, marginTop: 6 }}
              onClick={() => {
                onUpdateUser(nameInput, phoneInput);
                setSavedMsg('Profile updated successfully!');
              }}
            >
              Save Changes
            </button>
            {savedMsg && <div style={{ color: '#16B83E', fontWeight: 700, fontSize: 12.5 }}>{savedMsg}</div>}
          </div>
        )}

        {pageId === 'saved-addresses' &&
          [
            { label: 'Home', addr: 'Road No. 12, Banjara Hills, Hyderabad' },
            { label: 'Office', addr: 'DLF Cyber City, Gachibowli, Hyderabad' },
          ].map((a) => (
            <div key={a.label} className="gs-card" style={{ padding: 12, display: 'flex', gap: 10 }}>
              <MapPin size={18} color="#7029C9" />
              <div>
                <div style={{ fontSize: 14, fontWeight: 800 }}>{a.label}</div>
                <div style={{ fontSize: 12, color: '#5D5470' }}>{a.addr}</div>
              </div>
            </div>
          ))}

        {pageId === 'driver-docs' &&
          [
            'Driving Licence — Verified',
            'Vehicle Registration Certificate (RC) — Verified',
            'Vehicle Insurance — Valid till Dec 2026',
            'Pollution Certificate (PUC) — Verified',
            'Identity Proof (Aadhaar) — Verified',
          ].map((doc) => (
            <div key={doc} className="gs-card" style={{ padding: 12, display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{doc}</span>
              <CheckCircle2 size={18} color="#16B83E" />
            </div>
          ))}

        {pageId === 'bank-details' && (
          <div className="gs-card" style={{ padding: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Landmark size={18} color="#7029C9" />
              <strong style={{ fontSize: 14.5 }}>HDFC Bank • Verified</strong>
            </div>
            <div style={{ fontSize: 13, color: '#334155', lineHeight: 1.7 }}>
              Account Holder: <strong>Ravi Kumar</strong>
              <br />
              Account Number: <strong>XXXX XXXX 3910</strong>
              <br />
              IFSC: <strong>HDFC0001245</strong>
              <br />
              UPI ID: <strong>ravikumar@okhdfcbank</strong>
            </div>
          </div>
        )}

        {pageId === 'active-trip' && (
          <div className="gs-card" style={{ padding: 14 }}>
            <div style={{ fontSize: 14.5, fontWeight: 800, marginBottom: 8 }}>
              Accepted Passengers (2)
            </div>
            {['Priya S. (Banjara Hills → Gachibowli)', 'Karthik V. (Jubilee Hills → Gachibowli)'].map((p) => (
              <div
                key={p}
                style={{
                  padding: 10,
                  borderRadius: 10,
                  background: '#EAF9EE',
                  marginBottom: 8,
                  fontSize: 12.5,
                  fontWeight: 700,
                }}
              >
                {p} • OTP: 4829
              </div>
            ))}
            <button
              className="gs-btn-green"
              style={{ width: '100%', padding: 11 }}
              onClick={onBack}
            >
              <Navigation size={16} /> Navigate to Next Pickup
            </button>
          </div>
        )}

        {(pageId === 'support' ||
          pageId === 'terms' ||
          pageId === 'privacy' ||
          pageId === 'manage-vehicle' ||
          pageId === 'trip-history' ||
          pageId === 'withdrawal-history' ||
          pageId === 'ratings') && (
          <div className="gs-card" style={{ padding: 14, fontSize: 13, color: '#334155', lineHeight: 1.65 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              {pageId === 'support' ? (
                <HelpCircle size={18} color="#7029C9" />
              ) : (
                <FileText size={18} color="#7029C9" />
              )}
              <strong style={{ fontSize: 14.5 }}>{titles[pageId]}</strong>
            </div>
            <p>
              GoShare connects verified drivers and passengers travelling along compatible routes across
              Hyderabad and major cities. All rides include route-matched pricing, OTP start
              verification, and 24/7 support.
            </p>
            <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
              <button
                className="gs-btn-purple-outline"
                style={{ padding: '8px 12px', fontSize: 12 }}
                onClick={onBack}
              >
                <Download size={14} /> Back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
