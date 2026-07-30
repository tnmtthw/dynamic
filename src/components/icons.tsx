import type { SVGProps } from "react";
import type {
  AboutStatIcon,
  PackageIcon,
  PackagePerkIcon,
  ServiceDetailHighlightIcon,
  ServicesHighlightIcon,
  ServicesPageIcon,
  ServiceIcon,
  SocialLink,
} from "@/types";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export function CameraIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2l1.2-1.8a1 1 0 0 1 .83-.45h6.94a1 1 0 0 1 .83.45L17.5 7h2A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z" />
      <circle cx="12" cy="12.5" r="3.2" />
    </svg>
  );
}

export function FilmIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 5.5h11a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1z" />
      <path d="M16 9.5l4.3-2.4a.6.6 0 0 1 .9.5v8.8a.6.6 0 0 1-.9.5L16 15z" />
    </svg>
  );
}

export function DroneIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="5" cy="6" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="5" cy="6" r="2" />
      <path d="M7 6h10M6 8v2m12-2v2M9 12h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1zm3 4v3m-2 0h4" />
    </svg>
  );
}

export function PhotoVideoIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="7" width="12" height="10" rx="1.5" />
      <circle cx="9" cy="12" r="2.3" />
      <path d="M15 10.5l5-2.2v7.4l-5-2.2z" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function PrinterIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 9V4.5h10V9" />
      <path d="M5 9h14a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 19 17h-2v2.5H7V17H5a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 5 9z" />
      <path d="M7 13h10" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="7" y="3" width="10" height="18" rx="2" />
      <path d="M10.5 18h3" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowDownIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4v16M6 14l6 6 6-6" />
    </svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M8 5.5v13l11-6.5z" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s-6.5-5.5-6.5-10a6.5 6.5 0 0 1 13 0c0 4.5-6.5 10-6.5 10z" />
      <circle cx="12" cy="11" r="2.3" />
    </svg>
  );
}

export function MedalIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="9" r="5.5" />
      <path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5" />
      <path d="M10 9h4" />
    </svg>
  );
}

export function PeopleIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19c0-2.8 2.5-5 5.5-5s5.5 2.2 5.5 5" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M20.5 19c0-2.2-1.8-4-4.2-4.5" />
    </svg>
  );
}

export function ImagesIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="6" width="13" height="11" rx="1.5" />
      <path d="M7 20h12.5A1.5 1.5 0 0 0 21 18.5V9" />
      <circle cx="8.5" cy="10.5" r="1.2" />
      <path d="M6.5 15.5 9 13l2.5 2.5L14 12l3 3.5" />
    </svg>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 20s-7-4.4-7-9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7 3.8C19 15.6 12 20 12 20z" />
    </svg>
  );
}

export function LightbulbIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.8c.6.5 1 1.2 1.1 2h4.8c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3z" />
    </svg>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3 4.5 6v5.5c0 4.4 3.1 8.3 7.5 9.5 4.4-1.2 7.5-5.1 7.5-9.5V6z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m12 3.5 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.2 7.2 18.9l.9-5.4L4.2 9.7l5.4-.8z" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M8 3.5v3M16 3.5v3M3.5 9.5h17" />
    </svg>
  );
}

export function CloudIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7.5 18h9a4.5 4.5 0 0 0 .4-9 6 6 0 0 0-11.5 1.8A3.8 3.8 0 0 0 7.5 18z" />
    </svg>
  );
}

export function HeadsetIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 13V11a7.5 7.5 0 0 1 15 0v2" />
      <path d="M4.5 13.5v3A1.5 1.5 0 0 0 6 18h1.5v-5H6a1.5 1.5 0 0 0-1.5 1.5zM18 13.5v3a1.5 1.5 0 0 1-1.5 1.5H15v-5h1.5a1.5 1.5 0 0 1 1.5 1.5z" />
      <path d="M16.5 18.5c0 1.5-1.5 2.5-4.5 2.5" />
    </svg>
  );
}

export function CrownIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 17h16l-1.5-9L14 12l-2-6-2 6-4.5-4z" />
      <path d="M5 19h14" />
    </svg>
  );
}

export function BriefcaseIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="7" width="17" height="12" rx="1.5" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12h17" />
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m4 11 8-7 8 7v8.5a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z" />
    </svg>
  );
}

export function ReceiptIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 3.5h10v17l-2-1.2-2 1.2-2-1.2-2 1.2-2-1.2z" />
      <path d="M9.5 8h5M9.5 11.5h5M9.5 15h3" />
    </svg>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5 19.5c0-3.2 3-5.5 7-5.5s7 2.3 7 5.5" />
    </svg>
  );
}

export function PackageBoxIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5 20 8v8l-8 4.5L4 16V8z" />
      <path d="M12 12.5 20 8M12 12.5 4 8M12 12.5v8.5" />
    </svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m15 6-6 6 6 6" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function FilterIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h10M14 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0zM20 17H10M10 17a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM4 12h16" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.8 14.13c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.12.1-1.81-.11-.42-.13-.95-.31-1.64-.61-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.17-1.56-1.17-2.97 0-1.41.74-2.11 1-2.4.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.65.5.24.57.81 1.98.88 2.12.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.28.72 1.19 1.55 1.93 1.06.95 1.96 1.24 2.24 1.38.28.14.44.12.6-.07.16-.19.69-.81.87-1.09.18-.28.36-.23.6-.14.24.09 1.55.73 1.81.86.26.14.44.21.5.32.07.11.07.63-.17 1.31z" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14 8.5V7c0-.7.3-1 1-1h1.5V3.3C16 3.2 15 3 13.8 3 11.5 3 10 4.4 10 7v1.5H7.5V11H10v10h3V11h2.2l.4-2.5z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="16.7" cy="7.3" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YoutubeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.5 12 5.5 12 5.5s-6 0-7.9.6A3 3 0 0 0 2 8.2 31 31 0 0 0 1.7 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.6 7.9.6 7.9.6s6 0 7.9-.6a3 3 0 0 0 2.1-2.1c.3-1.9.3-3.8.3-3.8s0-1.9-.3-3.8zM10 15V9l5.2 3z" />
    </svg>
  );
}

