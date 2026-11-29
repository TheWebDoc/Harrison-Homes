import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(7, "Valid phone number is required"),
  email: z.string().email("Valid email address is required"),
  service: z.string().optional(),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function QuoteForm({ defaultService }: { defaultService?: string }) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service: defaultService ?? "",
      message: "",
    },
  });

  async function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    try {
      // Netlify Forms: POST urlencoded data to any path on the same origin
      const body = new URLSearchParams({
        "form-name": "contact",
        "bot-field": "",
        name: data.name,
        phone: data.phone,
        email: data.email,
        service: data.service ?? "",
        message: data.message ?? "",
      });
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`Form submission failed: ${res.status}`);
      setIsSuccess(true);
      form.reset();
    } catch {
      toast({
        variant: "destructive",
        title: "Something went wrong",
        description: "Please try again or call us directly at (780) 263-5501.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 bg-gray-50 border border-gray-100 min-h-[400px]">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-serif text-primary mb-3">Request Received</h3>
        <p className="text-muted-foreground mb-8 max-w-md">
          Thank you for reaching out. We will review your project details and get back to you shortly to discuss the next steps.
        </p>
        <Button 
          variant="outline" 
          onClick={() => setIsSuccess(false)}
          className="uppercase tracking-widest text-xs rounded-none h-12 px-8"
        >
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Name *</FormLabel>
                <FormControl>
                  <Input className="rounded-none bg-gray-50/50 border-gray-200 focus-visible:ring-primary" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Phone *</FormLabel>
                <FormControl>
                  <Input type="tel" className="rounded-none bg-gray-50/50 border-gray-200 focus-visible:ring-primary" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Email *</FormLabel>
              <FormControl>
                <Input type="email" className="rounded-none bg-gray-50/50 border-gray-200 focus-visible:ring-primary" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="service"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Service Required</FormLabel>
              <FormControl>
                <select
                  {...field}
                  className="flex h-9 w-full items-center justify-between rounded-none border border-gray-200 bg-gray-50/50 px-3 py-2 text-sm text-foreground shadow-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  <option value="">Select a service</option>
                  <option value="Home Building & Consultation">Home Building &amp; Consultation</option>
                  <option value="Full Home Renovation">Full Home Renovation</option>
                  <option value="Custom Kitchen">Custom Kitchen</option>
                  <option value="Bathroom Remodel">Bathroom Remodel</option>
                  <option value="Basement Development">Basement Development</option>
                  <option value="Feature Wall / Stairs">Feature Wall &amp; Stairs</option>
                  <option value="Finish Carpentry">Finish Carpentry</option>
                  <option value="Residential & Commercial Repair">Residential &amp; Commercial Repair</option>
                  <option value="Other">Other</option>
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Project Details</FormLabel>
              <FormControl>
                <Textarea
                  className="resize-none rounded-none bg-gray-50/50 border-gray-200 focus-visible:ring-primary h-24"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full h-12 rounded-none font-semibold uppercase tracking-widest text-xs"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Get a Quote"}
        </Button>
      </form>
    </Form>
  );
}
