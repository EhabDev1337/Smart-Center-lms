"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  PlayCircle,
  FileText,
  ClipboardList,
  Lock,
} from "lucide-react";

interface UnitCardProps {
  title: string;
}

export default function UnitCard({ title }: UnitCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-lg">

      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between p-6"
      >
        <h2 className="text-2xl font-bold">
          {title}
        </h2>

        {open ? <ChevronUp size={28} /> : <ChevronDown size={28} />}
      </button>

      {open && (
        <div className="border-t p-6 space-y-4">

          <div className="flex items-center justify-between rounded-xl border p-4">

            <div className="flex items-center gap-3">

              <Lock size={18} />

              <PlayCircle className="text-blue-600" />

              <span>الدرس الأول</span>

            </div>

            <span>45 دقيقة</span>

          </div>

          <div className="flex items-center justify-between rounded-xl border p-4">

            <div className="flex items-center gap-3">

              <Lock size={18} />

              <PlayCircle className="text-blue-600" />

              <span>الدرس الثاني</span>

            </div>

            <span>52 دقيقة</span>

          </div>

          <div className="flex items-center justify-between rounded-xl border p-4">

            <div className="flex items-center gap-3">

              <Lock size={18} />

              <FileText className="text-red