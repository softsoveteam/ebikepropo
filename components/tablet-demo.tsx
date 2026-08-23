"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import {
  ClockIcon,
  CloseIcon,
  CrossIcon,
  FlameIcon,
  NfcIcon,
  PhoneIcon,
  ShieldIcon,
  UsersIcon,
} from "./icons";

type Screen = "home" | "student" | "calling" | "emergency" | "alarm";

type Contact = { label: string; name: string; relation: string };

type Student = {
  id: string;
  name: string;
  classroom: string;
  bed: string;
  contacts: Contact[];
};

const students: Student[] = [
  {
    id: "ID-2041",
    name: "Aarav Shah",
    classroom: "Class 8-A",
    bed: "Room 12 · Bed B",
    contacts: [
      { label: "Parent 1", name: "Nirav Shah", relation: "Father" },
      { label: "Parent 2", name: "Meera Shah", relation: "Mother" },
      { label: "Guardian", name: "Kiran Shah", relation: "Uncle" },
    ],
  },
  {
    id: "ID-1882",
    name: "Diya Patel",
    classroom: "Class 9-B",
    bed: "Room 7 · Bed A",
    contacts: [
      { label: "Parent 1", name: "Harsh Patel", relation: "Father" },
      { label: "Parent 2", name: "Sneha Patel", relation: "Mother" },
    ],
  },
  {
    id: "ID-3104",
    name: "Rohan Mehta",
    classroom: "Class 10-A",
    bed: "Room 21 · Bed C",
    contacts: [
      { label: "Parent 1", name: "Amit Mehta", relation: "Father" },
      { label: "Parent 2", name: "Rina Mehta", relation: "Mother" },
    ],
  },
];

const emergencies = [
  { id: "fire", label: "Fire", copy: "Fire department", icon: FlameIcon, tone: "rose" },
  { id: "medical", label: "Medical", copy: "Campus clinic / ambulance", icon: CrossIcon, tone: "emerald" },
  { id: "police", label: "Police", copy: "Local police desk", icon: ShieldIcon, tone: "sky" },
  { id: "hostel", label: "Warden", copy: "Hostel management", icon: UsersIcon, tone: "violet" },
];

