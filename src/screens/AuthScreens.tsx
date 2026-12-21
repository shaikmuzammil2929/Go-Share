import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Armchair,
  Disc,
  CheckCircle2,
} from 'lucide-react';
import { GoShareLogo, SkylineVehiclesBanner } from '../components/Graphics';

export const GoShareWaveHeader: React.FC<{
  title?: string;
  onBack?: () => void;
  showFullHero?: boolean;
}> = ({ title, onBack, showFullHero = true }) => (
  <header
    style={{
      position: 'relative',
      width: '100%',
      flexShrink: 0,
      overflow: 'hidden',
      background: 'linear-gradient(155deg, #5800AE 0%, #7300CE 55%, #2B0057 100%)',
      color: '#FFFFFF',
    }}
  >
    {/* Subtle angled purple band */}
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: -64,
        left: -64,
        width: 380,
        height: 190,
        transform: 'rotate(-12deg)',
        background: 'rgba(255,255,255,0.08)',
        pointerEvents: 'none',
      }}
    />

    <div
      style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 14,
        paddingBottom: 2,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <svg viewBox="0 0 180 95" style={{ height: 42, width: 76 }} fill="none">
          <path d="M22 78C38 56 72 44 114 40L106 49C74 52 50 61 36 78H22Z" fill="#FFFFFF" />
          <path d="M48 80C64 62 90 53 124 50L117 58C92 61 73 68 61 80H48Z" fill="#7CE82B" />
          <path
            d="M128 12C113 12 101 24 101 39C101 58 128 82 128 82C128 82 155 58 155 39C155 24 143 12 128 12ZM128 49C122 49 117 44 117 38C117 32 122 27 128 27C134 27 139 32 139 38C139 44 134 49 128 49Z"
            fill="#7CE82B"
          />
          <path d="M148 34L167 36L152 46L148 34Z" fill="#7CE82B" />
        </svg>
        <div style={{ lineHeight: 1 }}>
          <div style={{ fontSize: 28, fontWeight: 900, fontStyle: 'italic', letterSpacing: '-0.02em' }}>
            Go<span style={{ color: '#7CE82B' }}>Share</span>
          </div>
          <div style={{ marginTop: 2, fontSize: 10.5, fontWeight: 600, color: 'rgba(255,255,255,0.95)' }}>
            Shared Vehicle Ride Platform
          </div>
        </div>
      </div>

      {title && (
        <div
          style={{
            marginTop: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            fontSize: 17,
            fontWeight: 700,
          }}
        >
          {onBack && (
            <button
              onClick={onBack}
              style={{ color: '#FFFFFF', display: 'flex', alignItems: 'center', padding: 4 }}
              aria-label="Back to role selection"
            >
              <ArrowLeft size={20} strokeWidth={2.5} />
            </button>
          )}
          <span style={{ opacity: 0.5 }}>|</span>
          <span>{title}</span>
        </div>
      )}
    </div>

    {showFullHero && <SkylineVehiclesBanner compact />}

    {/* Curved Lime Green Ribbon + White Wave */}
    <svg
      viewBox="0 0 1440 120"
      style={{
        position: 'relative',
        zIndex: 20,
        marginTop: -24,
        display: 'block',
        width: '100%',
        height: 38,
      }}
      preserveAspectRatio="none"
    >
      <path d="M0,42 Q360,118 720,66 T1440,20 L1440,120 L0,120 Z" fill="#6CE51B" />
      <path d="M0,62 Q360,130 720,82 T1440,42 L1440,120 L0,120 Z" fill="#FFFFFF" />
    </svg>
  </header>
);

