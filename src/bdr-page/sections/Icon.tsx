const shapes = {
  share: <path d="m14 4.5 7 6.8-7 6.8v-4.2c-5 0-8.6 1.5-11 5.1.7-5.6 4.5-9.6 11-10.2z" />,
  check: <path d="m5 12.5 4.7 4.7L19.5 7" strokeWidth="2.6" pathLength={1} className="tick" />,
  bell: <path d="M6 9.5a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17s2.5-1 2.5-7M10 20a2.2 2.2 0 0 0 4 0" />,
  chat: <path d="M4 4.5h16v12H9.5L4 20.5z" />,
  users: <><circle cx="9" cy="8" r="3.6" /><path d="M2.5 20c.5-3.6 3-5.3 6.5-5.3s6 1.7 6.5 5.3M15.5 4.7a3.6 3.6 0 0 1 0 6.6M18 15.1c2 .7 3.2 2.3 3.5 4.9" /></>,
  bolt: <path d="M13 2.8 4.5 13.5H11l-1 7.7 8.5-10.7H12z" />,
  layout: <><rect x="3.5" y="4" width={17} height={16} rx="2" /><path d="M3.5 9h17M10 9v11" /></>,
  mail: <><rect x="3" y="5" width={18} height={14} rx="2" /><path d="m3.7 6.5 8.3 6.3 8.3-6.3" /></>,
  text: <path d="M4 5h16v11H10l-4.5 4v-4H4zM8 9h8M8 12.2h5" />,
  lock: <><rect x="5" y="10.5" width={14} height={10} rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></>,
  camera: <><rect x="3" y="6.5" width="12.5" height={11} rx="2" /><path d="m15.5 11 5.5-3v8l-5.5-3z" /></>,
  calendar: <><rect x="3.5" y="5" width={17} height="15.5" rx="2" /><path d="M3.5 10h17M8 2.8V7M16 2.8V7" /></>,
  gauge: <path d="M4 18.5a9 9 0 1 1 16 0M12 14l4-5" />,
  rocket: <path d="M14.5 4.5C17 3 20.5 3.5 20.5 3.5s.5 3.5-1 6L13 17l-6-6zM7.5 10.5 4 11.5l-1 3 4-.5M13.5 16.5l-1 3.5-3 1 .5-4M5 19l2-2" />,
  card: <><rect x="3" y="5.5" width={18} height={13} rx="2" /><path d="M3 10h18M6.5 15h4" /></>,
  send: <path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z" />,
  mic: <><rect x="9" y="3" width={6} height={11} rx="3" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" /></>,
  phone: <path d="M21 16.6v2.7a1.8 1.8 0 0 1-2 1.8A17.8 17.8 0 0 1 2.9 5a1.8 1.8 0 0 1 1.8-2h2.7a1.8 1.8 0 0 1 1.8 1.5c.1.9.3 1.7.6 2.5a1.8 1.8 0 0 1-.4 1.9L8.3 10a14.300 14.300 0 0 0 5.700 5.700l1.100-1.100a1.800 1.800 0 0 1 1.900-.4c.8.3 1.600.5 2.500.6a1.800 1.800 0 0 1 1.500 1.800z" />,
  headset: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><path d="M20 15.500a2 2 0 0 1-2 2h-1v-5h3zM4 15.500a2 2 0 0 0 2 2h1v-5H4zM18 17.500c0 2-1.500 3-4 3" /></>,
  globe: <><circle cx="12" cy="12" r="8.500" /><path d="M3.500 12h17M12 3.500c2.500 2.500 3.500 5.300 3.500 8.500s-1 6-3.500 8.500c-2.500-2.500-3.500-5.300-3.500-8.500s1-6 3.500-8.500z" /></>,
  spark: <path d="M11 4l1.800 5.200L18 11l-5.200 1.800L11 18l-1.800-5.200L4 11l5.200-1.800zM18.500 15.500l.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200-2.200-.8 2.200-.8z" />,
  hourglass: <path d="M6.500 3.500h11M6.500 20.500h11M8 3.500c0 5 8 5.500 8 8.500s-8 3.500-8 8.500M16 3.500c0 5-8 5.500-8 8.500s8 3.500 8 8.500" />,
  branch: <><circle cx="6" cy="6" r="2.500" /><circle cx="6" cy="18" r="2.500" /><circle cx="18" cy="9" r="2.500" /><path d="M6 8.500v7M18 11.500c0 3-4 3.500-9.700 5" /></>,
  tag: <path d="M3.500 12.500v-8a1 1 0 0 1 1-1h8l8 8-9 9zM8 8h.01" strokeWidth="1.900" />,
  target: <><circle cx="12" cy="12" r="8.500" /><circle cx="12" cy="12" r="4" /></>,
  form: <><rect x="4.500" y="3.500" width={15} height={17} rx="2" /><path d="M8 8h8M8 12h8M8 16h4" /></>,
  shield: <path d="M12 3l7.500 3v5.500c0 4.500-3 7.800-7.500 9.500-4.500-1.700-7.500-5-7.500-9.500V6z" />,
};

export function Icon({ name, className = '' }: { name: keyof typeof shapes; className?: string }) {
  return (
    <svg className={`ic ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {shapes[name]}
    </svg>
  );
}