function formatClock(now: Date) {
  return now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

export function TabletDemo() {
  const [now, setNow] = useState<Date | null>(null);
  const [screen, setScreen] = useState<Screen>("home");
  const [student, setStudent] = useState<Student | null>(null);
  const [minutes, setMinutes] = useState<10 | 20>(10);
  const [left, setLeft] = useState(10 * 60);
  const [calling, setCalling] = useState<string | null>(null);
  const [tapping, setTapping] = useState(false);
  const swipeStart = useRef<number | null>(null);
  const swipeFingers = useRef(0);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (screen !== "calling") return;
    const timer = window.setInterval(() => {
      setLeft((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          hangUp();
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [screen]);

  function tapCard(next: Student) {
    setTapping(true);
    window.setTimeout(() => {
      setStudent(next);
      setScreen("student");
      setTapping(false);
    }, 420);
  }

  function startCall(name: string) {
    setCalling(name);
    setLeft(minutes * 60);
    setScreen("calling");
  }

  function hangUp() {
    setCalling(null);
    setScreen(student ? "student" : "home");
  }

  function triggerFire() {
    setScreen("alarm");
    setCalling(null);
  }

  function onTouchStart(event: TouchEvent) {
    swipeFingers.current = event.touches.length;
    swipeStart.current = event.touches[0]?.clientY ?? null;
  }

  function onTouchMove(event: TouchEvent) {
    if (swipeFingers.current < 4 || swipeStart.current == null) return;
    const y = event.touches[0]?.clientY ?? swipeStart.current;
    if (y - swipeStart.current > 72) {
      swipeStart.current = null;
      triggerFire();
    }
  }

  const clock = now ? formatClock(now) : "--:--";
  const date = now
    ? now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })
    : "Sunday, 23 August";
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div id="demo" className="relative">
      <div className="mx-auto max-w-[880px] rounded-[36px] border border-white/12 bg-[#0a0a10] p-3 shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
        <div
          className="relative overflow-hidden rounded-[28px] bg-[#07070c]"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
        >
          <button
            type="button"
            onClick={triggerFire}
            className="absolute inset-x-0 top-0 z-20 h-7 cursor-n-resize"
            aria-label="Four-finger swipe down — fire alarm"
            title="4-finger swipe down triggers fire alarm"
          />

          <div className="flex items-center justify-between px-5 pt-4 text-[10px] uppercase tracking-[0.18em] text-white/35">
            <span>Hostel block A · wall screen</span>
            <span className="inline-flex items-center gap-1.5 text-lilac">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lilac opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lilac" />
              </span>
              NFC ready
            </span>
          </div>

          <div className="min-h-[520px] px-4 pb-4 pt-3 sm:px-6">
            {screen === "home" && (
              <HomeView
                clock={clock}
                date={date}
                tapping={tapping}
                onTap={tapCard}
                onEmergency={() => setScreen("emergency")}
              />
            )}

            {screen === "student" && student && (
              <StudentView
                student={student}
                minutes={minutes}
                onMinutes={setMinutes}
                onCall={startCall}
                onClose={() => {
                  setStudent(null);
                  setScreen("home");
                }}
                onEmergency={() => setScreen("emergency")}
              />
            )}

            {screen === "calling" && (
              <CallingView
                name={calling ?? "Parent"}
                mm={mm}
                ss={ss}
                minutes={minutes}
                onHang={hangUp}
              />
            )}

            {screen === "emergency" && (
              <EmergencyView
                onBack={() => setScreen(student ? "student" : "home")}
                onCall={(label) => startCall(label)}
                onFire={triggerFire}
              />
            )}

            {screen === "alarm" && <AlarmView onReset={() => setScreen("home")} />}
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-white/35">
        Tap an ID card to load contacts. There is no dial pad. Four-finger swipe down (or tap the
        top edge) triggers the fire alarm.
      </p>
    </div>
  );
}

function HomeView({
  clock,
  date,
  tapping,
  onTap,
  onEmergency,
}: {
  clock: string;
  date: string;
  tapping: boolean;
  onTap: (student: Student) => void;
  onEmergency: () => void;
}) {
  return (
    <div>
      <div className="rounded-[24px] border border-white/8 bg-gradient-to-br from-violet/25 to-transparent px-6 py-8 text-center">
        <p className="text-sm text-white/55">{date}</p>
        <p className="mt-1 font-mono text-6xl font-extrabold tracking-tight text-white sm:text-7xl">
          {clock}
        </p>
        <div className="mt-5 flex justify-center gap-6 text-[12px] text-white/55">
          <span>32°C</span>
          <span>Clear</span>
          <span>Lights out 10:00 PM</span>
        </div>
      </div>

      <div
        className={`mt-4 flex items-center gap-4 rounded-[22px] border px-4 py-4 transition ${
          tapping ? "border-lilac bg-violet/20" : "border-white/8 bg-white/[0.03]"
        }`}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet text-white">
          <NfcIcon className="h-6 w-6" />
        </span>
        <div>
          <p className="text-sm font-bold text-white">
            {tapping ? "Reading school ID…" : "Tap your school ID on the reader"}
          </p>
          <p className="text-[12px] text-white/45">Only approved parent numbers will appear. No keypad.</p>
        </div>
      </div>

      <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-white/35">
        Demo · tap a card
      </p>
      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        {students.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onTap(item)}
            className="rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-3 text-left transition hover:border-violet/40"
          >
            <p className="text-[13px] font-semibold text-white">{item.name}</p>
            <p className="text-[10px] text-white/40">
              {item.classroom} · {item.id}
            </p>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onEmergency}
        className="mt-4 w-full rounded-2xl border border-rose-400/25 bg-rose-500/10 py-3 text-[13px] font-bold text-rose-200"
      >
        Emergency contacts
      </button>
    </div>
  );
}

