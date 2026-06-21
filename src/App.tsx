import { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

const TOTAL_LAUNCHES = 10000;

const FUNNEL_CONFIG = [
  { name: "Account Setup",     baseRate: 0.85 },
  { name: "Personal Details",  baseRate: 0.80 },
  { name: "ID Verification",   baseRate: 0.60 },
  { name: "Plan Selection",    baseRate: 0.85 },
  { name: "Active Account",    baseRate: 0.95 },
];

const PLAN_TIERS = [
  { id: "standard", name: "Standard", price: "Free",      badge: "Starter" },
  { id: "premium",  name: "Premium",  price: "$9.99/mo",  badge: "" },
  { id: "metal",    name: "Metal",    price: "$16.99/mo", badge: "" },
];

const COUNTRIES = ["United States", "United Kingdom", "Germany"];

const Icon = ({ children, cls = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16" height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cls}
    aria-hidden="true"
  >
    {children}
  </svg>
);

const MailIcon    = () => <Icon><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></Icon>;
const LockIcon    = () => <Icon><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></Icon>;
const UserIcon    = () => <Icon><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></Icon>;
const CalIcon     = () => <Icon><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></Icon>;
const GlobeIcon   = () => <Icon><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></Icon>;
const UploadIcon  = () => <Icon><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></Icon>;
const CheckIcon   = () => <Icon><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></Icon>;
const ShieldIcon  = () => <Icon><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></Icon>;
const ArrowRight  = () => <Icon><line x1="5" x2="19" y1="12" y2="12"/><polyline points="12 5 19 12 12 19"/></Icon>;
const ArrowLeft   = () => <Icon><line x1="19" x2="5" y1="12" y2="12"/><polyline points="12 19 5 12 12 5"/></Icon>;
const Spinner     = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" className="animate-spin" aria-hidden="true">
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
);

function InputWithIcon({ icon, ...props }) {
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
      <span
        style={{
          position: "absolute",
          left: "12px",
          top: "50%",
          transform: "translateY(-50%)",
          color: "#71717a",
          pointerEvents: "none",
          display: "flex",
          alignItems: "center",
          lineHeight: 0,
        }}
      >
        {icon}
      </span>
      <input
        {...props}
        style={{
          width: "100%",
          paddingLeft: "38px",
          paddingRight: "14px",
          paddingTop: "11px",
          paddingBottom: "11px",
          fontSize: "13px",
          background: "rgba(24,24,27,0.6)",
          border: "1px solid #27272a",
          borderRadius: "12px",
          color: "#e4e4e7",
          outline: "none",
          boxSizing: "border-box",
          transition: "border-color 0.15s",
        }}
        onFocus={e => (e.target.style.borderColor = "#52525b")}
        onBlur={e  => (e.target.style.borderColor = "#27272a")}
      />
    </div>
  );
}

function SelectWithIcon({ icon, children, ...props }) {
  return (
    <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
      <span
        style={{
          position: "absolute",
          left: "12px",
          top: "50%",
          transform: "translateY(-50%)",
          color: "#71717a",
          pointerEvents: "none",
          display: "flex",
          alignItems: "center",
          lineHeight: 0,
          zIndex: 1,
        }}
      >
        {icon}
      </span>
      <select
        {...props}
        style={{
          width: "100%",
          paddingLeft: "38px",
          paddingRight: "14px",
          paddingTop: "11px",
          paddingBottom: "11px",
          fontSize: "13px",
          background: "rgba(24,24,27,0.6)",
          border: "1px solid #27272a",
          borderRadius: "12px",
          color: "#d4d4d8",
          outline: "none",
          appearance: "none",
          boxSizing: "border-box",
          transition: "border-color 0.15s",
          cursor: "pointer",
        }}
        onFocus={e => (e.target.style.borderColor = "#52525b")}
        onBlur={e  => (e.target.style.borderColor = "#27272a")}
      >
        {children}
      </select>
    </div>
  );
}

function StepDots({ current, total }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "6px", marginBottom: "28px" }}>
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          style={{
            width: i + 1 === current ? "20px" : "6px",
            height: "6px",
            borderRadius: "3px",
            background: i + 1 === current ? "#e4e4e7" : "#3f3f46",
            transition: "all 0.25s ease",
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [userForm, setUserForm] = useState({
    email: "",
    password: "",
    fullName: "",
    dob: "",
    country: "United States",
    documentUploaded: false,
    selectedPlan: "premium",
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: "72px",
        paddingBottom: "64px",
        paddingLeft: "16px",
        paddingRight: "16px",
        boxSizing: "border-box",
        background: "#09090b",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        color: "#f4f4f5",
        textAlign: "left",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              border: "1px solid #27272a",
              borderRadius: "12px",
              background: "rgba(24,24,27,0.5)",
              padding: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#e4e4e7",
            }}
          >
            <ShieldIcon />
          </div>
          <span
            style={{
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#71717a",
              textTransform: "uppercase",
            }}
          >
            SIMULATION
          </span>
        </div>
        <div style={{ width: "100%" }}>
          <CustomerFlow userForm={userForm} setUserForm={setUserForm} />
        </div>
      </div>
    </div>
  );
}


