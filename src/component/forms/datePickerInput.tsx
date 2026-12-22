import { useEffect, useRef } from "react";
import { CalendarDays } from "lucide-react";
import flatpickr from "flatpickr";
import type { Instance } from "flatpickr/dist/types/instance";
import "flatpickr/dist/flatpickr.css";

interface FormProps {
    label: String | null;
    value: Date | null;
    onChange: (date: Date | null) => void;
}

export default function DatePickerInput({ label, value, onChange }: FormProps) {
    const dateInputRef = useRef<HTMLInputElement>(null);
    const dateFp = useRef<Instance | null>(null);

    useEffect(() => {
        if (!dateInputRef.current) return;

        dateFp.current = flatpickr(dateInputRef.current, {
            mode: "single",
            dateFormat: "m/d/Y",
            defaultDate: value ?? undefined,

            onChange: (selectedDates) => {
                onChange(selectedDates[0] ?? null);
            },
        });

        return () => {
            dateFp.current?.destroy();
            dateFp.current = null;
        };
    }, []);

    // populate input when value changes
    useEffect(() => {
		dateFp.current?.setDate(value ?? "", false);
    }, [value]);


    return (
        <div>
            <label className="block mb-2 text-black text-sm font-medium">
                {label}
            </label>

            <div className="relative">
                <input
                    ref={dateInputRef}
                    type="text"
                    placeholder="mm/dd/yyyy"
                    className="w-full pe-10 border border-gray-700/60 rounded-lg px-3 py-2 text-slate-700"
                />

                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-700">
                    <CalendarDays size={20} />
                </span>
            </div>
        </div>
    );
}