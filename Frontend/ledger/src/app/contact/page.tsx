"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "@/components/FormInput";
import { PageHero, Surface } from "@/components/TemplateUI";

// Define validation schema
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

// Derive TypeScript types from schema
type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    console.log("Contact Form Submitted:", data);
    alert("Message Sent Successfully!");
    reset(); // Reset form after successful submission
  };

  return (
    <main className="space-y-6 py-4">
      <PageHero
        eyebrow="Contact"
        title="Send the team a message"
        description="This keeps the working contact form, but presents it in the same polished visual system as the rest of the site."
        chips={["Validated by Zod", "Accessible form", "Reusable inputs"]}
      />

      <Surface className="mx-auto max-w-2xl p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <FormInput
            label="Name"
            name="name"
            register={register}
            error={errors.name}
            placeholder="Enter your name"
          />

          <FormInput
            label="Email"
            name="email"
            type="email"
            register={register}
            error={errors.email}
            placeholder="your.email@example.com"
          />

          <div className="mb-3">
            <label htmlFor="message" className="block mb-1 font-medium text-gray-700">
              Message
            </label>
            <textarea
              id="message"
              {...register("message")}
              rows={5}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
              placeholder="Enter your message (at least 10 characters)"
              className={`w-full border p-2 rounded focus:outline-none focus:ring-2 resize-vertical ${
                errors.message
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-500"
              }`}
            />
            {errors.message && (
              <p id="message-error" className="text-red-500 text-sm mt-1" role="alert">
                {errors.message.message}
              </p>
            )}
          </div>

          <button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-amber-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50">
            {isSubmitting ? "Sending..." : "Submit"}
          </button>
        </form>

        <div className="mt-6 rounded-3xl border border-blue-200 bg-blue-50 p-4">
          <h2 className="font-semibold text-blue-900 mb-2">Form features</h2>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>Reusable FormInput component for name and email</li>
            <li>Custom textarea with validation for message</li>
            <li>Schema-based validation using Zod</li>
            <li>Accessibility attributes for screen readers</li>
            <li>Form reset after successful submission</li>
          </ul>
        </div>
      </Surface>
    </main>
  );
}
