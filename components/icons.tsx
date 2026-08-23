import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function base(props: IconProps) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    ...props,
  };
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.5 3.8h3.1l1.2 3-1.7 1.1a12.2 12.2 0 0 0 6 6l1.1-1.7 3 1.2v3.1a1.7 1.7 0 0 1-1.8 1.7C9.8 17.8 6.2 14.2 5.8 5.6A1.7 1.7 0 0 1 6.5 3.8Z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.2" y="5.4" width="17.6" height="13.2" rx="2" />
      <path d="m4 7.2 8 6.2 8-6.2" />
    </svg>
  );
}

export function BriefcaseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="7.2" width="18" height="12.4" rx="2" />
      <path d="M8.2 7.2V5.8A1.8 1.8 0 0 1 10 4h4a1.8 1.8 0 0 1 1.8 1.8v1.4M3 12.2h18" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg {...base({ ...props, fill: "currentColor", stroke: "none" })}>
      <path d="M14.2 8.2h2.3V5.4h-2.3c-2.4 0-4 1.5-4 4v1.6H8.2v2.8h2v6.8h3.1v-6.8h2.3l.5-2.8h-2.8V9.6c0-.8.3-1.4 1.4-1.4Z" />
    </svg>
  );
}

export function XIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m5 5 14 14M19 5 5 19" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="2.4" />
      <path d="M8.2 10.4v6.4M8.2 7.6h.01M12 16.8v-3.8a2 2 0 0 1 4 0v3.8" />
    </svg>
  );
}

export function SparkIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.2 13.6 9 19.2 9.4 15 13.2 16.4 19 12 15.8 7.6 19 9 13.2 4.8 9.4 10.4 9Z" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 8v4.2l2.8 1.8" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 21s6.4-5.1 6.4-10.2A6.4 6.4 0 0 0 5.6 10.8C5.6 15.9 12 21 12 21Z" />
      <circle cx="12" cy="10.6" r="2.1" />
    </svg>
  );
}

export function EyeOffIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 12s3.2-5.4 8-5.4 8 5.4 8 5.4-3.2 5.4-8 5.4S4 12 4 12Z" />
      <circle cx="12" cy="12" r="2.1" />
      <path d="m5 19 14-14" />
    </svg>
  );
}

export function GridOffIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.6" y="3.6" width="7.2" height="7.2" rx="1.2" />
      <rect x="13.2" y="3.6" width="7.2" height="7.2" rx="1.2" />
      <rect x="3.6" y="13.2" width="7.2" height="7.2" rx="1.2" />
      <path d="M14.2 14.2h5.2v5.2h-5.2zM4 20l16-16" />
    </svg>
  );
}

export function WrenchIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M14.6 6.2a3.8 3.8 0 0 0-5.3 5.3L4.2 16.6a2 2 0 0 0 2.8 2.8l5.1-5.1a3.8 3.8 0 0 0 5.3-5.3l-2.4 2.4-2.6-2.6 2.2-2.6Z" />
    </svg>
  );
}

export function CartIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 5.2h2.2l1.5 10.2h9.8l1.8-7.4H7.2" />
      <circle cx="9.2" cy="18.4" r="1.2" />
      <circle cx="16.4" cy="18.4" r="1.2" />
    </svg>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.4 19.2 6v6.2c0 4.4-3 6.8-7.2 8.4-4.2-1.6-7.2-4-7.2-8.4V6L12 3.4Z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </svg>
  );
}

export function CoinsIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <ellipse cx="12" cy="7.2" rx="7" ry="3" />
      <path d="M5 7.2v3.4c0 1.7 3.1 3 7 3s7-1.3 7-3V7.2M5 10.6v3.4c0 1.7 3.1 3 7 3s7-1.3 7-3v-3.4" />
    </svg>
  );
}

export function MonitorIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.2" y="4.2" width="17.6" height="12" rx="1.8" />
      <path d="M8.4 19.6h7.2M12 16.2v3.4" />
    </svg>
  );
}

export function DashboardIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.4" y="3.4" width="7.4" height="7.4" rx="1.4" />
      <rect x="13.2" y="3.4" width="7.4" height="4.6" rx="1.4" />
      <rect x="13.2" y="10.2" width="7.4" height="10.4" rx="1.4" />
      <rect x="3.4" y="13.2" width="7.4" height="7.4" rx="1.4" />
    </svg>
  );
}

export function PhoneAppIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="7" y="2.8" width="10" height="18.4" rx="2.4" />
      <path d="M11 18.6h2" />
    </svg>
  );
}

