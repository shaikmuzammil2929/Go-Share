import React from 'react';
import {
  LayoutDashboard,
  Users,
  Car,
  Route,
  CalendarCheck,
  Wallet,
  TicketPercent,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from 'lucide-react';
import { GoShareLogo, VehicleIllustration } from '../components/Graphics';
import { COUPONS, INITIAL_VEHICLES } from '../data/mockData';

export const AdminPanelView: React.FC<{ onBackToMobile: () => void }> = ({ onBackToMobile }) => {
  const [section, setSection] = React.useState<'dashboard' | 'drivers' | 'fares' | 'coupons' | 'withdrawals'>('dashboard');
  const [driverApps, setDriverApps] = React.useState([
    { id: 'D-1025', name: 'Karthik Reddy', vehicle: 'Auto • TS 09 XY 1122', status: 'Pending' },
    { id: 'D-1026', name: 'Mahesh Babu', vehicle: 'Car • TS 08 CD 4490', status: 'Pending' },
    { id: 'D-1024', name: 'Ravi Kumar', vehicle: 'Auto • TS 09 XX 4821', status: 'Approved' },
  ]);

  return (
    <div
      style={{
        width: '100%',
        maxWidth: 1180,
        margin: '0 auto 24px',
        background: '#FFFFFF',
        borderRadius: 20,
        border: '1px solid #DFD4F2',
        overflow: 'hidden',
        boxShadow: '0 12px 36px rgba(45, 19, 92, 0.12)',
      }}
    >
      <div
        style={{
          background: 'linear-gradient(135deg, #4B1593 0%, #7029C9 100%)',
          color: '#FFFFFF',
          padding: '14px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <GoShareLogo size="sm" />
          <span
            style={{
              background: 'rgba(255,255,255,0.18)',
              padding: '4px 10px',
              borderRadius: 99,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            Centralized Admin Panel
          </span>
        </div>
        <button
          className="gs-btn-green"
          style={{ padding: '8px 14px', fontSize: 13 }}
          onClick={onBackToMobile}
        >
          Back to Mobile App
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '210px 1fr', minHeight: 540 }}>
        {/* Sidebar */}
        <div style={{ background: '#FAF8FE', borderRight: '1px solid #EAE2F7', padding: 12 }}>
          {[
            { id: 'dashboard' as const, label: 'Dashboard', icon: <LayoutDashboard size={16} /> },
            { id: 'drivers' as const, label: 'Driver Approvals', icon: <Users size={16} /> },
            { id: 'fares' as const, label: 'Fares & Commission', icon: <Car size={16} /> },
            { id: 'coupons' as const, label: 'Coupons & Banners', icon: <TicketPercent size={16} /> },
            { id: 'withdrawals' as const, label: 'Withdrawals', icon: <Wallet size={16} /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setSection(item.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                padding: '10px 12px',
                borderRadius: 10,
                marginBottom: 4,
                fontSize: 13.5,
                fontWeight: section === item.id ? 800 : 600,
                background: section === item.id ? '#7029C9' : 'transparent',
                color: section === item.id ? '#FFFFFF' : '#1A1329',
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Main Panel */}
        <div style={{ padding: 20 }}>
          {section === 'dashboard' && (
            <>
              <h2 style={{ fontSize: 20, fontWeight: 900, marginBottom: 14 }}>
                Platform Overview
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                  gap: 12,
                  marginBottom: 18,
                }}
              >
                {[
                  ['Total Customers', '12,480', '#7029C9'],
                  ['Approved Drivers', '1,840', '#16B83E'],
                  ['Active Routes', '342', '#7029C9'],
                  ['Today’s Bookings', '1,294', '#16B83E'],
                  ['Booking Revenue', '₹1,84,500', '#7029C9'],
                  ['Platform Commission (15%)', '₹27,675', '#16B83E'],
                ].map(([label, val, col]) => (
                  <div key={label} className="gs-card" style={{ padding: 14 }}>
                    <div style={{ fontSize: 12, color: '#6E6680', fontWeight: 600 }}>{label}</div>
                    <div style={{ fontSize: 22, fontWeight: 900, color: col, marginTop: 4 }}>
                      {val}
                    </div>
                  </div>
                ))}
              </div>
              <div className="gs-card" style={{ padding: 14 }}>
                <div style={{ fontSize: 14.5, fontWeight: 800, marginBottom: 8 }}>
                  Live Route & Vehicle Categories
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  {INITIAL_VEHICLES.map((v) => (
                    <div
                      key={v.id}
                      style={{
                        flex: '1 1 200px',
                        padding: 10,
                        borderRadius: 12,
                        background: '#FAF8FE',
                        border: '1px solid #EAE2F7',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <VehicleIllustration category={v.category} width={54} height={38} />
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 800 }}>{v.categoryLabel}</div>
                        <div style={{ fontSize: 11.5, color: '#5D5470' }}>
                          {v.from} → {v.to} • ₹{v.fare}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {section === 'drivers' && (
            <>
              <h2 style={{ fontSize: 20, fontWeight: 900, marginBottom: 14 }}>
                Driver Onboarding & Approvals
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {driverApps.map((d) => (
                  <div
                    key={d.id}
                    className="gs-card"
                    style={{
                      padding: 12,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 14.5, fontWeight: 800 }}>
                        {d.name} <span style={{ color: '#7029C9' }}>({d.id})</span>
                      </div>
                      <div style={{ fontSize: 12.5, color: '#5D5470' }}>{d.vehicle}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: 99,
                          fontSize: 12,
                          fontWeight: 700,
                          background: d.status === 'Approved' ? '#EAF9EE' : '#F4EEFC',
                          color: d.status === 'Approved' ? '#119831' : '#7029C9',
                        }}
                      >
                        {d.status}
                      </span>
                      {d.status === 'Pending' && (
                        <>
                          <button
                            className="gs-btn-green"
                            style={{ padding: '6px 12px', fontSize: 12 }}
                            onClick={() =>
                              setDriverApps((prev) =>
                                prev.map((x) => (x.id === d.id ? { ...x, status: 'Approved' } : x))
                              )
                            }
                          >
                            <CheckCircle2 size={14} /> Approve
                          </button>
                          <button
                            className="gs-btn-purple-outline"
                            style={{ padding: '6px 12px', fontSize: 12 }}
                            onClick={() =>
                              setDriverApps((prev) =>
                                prev.map((x) => (x.id === d.id ? { ...x, status: 'Rejected' } : x))
                              )
                            }
                          >
                            <XCircle size={14} /> Reject
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {section === 'fares' && (
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 900, marginBottom: 14 }}>
                Fare & Commission Configuration
              </h2>
              <div className="gs-card" style={{ padding: 14 }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 10 }}>
                  Platform Commission: <strong>15%</strong> • Driver Net Share: <strong>85%</strong>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '1px solid #EAE2F7' }}>
                      <th style={{ padding: 8 }}>Category</th>
                      <th style={{ padding: 8 }}>Base Fare</th>
                      <th style={{ padding: 8 }}>Per km</th>
                      <th style={{ padding: 8 }}>House Pickup</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Bike', '₹30', '₹5/km', '+₹15'],
                      ['Auto', '₹40', '₹8/km', '+₹25'],
                      ['Car', '₹60', '₹12/km', '+₹35'],
                      ['Mini Truck', '₹200', '₹22/km', '+₹50'],
                    ].map((row) => (
                      <tr key={row[0]} style={{ borderBottom: '1px solid #F4EEFC' }}>
                        {row.map((cell) => (
                          <td key={cell} style={{ padding: 8, fontWeight: 600 }}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {section === 'coupons' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <h2 style={{ fontSize: 20, fontWeight: 900, marginBottom: 6 }}>Active Coupons</h2>
              {COUPONS.map((c) => (
                <div key={c.code} className="gs-card" style={{ padding: 12 }}>
                  <strong>{c.code}</strong> — {c.title} (Min ₹{c.minBooking}, Expiry {c.expiry})
                </div>
              ))}
            </div>
          )}

          {section === 'withdrawals' && (
            <div className="gs-card" style={{ padding: 14 }}>
              <h2 style={{ fontSize: 20, fontWeight: 900, marginBottom: 10 }}>
                Driver Settlement Requests
              </h2>
              <div style={{ fontSize: 13.5, color: '#334155' }}>
                Ravi Kumar (GS-D-1024) • Requested: <strong>₹1,500</strong> • HDFC Bank •••• 3910 —{' '}
                <span style={{ color: '#16B83E', fontWeight: 800 }}>Ready to Settle</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const ResponsiveWebsiteView: React.FC<{ onLaunchApp: () => void }> = ({ onLaunchApp }) => (
  <div
    style={{
      width: '100%',
      maxWidth: 1180,
      margin: '0 auto 24px',
      background: '#FFFFFF',
      borderRadius: 20,
      overflow: 'hidden',
      boxShadow: '0 12px 36px rgba(45, 19, 92, 0.12)',
    }}
  >
    <div
      style={{
        background: 'linear-gradient(135deg, #4B1593 0%, #7029C9 100%)',
        color: '#FFFFFF',
        padding: '20px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 12,
      }}
    >
      <GoShareLogo size="md" />
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <span style={{ fontSize: 14, fontWeight: 600 }}>How It Works</span>
        <span style={{ fontSize: 14, fontWeight: 600 }}>Vehicles</span>
        <span style={{ fontSize: 14, fontWeight: 600 }}>Offers</span>
        <button className="gs-btn-green" style={{ padding: '9px 16px', fontSize: 13.5 }} onClick={onLaunchApp}>
          Open Mobile App <ArrowRight size={15} />
        </button>
      </div>
    </div>

    <div style={{ padding: 28 }}>
      <h1 style={{ fontSize: 32, fontWeight: 900, color: '#241142' }}>
        Share the Route. <span style={{ color: '#16B83E' }}>Save the Ride.</span>
      </h1>
      <p style={{ fontSize: 15, color: '#5D5470', marginTop: 8, maxWidth: 680 }}>
        GoShare connects customers with verified drivers travelling along the same route across
        Bike, Auto, Car, and Mini Truck categories.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: 14,
          marginTop: 22,
        }}
      >
        {INITIAL_VEHICLES.map((v) => (
          <div key={v.id} className="gs-card" style={{ padding: 14 }}>
            <VehicleIllustration category={v.category} width={96} height={64} />
            <div style={{ fontSize: 16, fontWeight: 800, marginTop: 8 }}>{v.categoryLabel}</div>
            <div style={{ fontSize: 12.5, color: '#5D5470', marginTop: 2 }}>{v.model}</div>
            <div style={{ fontSize: 15, fontWeight: 900, color: '#7029C9', marginTop: 6 }}>
              From ₹{v.fare}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
