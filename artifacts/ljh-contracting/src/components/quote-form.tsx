import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreateQuoteRequest } from "@workspace/api-client-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(7, "Valid phone number is required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function QuoteForm({ defaultService }: { defaultService?: string }) {
  const { toast } = useToast();
  const createQuote = useCreateQuoteRequest();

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

  function onSubmit(data: FormValues) {
    createQuote.mutate(
      { data },
      {
        onSuccess: () => {
          toast({
            title: "Request Sent",
            description: "Thank you for reaching out. We'll be in touch shortly.",
          });
          form.reset();
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "Something went wrong",
            description: "Please try again or call us directly.",
          });
        },
      }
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
              <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Email (Optional)</FormLabel>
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
              <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Service Required *</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="rounded-none bg-gray-50/50 border-gray-200 focus:ring-primary">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Home Building & Consultation">Home Building &amp; Consultation</SelectItem>
                  <SelectItem value="Full Home Renovation">Full Home Renovation</SelectItem>
                  <SelectItem value="Custom Kitchen">Custom Kitchen</SelectItem>
                  <SelectItem value="Bathroom Remodel">Bathroom Remodel</SelectItem>
                  <SelectItem value="Basement Development">Basement Development</SelectItem>
                  <SelectItem value="Feature Wall / Stairs">Feature Wall &amp; Stairs</SelectItem>
                  <SelectItem value="Finish Carpentry">Finish Carpentry</SelectItem>
                  <SelectItem value="Residential & Commercial Repair">Residential &amp; Commercial Repair</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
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
          disabled={createQuote.isPending}
        >
          {createQuote.isPending ? "Submitting..." : "Get a Quote"}
        </Button>
      </form>
    </Form>
  );
}