function CustomerFlow({ userForm, setUserForm }) {
  const [step, setStep]         = useState(1);
  const [uploading, setUploading] = useState(false);
  const TOTAL_STEPS = 5;

  const handleUpload = () => {
    setUploading(true);
    setTimeout(() => {
      setUserForm(p => ({ ...p, documentUploaded: true }));
      setUploading(false);
    }, 1500);
  };

  const canContinue =
    step !== 3 || userForm.documentUploaded;
  const card = {
    width: "100%",
    background: "rgba(24,24,27,0.35)",
    border: "1px solid rgba(63,63,70,0.7)",
    borderRadius: "20px",
    padding: "32px 28px",
    boxSizing: "border-box",
    backdropFilter: "blur(8px)",
  };

  const heading = {
    fontSize: "18px",
    fontWeight: 600,
    color: "#f4f4f5",
    margin: "0 0 4px",
    letterSpacing: "-0.01em",
    textAlign: "center",
  };

  const sub = {
    fontSize: "12px",
    color: "#71717a",
    margin: "0 0 20px",
    lineHeight: "1.5",
    textAlign: "center",
  };

  return (
    <div style={card}>
      {step < 5 && <StepDots current={step} total={TOTAL_STEPS - 1} />}
      {step === 1 && (
        <div>
          <p style={heading}>Create your account</p>
          <p style={sub}>Enter an email and a secure password to get started.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <InputWithIcon
              icon={<MailIcon />}
              type="email"
              placeholder="name@domain.com"
              value={userForm.email}
              onChange={e => setUserForm({ ...userForm, email: e.target.value })}
            />
            <InputWithIcon
              icon={<LockIcon />}
              type="password"
              placeholder="Password"
              value={userForm.password || ""}
              onChange={e => setUserForm({ ...userForm, password: e.target.value })}
            />
          </div>
        </div>
      )}
      {step === 2 && (
        <div>
          <p style={heading}>Personal profile</p>
          <p style={sub}>Your information is handled under financial compliance laws.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <InputWithIcon
              icon={<UserIcon />}
              type="text"
              placeholder="Full legal name"
              value={userForm.fullName}
              onChange={e => setUserForm({ ...userForm, fullName: e.target.value })}
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <InputWithIcon
                icon={<CalIcon />}
                type="date"
                value={userForm.dob}
                onChange={e => setUserForm({ ...userForm, dob: e.target.value })}
              />
              <SelectWithIcon
                icon={<GlobeIcon />}
                value={userForm.country}
                onChange={e => setUserForm({ ...userForm, country: e.target.value })}
              >
                {COUNTRIES.map(c => (
                  <option key={c} style={{ background: "#18181b" }}>{c}</option>
                ))}
              </SelectWithIcon>
            </div>
          </div>
        </div>
      )}
      {step === 3 && (
        <div>
          <p style={heading}>Verify your identity</p>
          <p style={sub}>Upload a scan of your passport or government-issued ID.</p>

          {!userForm.documentUploaded ? (
            <div
              style={{
                border: "1px dashed #3f3f46",
                borderRadius: "14px",
                padding: "32px 16px",
                background: "rgba(24,24,27,0.2)",
                textAlign: "center",
              }}
            >
              {uploading ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", color: "#71717a" }}>
                  <Spinner />
                  <span style={{ fontSize: "12px" }}>Extracting verification parameters…</span>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
                  <span style={{ color: "#52525b" }}><UploadIcon /></span>
                  <button
                    type="button"
                    onClick={handleUpload}
                    style={{
                      fontSize: "12px",
                      fontWeight: 600,
                      background: "#f4f4f5",
                      color: "#09090b",
                      border: "none",
                      borderRadius: "8px",
                      padding: "8px 16px",
                      cursor: "pointer",
                    }}
                  >
                    Simulate document upload
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div
              style={{
                border: "1px solid #3f3f46",
                borderRadius: "14px",
                padding: "14px 16px",
                background: "rgba(24,24,27,0.4)",
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
              }}
            >
              <span style={{ color: "#e4e4e7", flexShrink: 0, marginTop: "1px" }}><CheckIcon /></span>
              <div>
                <p style={{ margin: "0 0 2px", fontSize: "13px", fontWeight: 600, color: "#e4e4e7" }}>
                  Document uploaded
                </p>
                <p style={{ margin: 0, fontSize: "12px", color: "#71717a" }}>
                  Compliance check returned a positive status.
                </p>
              </div>
            </div>
          )}
        </div>
      )}
      {step === 4 && (
        <div>
          <p style={heading}>Choose a plan</p>
          <p style={sub}>Pick a tier that suits your usage. You can upgrade any time.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
            {PLAN_TIERS.map(plan => {
              const active = userForm.selectedPlan === plan.id;
              return (
                <div
                  key={plan.id}
                  onClick={() => setUserForm({ ...userForm, selectedPlan: plan.id })}
                  style={{
                    border: active ? "1px solid #e4e4e7" : "1px solid #27272a",
                    borderRadius: "14px",
                    padding: "14px 12px",
                    background: active ? "rgba(63,63,70,0.5)" : "rgba(24,24,27,0.2)",
                    cursor: "pointer",
                    boxShadow: active ? "0 0 0 1px #e4e4e7" : "none",
                    transition: "all 0.15s ease",
                    userSelect: "none",
                  }}
                >
                  <span
                    style={{
                      fontSize: "9px",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#71717a",
                      display: "block",
                      minHeight: "13px",
                    }}
                  >
                    {plan.badge}
                  </span>
                  <p style={{ margin: "4px 0 0", fontSize: "12px", fontWeight: 600, color: "#e4e4e7" }}>
                    {plan.name}
                  </p>
                  <p style={{ margin: "6px 0 0", fontSize: "15px", fontWeight: 700, color: "#f4f4f5" }}>
                    {plan.price}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {step === 5 && (
        <div style={{ textAlign: "center", paddingTop: "12px", paddingBottom: "8px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#f4f4f5",
              color: "#09090b",
              borderRadius: "50%",
              width: "52px",
              height: "52px",
              marginBottom: "20px",
            }}
          >
            <CheckIcon />
          </div>
          <p style={{ ...heading, textAlign: "center", marginBottom: "8px" }}>Application sent</p>
          <p style={{ ...sub, marginBottom: "24px" }}>
            Thank you,{" "}
            <strong style={{ color: "#e4e4e7" }}>{userForm.fullName || "Applicant"}</strong>.
            Your{" "}
            <strong style={{ color: "#e4e4e7", textTransform: "capitalize" }}>{userForm.selectedPlan}</strong>{" "}
            account is ready.
          </p>
          <button
            onClick={() => {
              setUserForm({
                email: "", password: "", fullName: "", dob: "",
                country: "United States", documentUploaded: false, selectedPlan: "premium",
              });
              setStep(1);
            }}
            style={{
              fontSize: "12px",
              fontWeight: 600,
              border: "1px solid #3f3f46",
              color: "#a1a1aa",
              background: "transparent",
              borderRadius: "8px",
              padding: "8px 16px",
              cursor: "pointer",
              transition: "all 0.15s",
            }}
            onMouseEnter={e => (e.target.style.background = "rgba(63,63,70,0.4)")}
            onMouseLeave={e => (e.target.style.background = "transparent")}
          >
            Reset setup
          </button>
        </div>
      )}
      {step < 5 && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "24px",
            paddingTop: "20px",
            borderTop: "1px solid rgba(63,63,70,0.5)",
          }}
        >
          {step > 1 ? (
            <button
              onClick={() => setStep(s => Math.max(1, s - 1))}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "12px",
                color: "#71717a",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "4px 0",
                transition: "color 0.15s",
              }}
              onMouseEnter={e => (e.target.style.color = "#e4e4e7")}
              onMouseLeave={e => (e.target.style.color = "#71717a")}
            >
              <ArrowLeft /> Back
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={() => setStep(s => Math.min(5, s + 1))}
            disabled={!canContinue}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "12px",
              fontWeight: 600,
              background: canContinue ? "#f4f4f5" : "rgba(244,244,245,0.3)",
              color: canContinue ? "#09090b" : "rgba(9,9,11,0.4)",
              border: "none",
              borderRadius: "8px",
              padding: "9px 16px",
              cursor: canContinue ? "pointer" : "not-allowed",
              transition: "all 0.15s",
            }}
          >
            Continue <ArrowRight />
          </button>
        </div>
      )}
    </div>
  );
}

function OpsDashboard({ data }) {
  return (
    <div
      style={{
        background: "rgba(24,24,27,0.3)",
        border: "1px solid #27272a",
        borderRadius: "14px",
        padding: "24px",
        height: "340px",
        width: "100%",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={4} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f1f23" />
          <XAxis dataKey="stepName" tickLine={false} axisLine={false} tick={{ fill: "#a1a1aa", fontSize: 10 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: "#a1a1aa", fontSize: 10 }} />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const item = payload[0].payload;
              return (
                <div
                  style={{
                    background: "#18181b",
                    border: "1px solid #27272a",
                    borderRadius: "10px",
                    padding: "10px 12px",
                    fontSize: "12px",
                  }}
                >
                  <p style={{ margin: "0 0 4px", fontWeight: 600, color: "#e4e4e7" }}>{item.stepName}</p>
                  <p style={{ margin: "0 0 2px", color: "#71717a" }}>Baseline: {item.baselineUsers.toLocaleString()}</p>
                  <p style={{ margin: 0, color: "#e4e4e7", fontWeight: 500 }}>Simulated: {item.simulatedUsers.toLocaleString()}</p>
                </div>
              );
            }}
          />
          <Bar dataKey="baselineUsers"  fill="#27272a" radius={[2, 2, 0, 0]} maxBarSize={32} />
          <Bar dataKey="simulatedUsers" fill="#f4f4f5" radius={[2, 2, 0, 0]} maxBarSize={32} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}