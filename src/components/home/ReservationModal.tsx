"use client";

import { useState } from "react";
import { Modal, Button } from "@/components/ui";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const partySizes = [1, 2, 3, 4, 5, 6, 7, "8+"];
const timeSlots = [
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
  "10:00 PM",
];

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    partySize: "2",
    date: "",
    time: "",
    specialRequests: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    if (!formData.time) {
      newErrors.time = "Time is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleClose = () => {
    // Reset form when closing
    setFormData({
      name: "",
      email: "",
      phone: "",
      partySize: "2",
      date: "",
      time: "",
      specialRequests: "",
    });
    setErrors({});
    setIsSuccess(false);
    onClose();
  };

  // Get tomorrow's date as minimum for date picker
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Reserve a Table">
      {isSuccess ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-copper-500/20 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-copper-500"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h3 className="font-display text-2xl text-cream-50 mb-2">
            Reservation Confirmed!
          </h3>
          <p className="font-body text-cream-400 mb-6">
            We&apos;ve sent a confirmation email to {formData.email}. We look
            forward to seeing you!
          </p>
          <Button onClick={handleClose}>Close</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block font-ui text-sm text-cream-400 mb-2"
            >
              Your Name
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className={`
                w-full px-4 py-3 bg-forest-900 border rounded-lg
                font-body text-cream-50 placeholder:text-cream-600
                focus:outline-none focus:border-copper-500 transition-colors
                ${errors.name ? "border-red-500" : "border-forest-700"}
              `}
              placeholder="John Doe"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name}</p>
            )}
          </div>

          {/* Email & Phone Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="email"
                className="block font-ui text-sm text-cream-400 mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className={`
                  w-full px-4 py-3 bg-forest-900 border rounded-lg
                  font-body text-cream-50 placeholder:text-cream-600
                  focus:outline-none focus:border-copper-500 transition-colors
                  ${errors.email ? "border-red-500" : "border-forest-700"}
                `}
                placeholder="john@email.com"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="phone"
                className="block font-ui text-sm text-cream-400 mb-2"
              >
                Phone
              </label>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                className={`
                  w-full px-4 py-3 bg-forest-900 border rounded-lg
                  font-body text-cream-50 placeholder:text-cream-600
                  focus:outline-none focus:border-copper-500 transition-colors
                  ${errors.phone ? "border-red-500" : "border-forest-700"}
                `}
                placeholder="+61 400 000 000"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
              )}
            </div>
          </div>

          {/* Party Size */}
          <div>
            <label className="block font-ui text-sm text-cream-400 mb-2">
              Party Size
            </label>
            <div className="flex flex-wrap gap-2">
              {partySizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, partySize: String(size) })
                  }
                  className={`
                    px-4 py-2 rounded-lg font-ui text-sm transition-all
                    ${
                      formData.partySize === String(size)
                        ? "bg-copper-500 text-cream-50"
                        : "bg-forest-800 text-cream-400 hover:bg-forest-700"
                    }
                  `}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Date & Time Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="date"
                className="block font-ui text-sm text-cream-400 mb-2"
              >
                Date
              </label>
              <input
                type="date"
                id="date"
                min={minDate}
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className={`
                  w-full px-4 py-3 bg-forest-900 border rounded-lg
                  font-body text-cream-50
                  focus:outline-none focus:border-copper-500 transition-colors
                  [color-scheme:dark]
                  ${errors.date ? "border-red-500" : "border-forest-700"}
                `}
              />
              {errors.date && (
                <p className="mt-1 text-xs text-red-500">{errors.date}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="time"
                className="block font-ui text-sm text-cream-400 mb-2"
              >
                Time
              </label>
              <select
                id="time"
                value={formData.time}
                onChange={(e) =>
                  setFormData({ ...formData, time: e.target.value })
                }
                className={`
                  w-full px-4 py-3 bg-forest-900 border rounded-lg
                  font-body text-cream-50
                  focus:outline-none focus:border-copper-500 transition-colors
                  ${errors.time ? "border-red-500" : "border-forest-700"}
                `}
              >
                <option value="">Select time</option>
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {errors.time && (
                <p className="mt-1 text-xs text-red-500">{errors.time}</p>
              )}
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <label
              htmlFor="specialRequests"
              className="block font-ui text-sm text-cream-400 mb-2"
            >
              Special Requests (Optional)
            </label>
            <textarea
              id="specialRequests"
              rows={3}
              value={formData.specialRequests}
              onChange={(e) =>
                setFormData({ ...formData, specialRequests: e.target.value })
              }
              className="
                w-full px-4 py-3 bg-forest-900 border border-forest-700 rounded-lg
                font-body text-cream-50 placeholder:text-cream-600
                focus:outline-none focus:border-copper-500 transition-colors
                resize-none
              "
              placeholder="Allergies, special occasions, seating preferences..."
            />
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full" isLoading={isSubmitting}>
            {isSubmitting ? "Confirming..." : "Confirm Reservation"}
          </Button>
        </form>
      )}
    </Modal>
  );
}
