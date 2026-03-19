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
import { CheckCircle2, FileText, Loader2, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { useSubmitRegistration } from "../hooks/useQueries";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const CATEGORIES = [
  "PhD Student",
  "Postdoctoral Researcher",
  "Faculty / Academic",
  "Industry Professional",
  "Other",
];

export default function RegistrationSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  const { mutateAsync: submitReg, isPending } = useSubmitRegistration();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("");
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (file && file.type !== "application/pdf") {
      toast.error("Please upload a PDF file only.");
      return;
    }
    setPdfFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !category) {
      toast.error("Please fill in all required fields.");
      return;
    }

    let abstractBlob: ExternalBlob | null = null;
    if (pdfFile) {
      const bytes = new Uint8Array(await pdfFile.arrayBuffer());
      abstractBlob = ExternalBlob.fromBytes(bytes);
    }

    try {
      await submitReg({
        name: name.trim(),
        email: email.trim(),
        category,
        abstractBlob,
      });
      setSuccess(true);
      toast.success("Registration submitted successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Submission failed. Please try again.");
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setCategory("");
    setPdfFile(null);
    setSuccess(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <section id="registration" className="bg-offwhite py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`fade-in ${isVisible ? "visible" : ""} text-center mb-12`}
        >
          <span className="text-xs font-semibold tracking-widest text-moss uppercase">
            Participate
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-4">
            Conference Registration
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Register now to secure your place at the Platinum Jubilee
            International Conference. Early registration is encouraged to
            facilitate proper arrangements.
          </p>
        </div>

        {/* Form card */}
        <div
          className={`fade-in ${isVisible ? "visible" : ""} bg-white rounded-2xl shadow-card p-8`}
          style={{ transitionDelay: "0.15s" }}
          data-ocid="registration.panel"
        >
          {success ? (
            <div
              className="text-center py-8"
              data-ocid="registration.success_state"
            >
              <div className="w-16 h-16 rounded-full bg-moss/10 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-8 h-8 text-moss" />
              </div>
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-2">
                Registration Successful!
              </h3>
              <p className="text-muted-foreground mb-6">
                Thank you for registering. A confirmation will be sent to your
                email address.
              </p>
              <Button
                onClick={resetForm}
                variant="outline"
                className="border-moss text-moss hover:bg-moss/10"
              >
                Register Another Participant
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="reg-name" className="text-sm font-medium">
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="reg-name"
                    placeholder="Dr. Firstname Lastname"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isPending}
                    required
                    autoComplete="name"
                    data-ocid="registration.name_input"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="reg-email" className="text-sm font-medium">
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="reg-email"
                    type="email"
                    placeholder="you@institution.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isPending}
                    required
                    autoComplete="email"
                    data-ocid="registration.input"
                  />
                </div>
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="reg-category" className="text-sm font-medium">
                  Participant Category{" "}
                  <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={category}
                  onValueChange={setCategory}
                  disabled={isPending}
                >
                  <SelectTrigger
                    id="reg-category"
                    data-ocid="registration.select"
                  >
                    <SelectValue placeholder="Select your category" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Abstract PDF Upload */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  Abstract Submission{" "}
                  <span className="text-muted-foreground font-normal">
                    (Optional — PDF only)
                  </span>
                </Label>
                <label
                  htmlFor="abstract-pdf"
                  className="block border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-moss/50 hover:bg-moss/5 transition-colors"
                  data-ocid="registration.dropzone"
                >
                  <input
                    ref={fileInputRef}
                    id="abstract-pdf"
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={handleFileChange}
                    disabled={isPending}
                    data-ocid="registration.upload_button"
                  />
                  {pdfFile ? (
                    <div className="flex items-center justify-center gap-3 text-sm">
                      <FileText className="w-5 h-5 text-moss flex-shrink-0" />
                      <span className="font-medium text-foreground truncate max-w-xs">
                        {pdfFile.name}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPdfFile(null);
                          if (fileInputRef.current)
                            fileInputRef.current.value = "";
                        }}
                        className="text-muted-foreground hover:text-destructive transition-colors flex-shrink-0"
                        aria-label="Remove file"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <Upload className="w-7 h-7 text-muted-foreground mx-auto" />
                      <p className="text-sm text-muted-foreground">
                        <span className="text-moss font-medium">
                          Click to upload
                        </span>{" "}
                        your abstract PDF
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PDF format · Max 10 MB
                      </p>
                    </div>
                  )}
                </label>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={isPending}
                className="w-full bg-moss hover:bg-moss-light text-white h-12 text-base font-semibold rounded-xl"
                data-ocid="registration.submit_button"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Submitting…
                  </>
                ) : (
                  "Submit Registration"
                )}
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                By registering, you confirm that the information provided is
                accurate. Registration is subject to review by the organising
                committee.
              </p>
            </form>
          )}
        </div>

        {/* Important dates note */}
        <div
          className={`fade-in ${isVisible ? "visible" : ""} mt-8 grid sm:grid-cols-3 gap-4 text-center`}
          style={{ transitionDelay: "0.3s" }}
        >
          {[
            { label: "Abstract Submission Deadline", date: "30 June 2026" },
            { label: "Notification of Acceptance", date: "31 July 2026" },
            { label: "Early Bird Registration", date: "31 August 2026" },
          ].map(({ label, date }) => (
            <div
              key={label}
              className="bg-white rounded-xl p-4 shadow-xs border border-border"
            >
              <div className="text-xs text-muted-foreground mb-1">{label}</div>
              <div className="text-sm font-semibold text-moss font-playfair">
                {date}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
