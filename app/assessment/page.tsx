"use client";
import { Country, ProspectVisa } from "@/types";
import { useState } from "react";
import Image from "next/image";
import {
  TextInput,
  SelectInput,
  CheckboxList,
  FileInput,
} from "@/components/input";
import Button from "@/components/button/Button";

export default function Assessment() {
  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrors([]);
    const fd = new FormData(e.currentTarget);
    setSubmitting(true);
    const res = await fetch("/api/prospects", { method: "POST", body: fd });
    setSubmitting(false);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setErrors(j?.missing ?? ["Unknown error"]);
      return;
    }
    window.location.href = "/confirmation";
  }

  return (
    <>
      <section className="hero py-12">
        <div className="max-w-xl mx-auto px-6">
          <div className="logo mb-8">
            <Image src="/alma.png" alt="Alma Logo" width={60} height={20} />
          </div>
          <h1 className="text-4xl font-bold pb-16 leading-tight">
            Get An Assessment
            <br />
            Of Your Immigration Case
          </h1>
        </div>
      </section>

      <div className="flex flex-col items-center justify-center mt-12 mb-4">
        <form className="w-full max-w-xl mx-auto px-6" onSubmit={onSubmit}>
          <Image
            className="text-center mx-auto pb-4"
            src="/icons/document.png"
            alt="Purple Document"
            width={50}
            height={50}
          />
          <div className="mb-8 text-center">
            <p className="font-bold text-xl">
              Want to understand your visa options?
            </p>
            <p className="font-semibold text-medium mt-4">
              Submit the form below and our team of experienced attorneys will
              review your information and send a preliminary assessment of your
              case based on your goals.
            </p>
          </div>
          <div className="mt-6">
            <TextInput
              label="First Name"
              name="firstName"
              required
              error={errors.includes("firstName") ? "Required" : undefined}
            />
          </div>
          <div className="mt-6">
            <TextInput
              label="Last Name"
              name="lastName"
              required
              error={errors.includes("lastName") ? "Required" : undefined}
            />
          </div>
          <div className="mt-6">
            <TextInput
              label="Email"
              name="email"
              type="email"
              required
              error={errors.includes("email") ? "Invalid email" : undefined}
            />
          </div>
          <div className="mt-6">
            <SelectInput
              label="Country of Citizenship"
              name="country"
              required
              options={Object.values(Country).map((country) => ({
                label: country,
                value: country,
              }))}
              error={errors.includes("country") ? "Required" : undefined}
            />
          </div>
          <div className="mt-6">
            <TextInput
              label="LinkedIn / Personal Website URL"
              name="linkedin"
              placeholder="https://linkedin.com/in/..."
              required
              error={errors.includes("linkedin") ? "Required" : undefined}
            />
          </div>

          <div className="mt-6">
            <Image
              className="text-center mx-auto"
              src="/icons/dice.png"
              alt="Purple Dice"
              width={50}
              height={50}
            />
            <span className="center font-bold text-xl mb-4">
              Visa categories of interest?
            </span>
            <CheckboxList
              name="visas"
              options={Object.values(ProspectVisa).map((visa) => ({
                label: visa === ProspectVisa.Unknown ? "I don't know" : visa,
                value: visa,
              }))}
              error={
                errors.includes("visas") ? "Select at least one" : undefined
              }
            />
          </div>

          <div className="mt-6">
            <FileInput
              label="Resume / CV (PDF or DOC)"
              name="resume"
              accept=".pdf,.doc,.docx"
              required
              error={errors.includes("resume") ? "Required" : undefined}
            />
          </div>

          <div className="mt-6">
            <Image
              className="text-center mx-auto"
              src="/icons/heart.png"
              alt="Alma Heart"
              width={50}
              height={50}
            />
            <span className="center font-bold text-xl mb-4">
              How can we help you?
            </span>
            <TextInput
              label="What is your current status and when does it expire? What is your past immigration history? Are you looking for long-term permanent residency or short-term employment visa or both? Are there any timeline considerations?"
              name="message"
              required
              multiline
              error={errors.includes("message") ? "Required" : undefined}
            />
          </div>

          <div className="mt-8">
            <Button
              className="w-full bg-black text-white rounded-md py-2 font-medium hover:bg-gray-800 disabled:opacity-50"
              disabled={submitting}
            >
              {submitting ? "Submitting…" : "Submit"}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}
