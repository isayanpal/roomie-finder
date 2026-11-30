"use client";

import type React from "react";

import PageHeader from "@/components/layout/page-header";
import PageShell from "@/components/layout/page-shell";
import StateCard from "@/components/layout/state-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormData } from "@/constants/interfaces";
import { createClient } from "@/utils/supabase/client";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Briefcase,
  Cigarette,
  Home,
  Loader2,
  MapPin,
  Moon,
  Pencil,
  Save,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { IoMdPerson } from "react-icons/io";
import { MdCleaningServices } from "react-icons/md";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};


type Option = { val: string; label: string };

const genderOptions: Option[] = [
  { val: "male", label: "Male" },
  { val: "female", label: "Female" },
  { val: "non-binary", label: "Non-Binary" },
  { val: "prefer-not-say", label: "Prefer not to say" },
];

const cleanlinessOptions: Option[] = [
  { val: "neat", label: "Very Neat" },
  { val: "average", label: "Average" },
  { val: "messy", label: "Relaxed" },
];

const sleepOptions: Option[] = [
  { val: "yes", label: "Night Owl 🦉" },
  { val: "no", label: "Early Bird 🌅" },
];

const smokingOptions: Option[] = [
  { val: "yes", label: "Yes" },
  { val: "no", label: "No" },
];

function SectionTitle({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ebd060] to-[#d2b53b] shadow-[0_10px_24px_-10px_rgba(210,181,59,0.9)]">
        <Icon className="h-6 w-6 text-white" />
      </div>
      <div>
        <h2 className="text-xl font-bold tracking-tight text-[#100e06]">
          {title}
        </h2>
        <p className="text-sm text-[#100e06]/55">{description}</p>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  icon: Icon,
  className = "",
  children,
}: {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`space-y-2.5 ${className}`}>
      <Label htmlFor={id} className="ml-1 flex items-center gap-2">
        <Icon className="h-3.5 w-3.5 text-[#bfa32a]" /> {label}
      </Label>
      {children}
    </div>
  );
}

