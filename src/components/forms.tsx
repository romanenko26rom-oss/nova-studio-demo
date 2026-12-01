"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import {
  useForm,
  type FieldError,
  type UseFormRegisterReturn,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  budgets,
  contactSchema,
  projectSchema,
  serviceOptions,
  timelines,
  type ContactFormData,
  type ProjectFormData,
} from "@/lib/validation";

type FieldProps = {
  label: string;
  binding: UseFormRegisterReturn;
  error?: FieldError;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
};
function Field({
  label,
  binding,
  error,
  type = "text",
  multiline,
  autoComplete,
}: FieldProps) {
  const id = "field-" + binding.name;
  const props = {
    ...binding,
    id,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? id + "-error" : undefined,
  };
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea {...props} />
      ) : (
        <input {...props} type={type} autoComplete={autoComplete} />
      )}
      {error && (
        <small id={id + "-error"} role="alert">
          {error.message}
        </small>
      )}
    </div>
  );
}
function Privacy({
  binding,
  error,
}: {
  binding: UseFormRegisterReturn;
  error?: FieldError;
}) {
  return (
    <>
      <label className="checkbox">
        <input type="checkbox" {...binding} aria-invalid={Boolean(error)} />
        <span>
          I acknowledge the{" "}
          <Link href="/privacy" target="_blank">
            privacy information
          </Link>
          .
        </span>
      </label>
      {error && (
        <p className="field-error" role="alert">
          {error.message}
        </p>
      )}
    </>
  );
}
function DemoNotice() {
  return (
    <p className="notice">
      Portfolio demo. Use sample details to try the form.
    </p>
  );
}
export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { privacy: false },
  });
  const [submitted, setSubmitted] = useState(false);
  if (submitted) {
    return (
      <section className="form-panel" role="status">
        <h2>Demo submission complete</h2>
        <p>Your sample message was processed in this browser.</p>
      </section>
    );
  }
  return (
    <form
      className="form-panel"
      noValidate
      onSubmit={handleSubmit(() => {
        reset();
        setSubmitted(true);
      })}
    >
      <h2>Try the contact form</h2>
      <DemoNotice />
      <div className="form-grid">
        <Field
          label="Full name"
          binding={register("fullName")}
          autoComplete="name"
          error={errors.fullName}
        />
        <Field
          label="Email address"
          binding={register("email")}
          type="email"
          autoComplete="email"
          error={errors.email}
        />
      </div>
      <div className="form-grid">
        <Field
          label="Company (optional)"
          binding={register("company")}
          autoComplete="organization"
          error={errors.company}
        />
        <Field
          label="Subject"
          binding={register("subject")}
          error={errors.subject}
        />
      </div>
      <Field
        label="Message"
        binding={register("description")}
        multiline
        error={errors.description}
      />
      <Privacy binding={register("privacy")} error={errors.privacy} />
      <button className="button button-primary" type="submit">
        Preview Submission
        <ArrowRight size={16} />
      </button>
    </form>
  );
}
const stages = [
  "Select services",
  "Project budget",
  "Timeline",
  "Project details",
  "Contact information",
  "Review and submit",
];
const stepFields: (keyof ProjectFormData)[][] = [
  ["services"],
  ["budget"],
  ["timeline"],
  ["projectName", "description", "objectives", "website", "requirements"],
  ["fullName", "email", "company", "phone", "method"],
  ["privacy"],
];
function Choices({
  legend,
  values,
  binding,
  error,
  multiple = false,
}: {
  legend: string;
  values: readonly string[];
  binding: UseFormRegisterReturn;
  error?: FieldError;
  multiple?: boolean;
}) {
  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div className="options">
        {values.map((value) => (
          <label className="option" key={value}>
            <input
              type={multiple ? "checkbox" : "radio"}
              value={value}
              {...binding}
            />
            <span>{value}</span>
          </label>
        ))}
      </div>
      {error && (
        <p className="field-error" role="alert">
          {error.message}
        </p>
      )}
    </fieldset>
  );
}
function Review({ data }: { data: ProjectFormData }) {
  const items = [
    ["Services", data.services?.join(", ")],
    ["Budget", data.budget],
    ["Timeline", data.timeline],
    ["Project name", data.projectName],
    ["Description", data.description],
    ["Objectives", data.objectives],
    ["Website", data.website],
    ["Requirements", data.requirements],
    ["Name", data.fullName],
    ["Email", data.email],
    ["Company", data.company],
    ["Phone", data.phone],
    ["Preferred contact method", data.method],
  ];
  return (
    <dl className="review-data">
      {items
        .filter(([, value]) => value)
        .map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
    </dl>
  );
}
export function ProjectInquiry() {
  const [step, setStep] = useState(0);
  const focus = useRef<HTMLHeadingElement>(null);
  const router = useRouter();
  const reduced = useReducedMotion();
  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
    defaultValues: { services: [], privacy: false, method: "" },
  });
  function move(target: number) {
    setStep(target);
    requestAnimationFrame(() => focus.current?.focus());
  }
  async function next() {
    if (await trigger(stepFields[step], { shouldFocus: true })) move(step + 1);
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    if (step < 5) {
      event.preventDefault();
      void next();
      return;
    }
    void handleSubmit(() => router.push("/start-project/confirmation/"))(event);
  }
  return (
    <div className="wizard">
      <div className="wizard-progress">
        <label htmlFor="inquiry-progress" className="eyebrow">
          Step {step + 1} of {stages.length}
        </label>
        <progress id="inquiry-progress" value={step + 1} max={stages.length} />
      </div>
      <form className="form-panel" onSubmit={submit} noValidate>
        <h2 ref={focus} tabIndex={-1}>
          {stages[step]}
        </h2>
        <DemoNotice />
        <AnimatePresence initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, y: reduced ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.15 }}
          >
            {step === 0 && (
              <Choices
                legend={stages[step]}
                values={serviceOptions}
                binding={register("services")}
                error={errors.services as FieldError}
                multiple
              />
            )}
            {step === 1 && (
              <Choices
                legend={stages[step]}
                values={budgets}
                binding={register("budget")}
                error={errors.budget}
              />
            )}
            {step === 2 && (
              <Choices
                legend={stages[step]}
                values={timelines}
                binding={register("timeline")}
                error={errors.timeline}
              />
            )}
            {step === 3 && (
              <>
                <Field
                  label="Project name"
                  binding={register("projectName")}
                  error={errors.projectName}
                />
                <Field
                  label="Project description"
                  binding={register("description")}
                  error={errors.description}
                  multiline
                />
                <Field
                  label="Business objectives"
                  binding={register("objectives")}
                  error={errors.objectives}
                  multiline
                />
                <Field
                  label="Existing website (optional)"
                  binding={register("website")}
                  type="url"
                  error={errors.website}
                />
                <Field
                  label="Relevant requirements (optional)"
                  binding={register("requirements")}
                  error={errors.requirements}
                  multiline
                />
              </>
            )}
            {step === 4 && (
              <>
                <div className="form-grid">
                  <Field
                    label="Full name"
                    binding={register("fullName")}
                    autoComplete="name"
                    error={errors.fullName}
                  />
                  <Field
                    label="Email address"
                    binding={register("email")}
                    type="email"
                    autoComplete="email"
                    error={errors.email}
                  />
                  <Field
                    label="Company (optional)"
                    binding={register("company")}
                    autoComplete="organization"
                    error={errors.company}
                  />
                  <Field
                    label="Phone (optional)"
                    binding={register("phone")}
                    type="tel"
                    autoComplete="tel"
                    error={errors.phone}
                  />
                </div>
                <label className="field">
                  Preferred contact method (optional)
                  <select {...register("method")}>
                    <option value="">No preference</option>
                    <option>Email</option>
                    <option>Phone</option>
                  </select>
                </label>
              </>
            )}
            {step === 5 && (
              <>
                <Review data={getValues()} />
                <Privacy binding={register("privacy")} error={errors.privacy} />
              </>
            )}
          </motion.div>
        </AnimatePresence>
        <div className="form-actions">
          {step > 0 ? (
            <button
              type="button"
              className="button button-secondary"
              onClick={() => move(step - 1)}
            >
              <ArrowLeft size={16} /> Back
            </button>
          ) : (
            <span />
          )}
          <button type="submit" className="button button-primary">
            {step < 5 ? "Continue" : "Finish Demo"}
            <ArrowRight size={16} />
          </button>
        </div>
      </form>
    </div>
  );
}
