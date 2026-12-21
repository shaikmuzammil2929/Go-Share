import React from 'react';
import {
  MapPin,
  ChevronDown,
  Bell,
  User,
  Home,
  CalendarDays,
  Search,
  Wallet,
  Route,
  BarChart3,
  LifeBuoy,
} from 'lucide-react';
import { GoShareLogo } from './Graphics';
import { CITIES } from '../data/mockData';

export type CustomerTab = 'home' | 'my-rides' | 'find-ride' | 'wallet' | 'account';
export type DriverTab = 'home' | 'requests' | 'my-route' | 'earnings' | 'account';

interface AppShellProps {
  mode: 'customer' | 'driver';
  onSwitchMode: (mode: 'customer' | 'driver') => void;
  city: string;
  onChangeCity: (city: string) => void;
  unreadNotifications: number;
  onOpenNotifications: () => void;
  activeCustomerTab: CustomerTab;
  onSelectCustomerTab: (tab: CustomerTab) => void;
  activeDriverTab: DriverTab;
  onSelectDriverTab: (tab: DriverTab) => void;
  hideBottomNav?: boolean;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  mode,
  onSwitchMode,
  city,
  onChangeCity,
  unreadNotifications,
  onOpenNotifications,
  activeCustomerTab,
  onSelectCustomerTab,
  activeDriverTab,
  onSelectDriverTab,
  hideBottomNav = false,
  children,
}) => {
  const [cityOpen, setCityOpen] = React.useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Persistent Purple Header */}
      <header className="gs-header">
        <div className="gs-header-top">
          <div
            onClick={() =>
              mode === 'customer' ? onSelectCustomerTab('home') : onSelectDriverTab('home')
            }
            style={{ cursor: 'pointer' }}
          >
            <GoShareLogo size="sm" />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative' }}>
            <button
              className="gs-city-btn"
              onClick={() => setCityOpen((v) => !v)}
              aria-label="Select City"
            >
              <MapPin size={14} />
              <span>{city}</span>
              <ChevronDown size={14} />
            </button>

            {cityOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 38,
                  right: 38,
                  background: '#FFFFFF',
                  color: '#1A1329',
                  borderRadius: 12,
                  boxShadow: '0 10px 28px rgba(34, 15, 68, 0.24)',
                  padding: 6,
                  minWidth: 140,
                  zIndex: 60,
                  border: '1px solid #EAE2F7',
                }}
              >
                {CITIES.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      onChangeCity(c);
                      setCityOpen(false);
                    }}
                    style={{
                      display: 'block',
                      width: '100%',
                      textAlign: 'left',
                      padding: '8px 10px',
                      borderRadius: 8,
                      fontSize: 13,
                      fontWeight: c === city ? 700 : 500,
                      background: c === city ? '#F4EEFC' : 'transparent',
                      color: c === city ? '#7029C9' : '#1A1329',
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}

            <button
              className="gs-bell-btn"
              onClick={onOpenNotifications}
              aria-label="Notifications"
            >
              <Bell size={18} />
              {unreadNotifications > 0 && <span className="gs-bell-dot" />}
            </button>
          </div>
        </div>
      </header>

      {/* Overlapping Customer / Driver Mode Toggle Pill */}
      <div className="mode-switch-wrap">
        <button
          className={`mode-switch-btn ${mode === 'customer' ? 'active' : ''}`}
          onClick={() => onSwitchMode('customer')}
        >
          <User size={16} strokeWidth={2.4} />
          <span>Customer</span>
        </button>
        <button
          className={`mode-switch-btn ${mode === 'driver' ? 'active' : ''}`}
          onClick={() => onSwitchMode('driver')}
        >
          <LifeBuoy size={16} strokeWidth={2.3} />
          <span>Driver</span>
        </button>
      </div>

      {/* Main Scrollable Content */}
      <div className="scroll-area">{children}</div>

      {/* Persistent Bottom Navigation */}
      {!hideBottomNav &&
        (mode === 'customer' ? (
          <nav className="gs-bottom-nav" aria-label="Customer Navigation">
            <button
              className={`gs-nav-item ${activeCustomerTab === 'home' ? 'active' : ''}`}
              onClick={() => onSelectCustomerTab('home')}
            >
              <Home size={20} strokeWidth={activeCustomerTab === 'home' ? 2.5 : 2} />
              <span>Home</span>
            </button>

            <button
              className={`gs-nav-item ${activeCustomerTab === 'my-rides' ? 'active' : ''}`}
              onClick={() => onSelectCustomerTab('my-rides')}
            >
              <CalendarDays size={20} strokeWidth={activeCustomerTab === 'my-rides' ? 2.5 : 2} />
              <span>My Rides</span>
            </button>

            <button
              className={`gs-nav-center-wrap ${activeCustomerTab === 'find-ride' ? 'active' : ''}`}
              onClick={() => onSelectCustomerTab('find-ride')}
            >
              <div className="gs-nav-center-circle">
                <Search size={24} strokeWidth={2.5} />
              </div>
              <span className="gs-nav-center-label">Find Ride</span>
            </button>

            <button
              className={`gs-nav-item ${activeCustomerTab === 'wallet' ? 'active' : ''}`}
              onClick={() => onSelectCustomerTab('wallet')}
            >
              <Wallet size={20} strokeWidth={activeCustomerTab === 'wallet' ? 2.5 : 2} />
              <span>Wallet</span>
            </button>

            <button
              className={`gs-nav-item ${activeCustomerTab === 'account' ? 'active' : ''}`}
              onClick={() => onSelectCustomerTab('account')}
            >
              <User size={20} strokeWidth={activeCustomerTab === 'account' ? 2.5 : 2} />
              <span>Account</span>
            </button>
          </nav>
        ) : (
          <nav className="gs-bottom-nav" aria-label="Driver Navigation">
            <button
              className={`gs-nav-item ${activeDriverTab === 'home' ? 'active' : ''}`}
              onClick={() => onSelectDriverTab('home')}
            >
              <Home size={20} strokeWidth={activeDriverTab === 'home' ? 2.5 : 2} />
              <span>Home</span>
            </button>

            <button
              className={`gs-nav-item ${activeDriverTab === 'requests' ? 'active' : ''}`}
              onClick={() => onSelectDriverTab('requests')}
            >
              <CalendarDays size={20} strokeWidth={activeDriverTab === 'requests' ? 2.5 : 2} />
              <span>Requests</span>
            </button>

            <button
              className={`gs-nav-center-wrap ${activeDriverTab === 'my-route' ? 'active' : ''}`}
              onClick={() => onSelectDriverTab('my-route')}
            >
              <div className="gs-nav-center-circle">
                <Route size={24} strokeWidth={2.4} />
              </div>
              <span className="gs-nav-center-label">My Route</span>
            </button>

            <button
              className={`gs-nav-item ${activeDriverTab === 'earnings' ? 'active' : ''}`}
              onClick={() => onSelectDriverTab('earnings')}
            >
              <BarChart3 size={20} strokeWidth={activeDriverTab === 'earnings' ? 2.5 : 2} />
              <span>Earnings</span>
            </button>

            <button
              className={`gs-nav-item ${activeDriverTab === 'account' ? 'active' : ''}`}
              onClick={() => onSelectDriverTab('account')}
            >
              <User size={20} strokeWidth={activeDriverTab === 'account' ? 2.5 : 2} />
              <span>Account</span>
            </button>
          </nav>
        ))}
    </div>
  );
};