function OptionSelect({
  id,
  value,
  options,
  disabled,
  onChange,
}: {
  id: string;
  value: string;
  options: Option[];
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger id={id}>
        <SelectValue placeholder="Select..." />
      </SelectTrigger>
      <SelectContent>
        {options.map((opt) => (
          <SelectItem key={opt.val} value={opt.val}>
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

const supabase = createClient();

const emptyForm: FormData = {
  location: "",
  gender: "",
  occupation: "",
  preferences: { cleanliness: "", nightOwl: "", smoker: "" },
};

export default function PreferencesPage() {
  const router = useRouter();
  const [form, setForm] = useState<FormData>(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const savedForm = useRef<FormData>(emptyForm);

  useEffect(() => {
    const loadPreferences = async () => {
      setLoading(true);
      setError(null);
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) return router.push("/auth");

        // load existing prefs
        const res = await fetch("/api/preferences");
        if (res.ok) {
          const p: FormData = await res.json();
          const loaded: FormData = {
            location: p.location || "",
            gender: p.gender || "",
            occupation: p.occupation || "",
            preferences: {
              cleanliness: p.preferences?.cleanliness || "",
              nightOwl: p.preferences?.nightOwl || "",
              smoker: p.preferences?.smoker || "",
            },
          };
          setForm(loaded);
          savedForm.current = loaded;
        } else if (res.status === 401) {
          setError("Session expired or unauthorized. Please log in again.");
          router.push("/auth");
        } else {
          const errorData = await res.json();
          setError(
            `Failed to load preferences: ${errorData.error || res.statusText}`
          );
          console.error("Failed to load preferences:", errorData);
        }
      } catch (err: any) {
        console.error("Error loading preferences:", err);
        setError(`An unexpected error occurred: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    loadPreferences();
  }, [router]);

  const handleInputChange = (name: string, value: string) => {
    if (["cleanliness", "nightOwl", "smoker"].includes(name)) {
      setForm((f) => ({
        ...f,
        preferences: { ...f.preferences, [name]: value },
      }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !form.location.trim() ||
      !form.gender.trim() ||
      !form.occupation.trim() ||
      !form.preferences.cleanliness.trim() ||
      !form.preferences.nightOwl.trim() ||
      !form.preferences.smoker.trim()
    ) {
      toast.error("Please fill in all fields before submitting.");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/preferences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        toast.success("Preferences saved successfully!");
        savedForm.current = form;
        setIsEditing(false);
        router.push("/match");
      } else if (res.status === 401) {
        toast.error("Session expired or unauthorized. Please log in again.");
        router.push("/auth");
      } else {
        const errorData = await res.json();
        toast.error(
          `Failed to save preferences: ${errorData.error || res.statusText}`
        );
        console.error("Failed to save preferences:", errorData);
      }
    } catch (err: any) {
      console.error("Error saving preferences:", err);
      toast.error(`An unexpected error occurred while saving: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const requiredValues = [
    form.location,
    form.gender,
    form.occupation,
    form.preferences.cleanliness,
    form.preferences.nightOwl,
    form.preferences.smoker,
  ];
  const completed = requiredValues.filter((v) => v.trim()).length;
  const progress = Math.round((completed / requiredValues.length) * 100);

  if (loading) {
    return (
      <PageShell width="max-w-3xl">
        <StateCard tone="loading" title="Loading your preferences..." />
      </PageShell>
    );
  }

  if (error) {
    return (
      <PageShell width="max-w-3xl">
        <StateCard
          tone="error"
          icon={AlertCircle}
          title="Something went wrong"
          description={error}
        >
          <Button asChild variant="gold" size="xl" className="w-full">
            <Link href="/auth">Go to Login</Link>
          </Button>
        </StateCard>
      </PageShell>
    );
  }

  return (
    <PageShell width="max-w-3xl">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <PageHeader
            backHref="/"
            backLabel="Back to Home"
            eyebrow="Preferences"
            title="Curate Your"
            accent="Vibe"
            description="Tell us what makes you tick so we can find your perfect match."
          />
        </motion.div>

        {/* Main form card */}
        <motion.div
          variants={itemVariants}
          className="relative overflow-hidden rounded-[2rem] border border-[#ebd98d]/40 bg-white/60 shadow-[0_40px_100px_-50px_rgba(16,14,6,0.3)] backdrop-blur-xl"
        >
          {/* Completion progress */}
          <div className="border-b border-[#ebd98d]/30 bg-white/40 px-6 py-4 md:px-10">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold">
              <span className="uppercase tracking-wider text-[#100e06]/50">
                Profile completion
              </span>
              <span className="text-[#8a7420]">
                {completed}/{requiredValues.length}
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-[#100e06]/[0.06]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#ebd060] to-[#d2b53b]"
                initial={false}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-12 p-6 md:p-10"
          >
            {/* Section 1: Basic Info */}
            <section>
              <SectionTitle
                icon={User}
                title="The Basics"
                description="A little about you"
              />

              <div className="grid gap-6 md:grid-cols-2">
                <Field id="location" label="Location" icon={MapPin}>
                  <Input
                    id="location"
                    name="location"
                    value={form.location}
                    onChange={(e) =>
                      handleInputChange("location", e.target.value)
                    }
                    placeholder="Where do you live?"
                    disabled={!isEditing}
                  />
                </Field>

                <Field id="gender" label="Gender" icon={IoMdPerson}>
                  <OptionSelect
                    id="gender"
                    value={form.gender}
                    options={genderOptions}
                    disabled={!isEditing}
                    onChange={(value) => handleInputChange("gender", value)}
                  />
                </Field>

                <Field
                  id="occupation"
                  label="Occupation"
                  icon={Briefcase}
                  className="md:col-span-2"
                >
                  <Input
                    id="occupation"
                    name="occupation"
                    value={form.occupation}
                    onChange={(e) =>
                      handleInputChange("occupation", e.target.value)
                    }
                    placeholder="e.g. Graphic Designer"
                    disabled={!isEditing}
                  />
                </Field>
              </div>
            </section>

            {/* Section 2: Lifestyle */}
            <section>
              <SectionTitle
                icon={Home}
                title="Lifestyle"
                description="How you like to live"
              />

              <div className="grid gap-6 md:grid-cols-3">
                <Field
                  id="cleanliness"
                  label="Cleanliness"
                  icon={MdCleaningServices}
                >
                  <OptionSelect
                    id="cleanliness"
                    value={form.preferences.cleanliness}
                    options={cleanlinessOptions}
                    disabled={!isEditing}
                    onChange={(value) =>
                      handleInputChange("cleanliness", value)
                    }
                  />
                </Field>

                <Field id="nightOwl" label="Sleep Schedule" icon={Moon}>
                  <OptionSelect
                    id="nightOwl"
                    value={form.preferences.nightOwl}
                    options={sleepOptions}
                    disabled={!isEditing}
                    onChange={(value) => handleInputChange("nightOwl", value)}
                  />
                </Field>

                <Field id="smoker" label="Smoking" icon={Cigarette}>
                  <OptionSelect
                    id="smoker"
                    value={form.preferences.smoker}
                    options={smokingOptions}
                    disabled={!isEditing}
                    onChange={(value) => handleInputChange("smoker", value)}
                  />
                </Field>
              </div>
            </section>

            {/* Actions */}
            <div className="flex flex-col gap-3 border-t border-[#100e06]/[0.07] pt-8 sm:flex-row">
              {isEditing ? (
                <Button
                  type="button"
                  variant="soft"
                  size="xl"
                  onClick={() => {
                    setForm(savedForm.current);
                    setIsEditing(false);
                  }}
                  className="sm:w-40"
                >
                  <X className="h-4 w-4" />
                  Cancel
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="soft"
                  size="xl"
                  onClick={() => setIsEditing(true)}
                  className="sm:w-40"
                >
                  <Pencil className="h-4 w-4" />
                  Click to Edit
                </Button>
              )}
              <Button
                type="submit"
                variant="gold"
                size="xl"
                disabled={saving || !isEditing}
                className="flex-1 disabled:translate-y-0 disabled:opacity-50 disabled:shadow-none"
              >
                {saving ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Saving your profile...
                  </>
                ) : (
                  <>
                    <Save className="h-5 w-5" />
                    Save Preferences & Find Match
                  </>
                )}
              </Button>
            </div>
          </form>
        </motion.div>

        {/* Footer link */}
        <motion.div variants={itemVariants} className="mt-8 text-center">
          <Link
            href="/match"
            className="inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 font-medium text-[#8a7420] transition-colors hover:border-[#d2b53b]/60 hover:text-[#100e06]"
          >
            Skip for now and browse matches <span aria-hidden="true">→</span>
          </Link>
        </motion.div>
      </motion.div>
    </PageShell>
  );
}