export function ApiIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M8 8.2 4.6 12 8 15.8M16 8.2 19.4 12 16 15.8M13.2 5.4 10.8 18.6" />
    </svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="5" y="10.4" width="14" height="9.4" rx="2" />
      <path d="M8.2 10.4V7.8a3.8 3.8 0 0 1 7.6 0v2.6" />
    </svg>
  );
}

export function BatteryIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="2.8" y="7.4" width="16.4" height="9.2" rx="2" />
      <path d="M19.2 10.2h1.6v3.6h-1.6M8.4 12h4.4M11.2 9.6 13.6 12 11.2 14.4" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.4" y="5.2" width="17.2" height="15.2" rx="2" />
      <path d="M3.4 9.6h17.2M8 3.6v3.2M16 3.6v3.2" />
    </svg>
  );
}

export function WalletIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.2" y="6.4" width="17.6" height="12.4" rx="2.2" />
      <path d="M3.2 10.2h17.6M16.4 14.2h.02" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m12 3.6 2.2 5.2 5.6.6-4.2 3.8 1.2 5.5L12 16.2 7.2 18.7l1.2-5.5-4.2-3.8 5.6-.6Z" />
    </svg>
  );
}

export function SirenIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M8.2 14.2a3.8 3.8 0 0 1 7.6 0v2.4H8.2v-2.4Z" />
      <path d="M5.2 16.6h13.6M12 3.8v2.2M4.8 7.2l1.6 1.4M19.2 7.2 17.6 8.6" />
    </svg>
  );
}

export function TruckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.4 7.2h10.4v8.2H3.4zM13.8 10.2h4.2l2.6 3.2v2H13.8" />
      <circle cx="7.2" cy="17.2" r="1.5" />
      <circle cx="16.6" cy="17.2" r="1.5" />
    </svg>
  );
}

export function GarageIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.6 11.2 12 4.6l8.4 6.6" />
      <path d="M6 10.6v8.8h12v-8.8" />
      <path d="M9 19.4V14h6v5.4" />
    </svg>
  );
}

export function FirebaseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m6.2 16.8 3.2-11.4 2.8 5.2 2.4-3.6 3.2 9.8-6 3.4z" />
    </svg>
  );
}

export function MapsIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m4.2 7.2 5.2-2.6 5.2 2.6 5.2-2.6v12.2l-5.2 2.6-5.2-2.6-5.2 2.6z" />
      <path d="M9.4 4.6v12.2M14.6 7.2v12.2" />
    </svg>
  );
}

export function SocketIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4.2" y="4.2" width="15.6" height="15.6" rx="3.2" />
      <path d="M9.2 8.4v4M14.8 8.4v4M9.6 15.6h4.8" />
    </svg>
  );
}

export function SeoIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="10.4" cy="10.4" r="5.6" />
      <path d="m14.6 14.6 5 5" />
    </svg>
  );
}

export function PythonIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 4.2h4.2a2.4 2.4 0 0 1 2.4 2.4v3.2H9.8A2.2 2.2 0 0 0 7.6 12v2.2A2.2 2.2 0 0 0 9.8 16.4H12V13H7.6" />
      <path d="M12 19.8H7.8A2.4 2.4 0 0 1 5.4 17.4v-3.2h8.8A2.2 2.2 0 0 0 16.4 12V9.8a2.2 2.2 0 0 0-2.2-2.2H12V11h4.4" />
    </svg>
  );
}

export function GoIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 12h16M7.2 8.6 4 12l3.2 3.4M16.8 8.6 20 12l-3.2 3.4" />
    </svg>
  );
}

export function LeafIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 18.4C14 18.4 19.2 8.8 19.2 5.2 10.8 5.2 5 11.6 5 18.4Z" />
      <path d="M8.2 15.2c2.6-1.4 5.4-4.2 7-7" />
    </svg>
  );
}

export function HandshakeIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m8.2 13.2 3.2 3.2 6.2-6.2a2 2 0 0 0 0-2.8l-1-1a2 2 0 0 0-2.8 0L8.2 12" />
      <path d="m4.8 12.4 3.4 3.4 2.2-2.2" />
      <path d="M4.2 8.6 8 4.8M16 19.2l3.8-3.8" />
    </svg>
  );
}

export function TargetIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.2" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function UsersIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="9" cy="8.2" r="2.6" />
      <path d="M4.4 17.6c.4-3 2.2-4.6 4.6-4.6s4.2 1.6 4.6 4.6" />
      <circle cx="16.2" cy="8.8" r="2.1" />
      <path d="M15.2 13.2c2 .3 3.6 1.7 4 4.4" />
    </svg>
  );
}

