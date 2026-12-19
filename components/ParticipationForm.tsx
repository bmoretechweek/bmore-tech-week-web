import { InquiryForm } from "@/components/InquiryForm";

export function ParticipationForm({ subject, question, options, label }: {
  subject: string;
  question: string;
  options: string[];
  label: string;
}) {
  return (
    <InquiryForm subject={subject} submitLabel="Prepare Email" fields={[
      { name: "name", label: "Your name", required: true, autoComplete: "name" },
      { name: "organization", label: "Organization", required: true, autoComplete: "organization" },
      { name: "email", label: "Contact email", type: "email", required: true, autoComplete: "email" },
      { name: "interest", label, options, type: "select", required: true },
      { name: "details", label: question, type: "textarea", required: true },
    ]} />
  );
}