function StudentView({
  student,
  minutes,
  onMinutes,
  onCall,
  onClose,
  onEmergency,
}: {
  student: Student;
  minutes: 10 | 20;
  onMinutes: (value: 10 | 20) => void;
  onCall: (name: string) => void;
  onClose: () => void;
  onEmergency: () => void;
}) {
  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-lilac">{student.id}</p>
          <h3 className="mt-1 text-2xl font-extrabold text-white">{student.name}</h3>
          <p className="text-sm text-white/50">
            {student.classroom} · {student.bed}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg border border-white/10 p-1.5 text-white/50"
          aria-label="Close student"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3">
        <div className="flex items-center gap-2 text-sm text-white/70">
          <ClockIcon className="h-4 w-4 text-lilac" />
          Call timer
        </div>
        <div className="flex gap-2">
          {([10, 20] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => onMinutes(value)}
              className={`rounded-full px-3 py-1 text-[12px] font-semibold ${
                minutes === value ? "bg-violet text-white" : "border border-white/10 text-white/55"
              }`}
            >
              {value} min
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-[11px] font-semibold uppercase tracking-wider text-white/35">
        Approved contacts · no other numbers
      </p>
      <div className="mt-2 space-y-2">
        {student.contacts.map((contact) => (
          <div
            key={contact.name}
            className="flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3"
          >
            <div>
              <p className="text-[13px] font-semibold text-white">{contact.name}</p>
              <p className="text-[11px] text-white/40">
                {contact.label} · {contact.relation}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onCall(contact.name)}
              className="inline-flex items-center gap-1.5 rounded-full bg-violet px-3 py-1.5 text-[11px] font-bold text-white"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              Call
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onEmergency}
        className="mt-4 w-full rounded-2xl border border-rose-400/25 bg-rose-500/10 py-3 text-[13px] font-bold text-rose-200"
      >
        Emergency contacts
      </button>
    </div>
  );
}

function CallingView({
  name,
  mm,
  ss,
  minutes,
  onHang,
}: {
  name: string;
  mm: string;
  ss: string;
  minutes: number;
  onHang: () => void;
}) {
  return (
    <div className="flex min-h-[460px] flex-col items-center justify-center text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-violet/25 text-lilac">
        <PhoneIcon className="h-8 w-8" />
      </span>
      <p className="mt-5 text-sm text-white/45">Calling</p>
      <h3 className="mt-1 text-3xl font-extrabold text-white">{name}</h3>
      <p className="mt-6 font-mono text-6xl font-extrabold text-lilac">
        {mm}:{ss}
      </p>
      <p className="mt-2 text-[12px] text-white/40">
        Auto-disconnects when the {minutes}-minute timer ends. No extra digits can be dialled.
      </p>
      <button
        type="button"
        onClick={onHang}
        className="mt-8 rounded-full bg-rose-500 px-8 py-3 text-sm font-bold text-white"
      >
        End call
      </button>
    </div>
  );
}

function EmergencyView({
  onBack,
  onCall,
  onFire,
}: {
  onBack: () => void;
  onCall: (label: string) => void;
  onFire: () => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-extrabold text-white">Emergency</h3>
        <button type="button" onClick={onBack} className="text-[12px] font-semibold text-lilac">
          Back
        </button>
      </div>
      <p className="mt-1 text-[12px] text-white/45">
        Hostel-approved desks only. Four-finger swipe down also fires the alarm.
      </p>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {emergencies.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => (item.id === "fire" ? onFire() : onCall(item.label))}
            className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4 text-left hover:border-violet/40"
          >
            <item.icon className="h-5 w-5 text-lilac" />
            <p className="mt-3 font-bold text-white">{item.label}</p>
            <p className="text-[11px] text-white/45">{item.copy}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

function AlarmView({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex min-h-[460px] flex-col items-center justify-center rounded-[24px] bg-rose-600 px-6 text-center">
      <FlameIcon className="h-12 w-12 text-white" />
      <h3 className="mt-4 text-3xl font-extrabold text-white">FIRE ALARM</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-white/85">
        Four-finger swipe detected. Fire desk and hostel management have been alerted. Evacuate
        using the marked stairs.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-8 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-rose-700"
      >
        Reset demo
      </button>
    </div>
  );
}
