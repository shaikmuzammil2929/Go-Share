import React from 'react';
import { Smartphone, Globe, Shield } from 'lucide-react';
import './styles/theme.css';
import { AppShell, CustomerTab, DriverTab } from './components/AppShell';
import { LoginScreen, RoleSelectScreen, SplashScreen } from './screens/AuthScreens';
import {
  CustomerAccountScreen,
  CustomerHomeScreen,
  FindRideScreen,
  MyRidesScreen,
  WalletScreen,
} from './screens/CustomerScreens';
import {
  DriverAccountScreen,
  DriverEarningsScreen,
  DriverHomeScreen,
  DriverMyRouteScreen,
  DriverRequestsScreen,
} from './screens/DriverScreens';
import {
  BookingConfirmationView,
  LiveTrackingView,
  SubpageView,
  VehicleDetailsView,
} from './screens/BookingAndSubpages';
import { AdminPanelView, ResponsiveWebsiteView } from './screens/AdminAndWeb';
import {
  DriverRequest,
  INITIAL_DRIVER_REQUESTS,
  INITIAL_RIDES,
  INITIAL_TRANSACTIONS,
  INITIAL_VEHICLES,
  PickupType,
  RideBooking,
  VehicleCategoryId,
  VehicleListing,
  WalletTransaction,
} from './data/mockData';

type AuthStage = 'splash' | 'role-select' | 'login-passenger' | 'login-driver' | 'authenticated';
type PlatformView = 'mobile' | 'website' | 'admin';

