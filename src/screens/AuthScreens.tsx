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
  <div
    style={{
      position: 'relative',
      width: '100%',
      overflow: 'hidden',
      background: 'linear-gradient(155deg, #4A0080 0%, #6D00B8 58%, #2B0054 100%)',
      color: '#FFFFFF',
    }}
  >
    <div
      style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 18,
        paddingBottom: 4,
      }}
    >
      <GoShareLogo size={title ? 'sm' : 'md'} />

      {title && (
        <div
          style={{
            marginTop: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            fontSize: 16,
            fontWeight: 700,
          }}
        >
          {onBack && (
            <button
              onClick={onBack}
              style={{ color: '#FFFFFF', display: 'flex', alignItems: 'center', padding: 4 }}
              aria-label="Go back"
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
        marginTop: -26,
        display: 'block',
        width: '100%',
        height: 42,
      }}
      preserveAspectRatio="none"
    >
      <path d="M0,45 Q360,115 720,65 T1440,25 L1440,120 L0,120 Z" fill="#65E619" />
      <path d="M0,62 Q360,128 720,78 T1440,40 L1440,120 L0,120 Z" fill="#FFFFFF" />
    </svg>
  </div>
);

export const SplashScreen: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [dotIndex, setDotIndex] = React.useState(0);

  React.useEffect(() => {
    const t1 = setTimeout(() => setDotIndex(1), 650);
    const t2 = setTimeout(() => setDotIndex(2), 1300);
    const t3 = setTimeout(() => onDone(), 2100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onDone]);

  return (
    <div
      onClick={onDone}
      style={{
        height: '100%',
        width: '100%',
        background: 'linear-gradient(165deg, #4A0080 0%, #7B1FA2 48%, #310062 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: -90,
          right: -110,
          width: 340,
          height: 340,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168,85,247,0.34), transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ paddingTop: 58, textAlign: 'center', zIndex: 2 }}>
        <div className="splash-logo-anim">
          <GoShareLogo size="lg" stacked />
        </div>

        <svg width="240" height="14" viewBox="0 0 240 14" style={{ margin: '12px auto 8px' }}>
          <path
            d="M10 10 Q120 1 230 10"
            stroke="#65E619"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        <p
          style={{
            fontSize: 20,
            fontWeight: 800,
            fontStyle: 'italic',
            color: '#FFFFFF',
            letterSpacing: '-0.01em',
            padding: '0 16px',
          }}
        >
          Share the Route.{' '}
          <span style={{ color: '#65E619' }}>Save the Ride.</span>
        </p>
      </div>

      <div style={{ zIndex: 2 }}>
        <SkylineVehiclesBanner />

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 10,
            padding: '16px 0 32px',
            background: 'linear-gradient(180deg, rgba(49,0,98,0.65) 0%, #26004D 100%)',
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background:
                  i === dotIndex ? '#65E619' : i === 0 ? '#FFFFFF' : 'rgba(255,255,255,0.4)',
                transition: 'all 0.25s ease',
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

          {/* Passenger Card */}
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

          {/* Driver Card */}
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
  const [email, setEmail] = React.useState(
    role === 'passenger' ? 'priya@example.com' : 'ravi.driver@example.com'
  );
  const [password, setPassword] = React.useState('••••••••');
  const [showPass, setShowPass] = React.useState(false);
  const [isRegisterMode, setIsRegisterMode] = React.useState(false);
  const [otpModal, setOtpModal] = React.useState(false);
  const [otpCode, setOtpCode] = React.useState('4829');
  const [fullName, setFullName] = React.useState(role === 'passenger' ? 'Priya Sharma' : 'Ravi Kumar');
  const [phone, setPhone] = React.useState('+91 98765 43210');

  const isPassenger = role === 'passenger';

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: '#FFFFFF',
        overflowY: 'auto',
      }}
    >
      <GoShareWaveHeader
        title={
          isRegisterMode
            ? isPassenger
              ? 'Create Passenger Account'
              : 'Register as Driver'
            : isPassenger
            ? 'Passenger Login'
            : 'Driver Login'
        }
        onBack={onBack}
        showFullHero
      />

      <div style={{ padding: '6px 20px 24px', flex: 1 }}>
        <h1 style={{ fontSize: 25, fontWeight: 800, color: '#2E005B', textAlign: 'center' }}>
          Welcome,{' '}
          <span style={{ color: '#16A34A', fontStyle: 'italic' }}>
            {isPassenger ? 'Passenger!' : 'Driver!'}
          </span>
        </h1>
        <p style={{ textAlign: 'center', fontSize: 13.5, color: '#6B7280', marginTop: 4, marginBottom: 16 }}>
          {isPassenger
            ? 'Sign in to find and book your ride.'
            : 'Sign in to share your route and earn.'}
        </p>

        {isRegisterMode && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#2E005B', marginBottom: 5 }}>
                Full Name
              </label>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 12,
                  border: '1.5px solid #7B1FA2',
                  fontSize: 13.5,
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#2E005B', marginBottom: 5 }}>
                Mobile Number
              </label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: 12,
                  border: '1.5px solid #7B1FA2',
                  fontSize: 13.5,
                }}
              />
            </div>
          </div>
        )}

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', fontSize: 13.5, fontWeight: 700, color: '#2E005B', marginBottom: 6 }}>
            Email Address
          </label>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              border: '1.5px solid #7B1FA2',
              borderRadius: 12,
              padding: '11px 14px',
              background: '#FFFFFF',
            }}
          >
            <Mail size={18} color="#7B1FA2" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              style={{ flex: 1, border: 'none', fontSize: 14, color: '#1A1329' }}
            />
          </div>
        </div>

        <div style={{ marginBottom: 6 }}>
          <label style={{ display: 'block', fontSize: 13.5, fontWeight: 700, color: '#2E005B', marginBottom: 6 }}>
            Password
          </label>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              border: '1.5px solid #7B1FA2',
              borderRadius: 12,
              padding: '11px 14px',
              background: '#FFFFFF',
            }}
          >
            <Lock size={18} color="#7B1FA2" />
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              style={{ flex: 1, border: 'none', fontSize: 14, color: '#1A1329' }}
            />
            <button onClick={() => setShowPass((v) => !v)} aria-label="Toggle password">
              {showPass ? <EyeOff size={18} color="#6B7280" /> : <Eye size={18} color="#6B7280" />}
            </button>
          </div>
        </div>

        <div style={{ textAlign: 'right', marginBottom: 14 }}>
          <button
            onClick={() => setOtpModal(true)}
            style={{ fontSize: 12.5, fontWeight: 700, color: '#7B1FA2', textDecoration: 'underline' }}
          >
            Forgot Password?
          </button>
        </div>

        <button
          onClick={() => onLoginSuccess(email)}
          style={{
            width: '100%',
            padding: '13px 16px',
            fontSize: 17,
            fontWeight: 800,
            borderRadius: 12,
            background: '#65E619',
            color: '#2E005B',
            boxShadow: '0 6px 16px rgba(101, 230, 25, 0.35)',
          }}
        >
          {isRegisterMode ? 'Save and Continue' : 'Login'}
        </button>

        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <button
            onClick={() => setOtpModal(true)}
            style={{ fontSize: 13.5, fontWeight: 700, color: '#7B1FA2', textDecoration: 'underline' }}
          >
            Login with Email OTP
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '14px 0' }}>
          <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
          <span style={{ fontSize: 12.5, fontWeight: 700, color: '#2E005B' }}>OR</span>
          <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
        </div>

        <button
          onClick={() => onLoginSuccess(email)}
          style={{
            width: '100%',
            padding: '12px 16px',
            borderRadius: 12,
            border: '1.5px solid #7B1FA2',
            background: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            fontSize: 15.5,
            fontWeight: 700,
            color: '#2E005B',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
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

        <p style={{ textAlign: 'center', fontSize: 13.5, color: '#2E005B', marginTop: 14 }}>
          New to GoShare?{' '}
          <button
            onClick={() => setIsRegisterMode((v) => !v)}
            style={{ color: '#7B1FA2', fontWeight: 700, textDecoration: 'underline' }}
          >
            {isRegisterMode
              ? 'Back to Login'
              : isPassenger
              ? 'Create Account'
              : 'Register as Driver'}
          </button>
        </p>

        <p style={{ textAlign: 'center', fontSize: 11.5, color: '#6B7280', marginTop: 14, lineHeight: 1.5 }}>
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
                border: '1.5px solid #7B1FA2',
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