export const SplashScreen: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [exiting, setExiting] = React.useState(false);

  React.useEffect(() => {
    const fadeTimer = setTimeout(() => setExiting(true), 1750);
    const doneTimer = setTimeout(() => onDone(), 2050);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div
      onClick={onDone}
      role="status"
      aria-label="GoShare loading screen"
      style={{
        height: '100%',
        width: '100%',
        background: 'linear-gradient(165deg, #5E00B8 0%, #7300D6 38%, #47008A 72%, #2B0057 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        userSelect: 'none',
        opacity: exiting ? 0.15 : 1,
        transition: 'opacity 0.28s ease',
      }}
    >
      {/* Subtle angled purple bands matching reference */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: -96,
          left: -96,
          height: '52%',
          width: '130%',
          transform: 'rotate(-12deg)',
          background: 'rgba(255,255,255,0.09)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: -112,
          right: -80,
          height: '44%',
          width: '135%',
          transform: 'rotate(-12deg)',
          background: 'rgba(0,0,0,0.18)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Branding Section */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '44px 24px 0',
          textAlign: 'center',
        }}
      >
        <svg
          viewBox="0 0 180 95"
          style={{
            width: 140,
            height: 76,
            marginBottom: 6,
            filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.28))',
          }}
          fill="none"
        >
          <path
            d="M22 78C38 56 72 44 114 40L106 49C74 52 50 61 36 78H22Z"
            fill="#FFFFFF"
          />
          <path
            d="M48 80C64 62 90 53 124 50L117 58C92 61 73 68 61 80H48Z"
            fill="#7CE82B"
          />
          <path
            d="M128 12C113 12 101 24 101 39C101 58 128 82 128 82C128 82 155 58 155 39C155 24 143 12 128 12ZM128 49C122 49 117 44 117 38C117 32 122 27 128 27C134 27 139 32 139 38C139 44 134 49 128 49Z"
            fill="#7CE82B"
          />
          <path d="M148 34L167 36L152 46L148 34Z" fill="#7CE82B" />
        </svg>

        <h1
          style={{
            fontSize: 48,
            fontWeight: 900,
            fontStyle: 'italic',
            letterSpacing: '-0.03em',
            color: '#FFFFFF',
            lineHeight: 1,
            textShadow: '0 4px 12px rgba(0,0,0,0.35)',
          }}
        >
          Go<span style={{ color: '#7CE82B' }}>Share</span>
        </h1>

        <p
          style={{
            marginTop: 6,
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: '0.02em',
            color: 'rgba(255,255,255,0.95)',
          }}
        >
          Shared Vehicle Ride Platform
        </p>

        {/* Curved Lime Underline */}
        <svg viewBox="0 0 320 18" style={{ marginTop: 10, height: 14, width: 270, maxWidth: '100%' }} fill="none">
          <path d="M6 14C96 3 224 3 314 14C224 8 96 8 6 14Z" fill="#7CE82B" />
        </svg>

        <p
          style={{
            marginTop: 10,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: '-0.01em',
            color: '#FFFFFF',
            textShadow: '0 2px 8px rgba(0,0,0,0.35)',
          }}
        >
          Share the Route.{' '}
          <span style={{ fontStyle: 'italic', color: '#7CE82B' }}>Save the Ride.</span>
        </p>
      </div>

      {/* Skyline + Vehicles Artwork + Dots */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div style={{ position: 'relative', width: '100%' }}>
          <img
            src="/images/goshare-splash-bg.png"
            alt="Hyderabad skyline with Charminar, Buddha statue, and GoShare vehicles"
            style={{
              maxHeight: '44dvh',
              width: '100%',
              objectFit: 'contain',
              objectPosition: 'bottom',
              display: 'block',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '0 0 auto 0',
              height: 48,
              background: 'linear-gradient(to bottom, #5300A8, transparent)',
              pointerEvents: 'none',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 'auto 0 0 0',
              height: 28,
              background: 'linear-gradient(to top, #2B0057, transparent)',
              pointerEvents: 'none',
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8, marginBottom: 26 }}>
          {[0, 1, 2].map((idx) => (
            <span
              key={idx}
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background:
                  idx === 1 ? '#7CE82B' : idx === 0 ? '#FFFFFF' : 'rgba(255,255,255,0.45)',
                transform: idx === 1 ? 'scale(1.1)' : 'none',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const RoleSelectScreen: React.FC<{
  onSelectRole: (role: 'passenger' | 'driver') => void;
  onOpenDoc: (doc: 'terms' | 'privacy') => void;
}> = ({ onSelectRole, onOpenDoc }) => {
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#FFFFFF',
        overflowY: 'auto',
      }}
    >
      <div>
        <GoShareWaveHeader showFullHero />

        <div style={{ padding: '14px 20px 24px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              marginBottom: 24,
            }}
          >
            <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
            <h1 style={{ fontSize: 26, fontWeight: 800, color: '#2E005B' }}>Login as</h1>
            <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
          </div>

          <button
            onClick={() => onSelectRole('passenger')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 18px',
              borderRadius: 18,
              border: '2px solid #7B1FA2',
              background: '#FFFFFF',
              boxShadow: '0 4px 14px rgba(123, 31, 162, 0.08)',
              marginBottom: 16,
              textAlign: 'left',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  color: '#6A00A8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Armchair size={32} strokeWidth={2.2} />
              </div>
              <div style={{ width: 1, height: 40, background: '#E5E7EB' }} />
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#2E005B' }}>Passenger</div>
                <div style={{ fontSize: 12.5, color: '#6B7280', fontWeight: 500 }}>
                  Find and book a ride
                </div>
              </div>
            </div>
            <ArrowRight size={20} color="#7B1FA2" strokeWidth={2.5} />
          </button>

          <button
            onClick={() => onSelectRole('driver')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 18px',
              borderRadius: 18,
              border: '2px solid #22C55E',
              background: '#FFFFFF',
              boxShadow: '0 4px 14px rgba(34, 197, 94, 0.08)',
              textAlign: 'left',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  color: '#16A34A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Disc size={32} strokeWidth={2.2} />
              </div>
              <div style={{ width: 1, height: 40, background: '#E5E7EB' }} />
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#2E005B' }}>Driver</div>
                <div style={{ fontSize: 12.5, color: '#6B7280', fontWeight: 500 }}>
                  Share your route and earn
                </div>
              </div>
            </div>
            <ArrowRight size={20} color="#16A34A" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <p style={{ textAlign: 'center', fontSize: 11.5, color: '#6B7280', padding: '0 24px 22px', lineHeight: 1.5 }}>
        By continuing, you agree to our{' '}
        <button
          onClick={() => onOpenDoc('terms')}
          style={{ color: '#5E00A3', fontWeight: 700, textDecoration: 'underline' }}
        >
          Terms of Service
        </button>{' '}
        and{' '}
        <button
          onClick={() => onOpenDoc('privacy')}
          style={{ color: '#5E00A3', fontWeight: 700, textDecoration: 'underline' }}
        >
          Privacy Policy
        </button>
        .
      </p>
    </div>
  );
};

export const LoginScreen: React.FC<{
  role: 'passenger' | 'driver';
  onBack: () => void;
  onLoginSuccess: (email: string) => void;
  onOpenDoc: (doc: 'terms' | 'privacy') => void;
}> = ({ role, onBack, onLoginSuccess, onOpenDoc }) => {
  const isPassenger = role === 'passenger';

  const config = isPassenger
    ? {
        headerTitle: 'Customer Login',
        roleLabel: 'Customer',
        subtitle: 'Sign in to find and book your ride.',
        emailPlaceholder: 'priya@example.com',
        registerText: 'Create Account',
      }
    : {
        headerTitle: 'Driver Login',
        roleLabel: 'Driver',
        subtitle: 'Sign in to share your route and earn.',
        emailPlaceholder: 'Enter your email address',
        registerText: 'Register as Driver',
      };

  const [email, setEmail] = React.useState(
    isPassenger ? 'priya@example.com' : 'ravi.driver@example.com'
  );
  const [password, setPassword] = React.useState('••••••••');
  const [showPass, setShowPass] = React.useState(false);
  const [isRegisterMode, setIsRegisterMode] = React.useState(false);
  const [otpModal, setOtpModal] = React.useState(false);
  const [otpCode, setOtpCode] = React.useState('4829');
  const [fullName, setFullName] = React.useState(isPassenger ? 'Priya Sharma' : 'Ravi Kumar');
  const [phone, setPhone] = React.useState('+91 98765 43210');

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: '#FFFFFF',
        color: '#240046',
        overflowY: 'auto',
      }}
    >
      <GoShareWaveHeader
        title={
          isRegisterMode
            ? isPassenger
              ? 'Create Account'
              : 'Register as Driver'
            : config.headerTitle
        }
        onBack={onBack}
        showFullHero
      />

      <div style={{ padding: '4px 20px 26px', flex: 1 }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: 30, fontWeight: 900, lineHeight: 1.15, color: '#240046' }}>
            Welcome,{' '}
            <span style={{ color: '#38B000', fontStyle: 'italic' }}>
              {config.roleLabel}!
            </span>
          </h1>
          <p style={{ fontSize: 13.5, fontWeight: 500, color: '#3A2852', marginTop: 4 }}>
            {config.subtitle}
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onLoginSuccess(email.trim() || config.emailPlaceholder);
          }}
          style={{ marginTop: 16 }}
        >
          {isRegisterMode && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#240046', marginBottom: 5 }}>
                  Full Name
                </label>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 12,
                    border: '1.5px solid #6A1B9A',
                    fontSize: 13.5,
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#240046', marginBottom: 5 }}>
                  Mobile Number
                </label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 12,
                    border: '1.5px solid #6A1B9A',
                    fontSize: 13.5,
                  }}
                />
              </div>
            </div>
          )}

          <div style={{ marginBottom: 12 }}>
            <label
              htmlFor={`${role}-email`}
              style={{ display: 'block', fontSize: 13.5, fontWeight: 700, color: '#240046', marginBottom: 6 }}
            >
              Email Address
            </label>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                border: '1.5px solid #6A1B9A',
                borderRadius: 12,
                padding: '11px 14px',
                background: '#FFFFFF',
              }}
            >
              <Mail size={19} color="#6A1B9A" />
              <input
                id={`${role}-email`}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={config.emailPlaceholder}
                style={{ flex: 1, border: 'none', fontSize: 14.5, color: '#240046' }}
              />
            </div>
          </div>

          <div style={{ marginBottom: 6 }}>
            <label
              htmlFor={`${role}-password`}
              style={{ display: 'block', fontSize: 13.5, fontWeight: 700, color: '#240046', marginBottom: 6 }}
            >
              Password
            </label>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                border: '1.5px solid #6A1B9A',
                borderRadius: 12,
                padding: '11px 14px',
                background: '#FFFFFF',
              }}
            >
              <Lock size={19} color="#6A1B9A" />
              <input
                id={`${role}-password`}
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                style={{ flex: 1, border: 'none', fontSize: 14.5, color: '#240046' }}
              />
              <span style={{ width: 1, height: 18, background: '#D1D5DB' }} />
              <button type="button" onClick={() => setShowPass((v) => !v)} aria-label="Toggle password">
                {showPass ? <EyeOff size={19} color="#4A148C" /> : <Eye size={19} color="#4A148C" />}
              </button>
            </div>
          </div>

          <div style={{ textAlign: 'right', marginBottom: 14 }}>
            <button
              type="button"
              onClick={() => setOtpModal(true)}
              style={{ fontSize: 13, fontWeight: 600, color: '#5A00B0', textDecoration: 'underline' }}
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '13px 16px',
              fontSize: 18,
              fontWeight: 800,
              borderRadius: 999,
              background: '#6CE51B',
              color: '#240046',
              boxShadow: '0 4px 12px rgba(108, 229, 27, 0.35)',
            }}
          >
            {isRegisterMode ? 'Save and Continue' : 'Login'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <button
            type="button"
            onClick={() => setOtpModal(true)}
            style={{ fontSize: 13.5, fontWeight: 700, color: '#5A00B0', textDecoration: 'underline' }}
          >
            Login with Email OTP
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '12px 0' }}>
          <div style={{ flex: 1, height: 1, background: '#E9D5FF' }} />
          <span style={{ fontSize: 12, fontWeight: 800, color: '#240046', letterSpacing: '0.05em' }}>
            OR
          </span>
          <div style={{ flex: 1, height: 1, background: '#E9D5FF' }} />
        </div>

        <button
          type="button"
          onClick={() => onLoginSuccess(email)}
          style={{
            width: '100%',
            padding: '11px 16px',
            borderRadius: 999,
            border: '1.5px solid #6A1B9A',
            background: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            fontSize: 15,
            fontWeight: 700,
            color: '#240046',
          }}
        >
          <svg width="19" height="19" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1z"
            />
            <path
              fill="#EA4335"
              d="M12 4.7c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.1 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c1-2.9 3.7-5 6.8-5z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        <p style={{ textAlign: 'center', fontSize: 13.5, fontWeight: 500, color: '#3A2852', marginTop: 14 }}>
          New to GoShare?{' '}
          <button
            type="button"
            onClick={() => setIsRegisterMode((v) => !v)}
            style={{ color: '#5A00B0', fontWeight: 700, textDecoration: 'underline' }}
          >
            {isRegisterMode ? 'Back to Login' : config.registerText}
          </button>
        </p>

        <p style={{ textAlign: 'center', fontSize: 11.5, color: '#6B7280', marginTop: 12, lineHeight: 1.5 }}>
          By continuing, you agree to our{' '}
          <button
            type="button"
            onClick={() => onOpenDoc('terms')}
            style={{ color: '#5A00B0', fontWeight: 600, textDecoration: 'underline' }}
          >
            Terms of Service
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onOpenDoc('privacy')}
            style={{ color: '#5A00B0', fontWeight: 600, textDecoration: 'underline' }}
          >
            Privacy Policy
          </button>
          .
        </p>
      </div>

      {otpModal && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(26, 19, 41, 0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            zIndex: 50,
          }}
        >
          <div className="gs-card" style={{ width: '100%', padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <CheckCircle2 size={20} color="#16B83E" />
              <h3 style={{ fontSize: 17, fontWeight: 800 }}>Verify Email OTP</h3>
            </div>
            <p style={{ fontSize: 13, color: '#5D5470', marginBottom: 14 }}>
              Enter the 4-digit OTP sent to <strong>{email}</strong>
            </p>
            <input
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value)}
              maxLength={4}
              style={{
                width: '100%',
                textAlign: 'center',
                letterSpacing: 12,
                fontSize: 22,
                fontWeight: 800,
                padding: '10px',
                borderRadius: 12,
                border: '1.5px solid #6A1B9A',
                marginBottom: 14,
              }}
            />
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                className="gs-btn-purple-outline"
                style={{ flex: 1, padding: '10px' }}
                onClick={() => setOtpModal(false)}
              >
                Cancel
              </button>
              <button
                className="gs-btn-green"
                style={{ flex: 1, padding: '10px' }}
                onClick={() => {
                  setOtpModal(false);
                  onLoginSuccess(email);
                }}
              >
                Verify & Login
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