export function App() {
  const [platformView, setPlatformView] = React.useState<PlatformView>('mobile');
  const [authStage, setAuthStage] = React.useState<AuthStage>('splash');
  const [mode, setMode] = React.useState<'customer' | 'driver'>('customer');
  const [city, setCity] = React.useState('Hyderabad');

  // Customer navigation & search state
  const [customerTab, setCustomerTab] = React.useState<CustomerTab>('home');
  const [driverTab, setDriverTab] = React.useState<DriverTab>('home');
  const [pickup, setPickup] = React.useState('Banjara Hills, Hyderabad');
  const [drop, setDrop] = React.useState('Gachibowli, Hyderabad');
  const [selectedCategory, setSelectedCategory] = React.useState<VehicleCategoryId | 'all'>('all');
  const [selectedPickupType, setSelectedPickupType] = React.useState<PickupType>('On-route');

  // Sub-flows
  const [detailVehicle, setDetailVehicle] = React.useState<VehicleListing | null>(null);
  const [confirmBookingData, setConfirmBookingData] = React.useState<{
    vehicle: VehicleListing;
    seats: number;
  } | null>(null);
  const [trackingRide, setTrackingRide] = React.useState<RideBooking | null>(null);
  const [subpage, setSubpage] = React.useState<string | null>(null);

  // App Data State
  const [user, setUser] = React.useState({
    name: 'Priya Sharma',
    phone: '+91 9XXXX XXXXX',
    email: 'priya@example.com',
  });
  const [vehicles] = React.useState<VehicleListing[]>(INITIAL_VEHICLES);
  const [rides, setRides] = React.useState<RideBooking[]>(INITIAL_RIDES);
  const [walletBalance, setWalletBalance] = React.useState(850);
  const [totalAdded, setTotalAdded] = React.useState(1500);
  const [ridePayments, setRidePayments] = React.useState(650);
  const [transactions, setTransactions] = React.useState<WalletTransaction[]>(INITIAL_TRANSACTIONS);

  // Driver State
  const [driverOnline, setDriverOnline] = React.useState(true);
  const [driverBalance, setDriverBalance] = React.useState(5800);
  const [activeRoute, setActiveRoute] = React.useState<{
    from: string;
    to: string;
    vehicle: VehicleCategoryId;
    seats: number;
    status: 'Active' | 'Paused' | 'Ended';
  }>({
    from: 'Banjara Hills',
    to: 'Gachibowli',
    vehicle: 'auto',
    seats: 3,
    status: 'Active',
  });
  const [driverRequests, setDriverRequests] = React.useState<DriverRequest[]>(INITIAL_DRIVER_REQUESTS);
  const [toast, setToast] = React.useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const resetSubflows = () => {
    setDetailVehicle(null);
    setConfirmBookingData(null);
    setTrackingRide(null);
    setSubpage(null);
  };

  const handleSwapLocations = () => {
    setPickup(drop);
    setDrop(pickup);
  };

  const handleAddMoney = (amount: number, method: string) => {
    setWalletBalance((b) => b + amount);
    setTotalAdded((t) => t + amount);
    setTransactions((prev) => [
      {
        id: 't-' + Date.now(),
        title: `Money Added (${method})`,
        date: 'Just now',
        refId: `TXN ID: WAL${Math.floor(100000 + Math.random() * 900000)}`,
        amount,
        type: 'added',
        status: 'Success',
        iconType: 'plus',
      },
      ...prev,
    ]);
    showToast(`₹${amount} added to GoShare Wallet!`);
  };

  const handleConfirmBooking = (finalAmount: number, paymentMethod: string) => {
    if (!confirmBookingData) return;
    const v = confirmBookingData.vehicle;
    const newRide: RideBooking = {
      id: `GS-${Math.floor(10500 + Math.random() * 900)}`,
      date: 'Today',
      time: 'Just now',
      category: v.category,
      categoryLabel: v.categoryLabel,
      from: pickup.split(',')[0].trim(),
      to: drop.split(',')[0].trim(),
      pickupType: selectedPickupType,
      seats: confirmBookingData.seats,
      fare: finalAmount,
      driverName: v.driverName,
      driverRating: v.driverRating,
      driverAvatar: v.driverAvatar,
      regNumber: v.regNumber,
      etaMin: v.etaMin,
      status: 'Active',
      statusBadge: 'Driver Arriving',
      paymentMethod,
      otp: '4829',
    };

    if (paymentMethod === 'GoShare Wallet') {
      setWalletBalance((b) => Math.max(0, b - finalAmount));
      setRidePayments((p) => p + finalAmount);
      setTransactions((prev) => [
        {
          id: 't-' + Date.now(),
          title: `${v.categoryLabel} Ride Payment`,
          date: 'Just now',
          refId: `Booking ID: ${newRide.id}`,
          amount: -finalAmount,
          type: 'payment',
          status: 'Success',
          iconType: v.category === 'mini-truck' ? 'auto' : v.category,
        },
        ...prev,
      ]);
    }

    setRides((prev) => [newRide, ...prev]);
    setConfirmBookingData(null);
    setDetailVehicle(null);
    setCustomerTab('my-rides');
    showToast(`Booking ${newRide.id} confirmed!`);
  };

  const handleAcceptDriverRequest = (id: string) => {
    setDriverRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'Accepted' } : r))
    );
    setActiveRoute((ar) => ({ ...ar, seats: Math.max(0, ar.seats - 1) }));
    showToast('Request accepted! Passenger notified.');
  };

  const handleRejectDriverRequest = (id: string) => {
    setDriverRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'Rejected' } : r))
    );
    showToast('Request rejected.');
  };

  const renderMobileContent = () => {
    if (authStage === 'splash') {
      return <SplashScreen onDone={() => setAuthStage('role-select')} />;
    }

    if (authStage === 'role-select') {
      return (
        <RoleSelectScreen
          onSelectRole={(role) =>
            setAuthStage(role === 'passenger' ? 'login-passenger' : 'login-driver')
          }
          onOpenDoc={(doc) => {
            setAuthStage('authenticated');
            setSubpage(doc);
          }}
        />
      );
    }

    if (authStage === 'login-passenger' || authStage === 'login-driver') {
      const role = authStage === 'login-passenger' ? 'passenger' : 'driver';
      return (
        <LoginScreen
          role={role}
          onBack={() => setAuthStage('role-select')}
          onLoginSuccess={(email) => {
            setUser((u) => ({ ...u, email }));
            setMode(role === 'passenger' ? 'customer' : 'driver');
            setAuthStage('authenticated');
            resetSubflows();
          }}
          onOpenDoc={(doc) => {
            setAuthStage('authenticated');
            setSubpage(doc);
          }}
        />
      );
    }

    // Authenticated Mobile App Shell
    return (
      <AppShell
        mode={mode}
        onSwitchMode={(m) => {
          setMode(m);
          resetSubflows();
        }}
        city={city}
        onChangeCity={(c) => {
          setCity(c);
          showToast(`City switched to ${c}`);
        }}
        unreadNotifications={2}
        onOpenNotifications={() => setSubpage('notifications')}
        activeCustomerTab={customerTab}
        onSelectCustomerTab={(tab) => {
          resetSubflows();
          setCustomerTab(tab);
        }}
        activeDriverTab={driverTab}
        onSelectDriverTab={(tab) => {
          resetSubflows();
          setDriverTab(tab);
        }}
      >
        {subpage ? (
          <SubpageView
            pageId={subpage}
            onBack={() => setSubpage(null)}
            user={user}
            onUpdateUser={(name, phone) => {
              setUser((u) => ({ ...u, name, phone }));
              showToast('Profile saved!');
            }}
          />
        ) : trackingRide ? (
          <LiveTrackingView
            ride={trackingRide}
            onBack={() => setTrackingRide(null)}
            onCancelRide={(id) => {
              setRides((prev) =>
                prev.map((r) => (r.id === id ? { ...r, status: 'Cancelled' } : r))
              );
              setTrackingRide(null);
              showToast(`Ride ${id} cancelled.`);
            }}
            onCompleteAndRate={(id) => {
              setRides((prev) =>
                prev.map((r) => (r.id === id ? { ...r, status: 'Completed' } : r))
              );
              setTrackingRide(null);
              showToast('Thank you for rating your ride!');
            }}
          />
        ) : confirmBookingData ? (
          <BookingConfirmationView
            vehicle={confirmBookingData.vehicle}
            seats={confirmBookingData.seats}
            pickup={pickup}
            drop={drop}
            pickupType={selectedPickupType}
            walletBalance={walletBalance}
            onBack={() => setConfirmBookingData(null)}
            onConfirmBooking={handleConfirmBooking}
          />
        ) : detailVehicle ? (
          <VehicleDetailsView
            vehicle={detailVehicle}
            pickupType={selectedPickupType}
            onBack={() => setDetailVehicle(null)}
            onProceedToBook={(seats) =>
              setConfirmBookingData({ vehicle: detailVehicle, seats })
            }
          />
        ) : mode === 'customer' ? (
          <>
            {customerTab === 'home' && (
              <CustomerHomeScreen
                pickup={pickup}
                drop={drop}
                onChangePickup={setPickup}
                onChangeDrop={setDrop}
                onSwapLocations={handleSwapLocations}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                selectedPickupType={selectedPickupType}
                onSelectPickupType={setSelectedPickupType}
                vehicles={vehicles}
                onFindVehicles={() => setCustomerTab('find-ride')}
                onBookVehicle={(v) => setDetailVehicle(v)}
                onOpenOffers={() => setSubpage('offers')}
              />
            )}
            {customerTab === 'find-ride' && (
              <FindRideScreen
                pickup={pickup}
                drop={drop}
                onChangePickup={setPickup}
                onChangeDrop={setDrop}
                onSwapLocations={handleSwapLocations}
                vehicles={vehicles}
                initialCategory={selectedCategory}
                onBookVehicle={(v) => setDetailVehicle(v)}
                onViewDetails={(v) => setDetailVehicle(v)}
              />
            )}
            {customerTab === 'my-rides' && (
              <MyRidesScreen
                rides={rides}
                onTrackRide={(r) => setTrackingRide(r)}
                onViewRideDetails={(r) => setTrackingRide(r)}
                onBookAgain={(r) => {
                  const v = vehicles.find((x) => x.category === r.category) || vehicles[0];
                  setDetailVehicle(v);
                }}
              />
            )}
            {customerTab === 'wallet' && (
              <WalletScreen
                balance={walletBalance}
                totalAdded={totalAdded}
                ridePayments={ridePayments}
                transactions={transactions}
                onAddMoney={handleAddMoney}
              />
            )}
            {customerTab === 'account' && (
              <CustomerAccountScreen
                user={user}
                onEditProfile={() => setSubpage('edit-profile')}
                onNavigateSubpage={(p) => {
                  if (p === 'my-rides') setCustomerTab('my-rides');
                  else if (p === 'wallet') setCustomerTab('wallet');
                  else setSubpage(p);
                }}
                onSwitchToDriver={() => {
                  setMode('driver');
                  setDriverTab('home');
                }}
                onLogout={() => setAuthStage('role-select')}
              />
            )}
          </>
        ) : (
          <>
            {driverTab === 'home' && (
              <DriverHomeScreen
                isOnline={driverOnline}
                onToggleOnline={(val) => {
                  setDriverOnline(val);
                  showToast(val ? 'You are now Online' : 'You are now Offline');
                }}
                activeRoute={activeRoute}
                onUpdateRoute={(from, to, vehicle, seats) => {
                  setActiveRoute({ from, to, vehicle, seats, status: 'Active' });
                  showToast('Route published! Matching requests...');
                }}
                requests={driverRequests}
                onAcceptRequest={handleAcceptDriverRequest}
                onRejectRequest={handleRejectDriverRequest}
                onViewAllRequests={() => setDriverTab('requests')}
                onOpenActiveTrip={() => setSubpage('active-trip')}
              />
            )}
            {driverTab === 'requests' && (
              <DriverRequestsScreen
                requests={driverRequests}
                activeRoute={activeRoute}
                onAcceptRequest={handleAcceptDriverRequest}
                onRejectRequest={handleRejectDriverRequest}
                onViewRoute={() => setDriverTab('my-route')}
              />
            )}
            {driverTab === 'my-route' && (
              <DriverMyRouteScreen
                activeRoute={activeRoute}
                onPublishRoute={(from, to, vehicle, seats) => {
                  setActiveRoute({ from, to, vehicle, seats, status: 'Active' });
                  showToast('New route published!');
                }}
                onPauseToggle={() =>
                  setActiveRoute((ar) => ({
                    ...ar,
                    status: ar.status === 'Active' ? 'Paused' : 'Active',
                  }))
                }
                onEndRoute={() => {
                  setActiveRoute((ar) => ({ ...ar, status: 'Ended' }));
                  showToast('Route ended.');
                }}
              />
            )}
            {driverTab === 'earnings' && (
              <DriverEarningsScreen
                availableBalance={driverBalance}
                onWithdraw={(amt) => {
                  setDriverBalance((b) => Math.max(0, b - amt));
                  showToast(`Withdrawal request of ₹${amt} submitted!`);
                }}
                onOpenWithdrawalHistory={() => setSubpage('withdrawal-history')}
                onOpenTransactions={() => setSubpage('trip-history')}
              />
            )}
            {driverTab === 'account' && (
              <DriverAccountScreen
                onEditProfile={() => setSubpage('edit-profile')}
                onManageVehicle={() => setSubpage('manage-vehicle')}
                onNavigateSubpage={(p) => setSubpage(p)}
                onSwitchToCustomer={() => {
                  setMode('customer');
                  setCustomerTab('home');
                }}
                onLogout={() => setAuthStage('role-select')}
              />
            )}
          </>
        )}
      </AppShell>
    );
  };

  return (
    <div className="app-viewport-wrapper">
      {/* Desktop Switcher Bar (hidden automatically on mobile devices) */}
      <div className="desktop-mode-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              background: '#7029C9',
              color: '#FFFFFF',
              fontWeight: 900,
              fontSize: 13,
              padding: '5px 12px',
              borderRadius: 99,
            }}
          >
            GoShare Platform
          </span>
          {authStage !== 'authenticated' && platformView === 'mobile' && (
            <button
              onClick={() => setAuthStage('authenticated')}
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: '#7029C9',
                textDecoration: 'underline',
              }}
            >
              Skip to Dashboard
            </button>
          )}
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { id: 'mobile' as const, label: 'Mobile App', icon: <Smartphone size={14} /> },
            { id: 'website' as const, label: 'Website', icon: <Globe size={14} /> },
            { id: 'admin' as const, label: 'Admin Panel', icon: <Shield size={14} /> },
          ].map((v) => (
            <button
              key={v.id}
              onClick={() => setPlatformView(v.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 13px',
                borderRadius: 999,
                fontSize: 12.5,
                fontWeight: 700,
                background: platformView === v.id ? '#7029C9' : '#FFFFFF',
                color: platformView === v.id ? '#FFFFFF' : '#1A1329',
                border: '1px solid #DFD4F2',
              }}
            >
              {v.icon}
              <span>{v.label}</span>
            </button>
          ))}
        </div>
      </div>

      {platformView === 'mobile' ? (
        <div className="mobile-frame framed">
          {renderMobileContent()}
          {toast && (
            <div
              style={{
                position: 'absolute',
                bottom: 80,
                left: 16,
                right: 16,
                background: '#1A1329',
                color: '#FFFFFF',
                padding: '10px 14px',
                borderRadius: 12,
                fontSize: 13,
                fontWeight: 700,
                textAlign: 'center',
                zIndex: 80,
                boxShadow: '0 8px 20px rgba(0,0,0,0.25)',
              }}
            >
              {toast}
            </div>
          )}
        </div>
      ) : platformView === 'admin' ? (
        <AdminPanelView onBackToMobile={() => setPlatformView('mobile')} />
      ) : (
        <ResponsiveWebsiteView onLaunchApp={() => setPlatformView('mobile')} />
      )}
    </div>
  );
}

export default App;