export function TiktokIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.5 3c.3 2.1 1.5 3.6 3.5 3.9v2.6c-1.3.1-2.5-.3-3.6-1v6.2c0 3.3-2.5 5.6-5.5 5.6a5.4 5.4 0 0 1-5.4-5.4c0-3.2 2.7-5.5 6-5.2v2.8c-.4-.1-.9-.2-1.3-.2a2.6 2.6 0 1 0 2.6 2.6V3z" />
    </svg>
  );
}

const serviceIconMap: Record<
  ServiceIcon,
  (props: IconProps) => React.ReactElement
> = {
  photo: CameraIcon,
  video: FilmIcon,
  "photo-video": PhotoVideoIcon,
  "same-day": ClockIcon,
  drone: DroneIcon,
  photoman: PrinterIcon,
  "content-creator": PhoneIcon,
};

export function ServiceGlyph({
  icon,
  ...props
}: { icon: ServiceIcon } & IconProps) {
  const Cmp = serviceIconMap[icon];
  return <Cmp {...props} />;
}

const featureIconMap = {
  camera: CameraIcon,
  film: FilmIcon,
  drone: DroneIcon,
};

export function FeatureGlyph({
  icon,
  ...props
}: { icon: "camera" | "film" | "drone" } & IconProps) {
  const Cmp = featureIconMap[icon];
  return <Cmp {...props} />;
}

const socialIconMap: Record<
  SocialLink["platform"],
  (props: IconProps) => React.ReactElement
> = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  youtube: YoutubeIcon,
  tiktok: TiktokIcon,
};

export function SocialGlyph({
  platform,
  ...props
}: { platform: SocialLink["platform"] } & IconProps) {
  const Cmp = socialIconMap[platform];
  return <Cmp {...props} />;
}

const aboutStatIconMap: Record<
  AboutStatIcon,
  (props: IconProps) => React.ReactElement
> = {
  medal: MedalIcon,
  camera: CameraIcon,
  people: PeopleIcon,
  images: ImagesIcon,
  "map-pin": MapPinIcon,
};

export function AboutStatGlyph({
  icon,
  ...props
}: { icon: AboutStatIcon } & IconProps) {
  const Cmp = aboutStatIconMap[icon];
  return <Cmp {...props} />;
}

const packageIconMap: Record<
  PackageIcon,
  (props: IconProps) => React.ReactElement
> = {
  photo: CameraIcon,
  video: FilmIcon,
  "photo-video": PhotoVideoIcon,
  "same-day": ClockIcon,
};

export function PackageGlyph({
  icon,
  ...props
}: { icon: PackageIcon } & IconProps) {
  const Cmp = packageIconMap[icon];
  return <Cmp {...props} />;
}

const packagePerkIconMap: Record<
  PackagePerkIcon,
  (props: IconProps) => React.ReactElement
> = {
  calendar: CalendarIcon,
  images: ImagesIcon,
  cloud: CloudIcon,
  shield: ShieldIcon,
  headset: HeadsetIcon,
};

export function PackagePerkGlyph({
  icon,
  ...props
}: { icon: PackagePerkIcon } & IconProps) {
  const Cmp = packagePerkIconMap[icon];
  return <Cmp {...props} />;
}

const servicesPageIconMap: Record<
  ServicesPageIcon,
  (props: IconProps) => React.ReactElement
> = {
  photo: CameraIcon,
  video: FilmIcon,
  "same-day": ClockIcon,
  drone: DroneIcon,
  "content-creator": PhoneIcon,
  printer: PrinterIcon,
  photoman: UserIcon,
  receipt: ReceiptIcon,
  corporate: BriefcaseIcon,
  "real-estate": HomeIcon,
};

export function ServicesPageGlyph({
  icon,
  ...props
}: { icon: ServicesPageIcon } & IconProps) {
  const Cmp = servicesPageIconMap[icon];
  return <Cmp {...props} />;
}

const servicesHighlightIconMap: Record<
  ServicesHighlightIcon,
  (props: IconProps) => React.ReactElement
> = {
  crown: CrownIcon,
  camera: CameraIcon,
  people: PeopleIcon,
  shield: ShieldIcon,
  clock: ClockIcon,
};

export function ServicesHighlightGlyph({
  icon,
  ...props
}: { icon: ServicesHighlightIcon } & IconProps) {
  const Cmp = servicesHighlightIconMap[icon];
  return <Cmp {...props} />;
}

const serviceDetailHighlightIconMap: Record<
  ServiceDetailHighlightIcon,
  (props: IconProps) => React.ReactElement
> = {
  camera: CameraIcon,
  gallery: ImagesIcon,
  package: PackageBoxIcon,
  clock: ClockIcon,
  film: FilmIcon,
  drone: DroneIcon,
  phone: PhoneIcon,
  printer: PrinterIcon,
  people: PeopleIcon,
  briefcase: BriefcaseIcon,
  home: HomeIcon,
};

export function ServiceDetailHighlightGlyph({
  icon,
  ...props
}: { icon: ServiceDetailHighlightIcon } & IconProps) {
  const Cmp = serviceDetailHighlightIconMap[icon];
  return <Cmp {...props} />;
}