export function RocketIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M13.8 4.4c3.4 1.2 5.6 4.4 5.8 7.8-3.4.2-6.6-2-7.8-5.4l2-2.4Z" />
      <path d="m10.8 8.6-5 5v3.6H9.4l5-5" />
      <path d="M7.2 18.8 5.2 20.8M5.2 16.2 3.4 18" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m5.4 12.4 4.2 4.2 9-9.2" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h14M13.4 6.6 19.8 12l-6.4 5.4" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function PlaneIcon(props: IconProps) {
  return (
    <svg {...base({ ...props, fill: "currentColor", stroke: "none" })}>
      <path d="M21 12 3.6 4.8l2.2 6.6L14 12l-8.2.6-2.2 6.6Z" />
    </svg>
  );
}

export function StarBurstIcon(props: IconProps) {
  return (
    <svg {...base({ ...props, fill: "currentColor", stroke: "none" })}>
      <path d="M12 2.4 13.4 9 20 7.4 15.2 12 20 16.6 13.4 15 12 21.6 10.6 15 4 16.6 8.8 12 4 7.4 10.6 9Z" />
    </svg>
  );
}

export function PlugIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M8.4 7.2V3.8M15.6 7.2V3.8M7.2 7.2h9.6v4.4a4.8 4.8 0 0 1-4.8 4.8h0A4.8 4.8 0 0 1 7.2 11.6V7.2Z" />
      <path d="M12 16.4v4" />
    </svg>
  );
}

export function BuildingIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.4 20.4V6.8L12 3.6l7.6 3.2v13.6" />
      <path d="M9.2 20.4V14h5.6v6.4M4.4 20.4h15.2" />
    </svg>
  );
}

export function IdIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.2" y="5.4" width="17.6" height="13.2" rx="2" />
      <circle cx="9" cy="11.2" r="2" />
      <path d="M13.4 10.2h5M13.4 13.8h3.6" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="10.4" cy="10.4" r="5.6" />
      <path d="m14.6 14.6 5 5" />
    </svg>
  );
}

export function BellIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.4 16.4h11.2M8 16.4V10.6a4 4 0 0 1 8 0v5.8" />
      <path d="M10.4 16.4a1.6 1.6 0 0 0 3.2 0" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 6v12M6 12h12" />
    </svg>
  );
}

export function FunnelIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.4 5.2h15.2l-5.6 7.2v5.2L10 19.2v-6.8L4.4 5.2Z" />
    </svg>
  );
}

export function FolderIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.6 7.2h6.2l1.8 2H20.4v9.2H3.6V7.2Z" />
    </svg>
  );
}

export function InvoiceIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 3.8h10.2v16.4L14.8 18l-2.2 2.2-2.2-2.2-3.4 2.2V3.8Z" />
      <path d="M9.2 8.4h5.6M9.2 11.4h5.6M9.2 14.4h3.2" />
    </svg>
  );
}

export function ChartIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.2 19.2h15.6M7.2 16.2V10M12 16.2V6.4M16.8 16.2v-8" />
    </svg>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5.2 5.4h13.6v9.2H9.4L5.2 18.2V5.4Z" />
    </svg>
  );
}

export function FactoryIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.4 19.4V11.2l5.2 3.2V11.2l5.2 3.2V7.2h6.8v12.2" />
      <path d="M14.2 10.2v-2M16.8 10.2v-2M19.4 10.2v-2" />
    </svg>
  );
}

export function LayersIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m12 4.4 8 4.2-8 4.2-8-4.2 8-4.2Z" />
      <path d="m4 13.2 8 4.2 8-4.2M4 16.8l8 4.2 8-4.2" />
    </svg>
  );
}

export function NfcIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.4 8.2a8 8 0 0 1 0 7.6M9.2 9.6a5.4 5.4 0 0 1 0 4.8M14.8 9.6a5.4 5.4 0 0 0 0 4.8M17.6 8.2a8 8 0 0 0 0 7.6" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function FlameIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.6s2.8 3.2 2.8 6.2a2.8 2.8 0 0 1-5.6 0C9.2 6.8 12 3.6 12 3.6Z" />
      <path d="M7.2 13.2c0 3.2 2.2 5.4 4.8 5.4s4.8-2.2 4.8-5.4c0-1.4-.6-2.8-1.4-3.8" />
    </svg>
  );
}

export function CrossIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 7.6v8.8M8.2 12h7.6" />
    </svg>
  );
}
