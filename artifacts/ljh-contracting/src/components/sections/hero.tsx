import { useState } from "react";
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
import staircaseImg from "@assets/481700750_643294031578601_7945113748569614756_n_1785191809143.jpg";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(7, "Valid phone number is required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function Hero() {
  const { toast } = useToast();
  const createQuote = useCreateQuoteRequest();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service: "",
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
    <section className="relative min-h-[90vh] flex items-stretch bg-secondary overflow-hidden">
      <div className="absolute inset-0 w-full h-full flex lg:hidden opacity-10">
        <img src={staircaseImg} alt="Staircase" className="w-full h-full object-cover" />
      </div>

      <div className="container mx-auto px-4 flex flex-col lg:flex-row relative z-10">
        {/* Left Side: Copy and Form */}
        <div className="w-full lg:w-5/12 py-16 lg:py-24 flex flex-col justify-center lg:pr-12 xl:pr-16">
          <div className="mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <span className="inline-block py-1 px-3 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
              Premium Contracting
            </span>
            <h1 className="text-5xl lg:text-6xl font-serif text-primary leading-[1.1] mb-6">
              Confident Craftsmanship. Flawless Finish.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We specialize in high-end residential renovations. From custom kitchens to complete home transformations, our work speaks for itself.
            </p>
          </div>

          {/* Quote Form */}
          <div id="quote-section" className="bg-white p-8 shadow-xl shadow-black/5 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-150">
            <h3 className="text-2xl font-serif mb-6">Request a Consultation</h3>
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
                          <Input placeholder="John Doe" className="rounded-none bg-gray-50/50 border-gray-200 focus-visible:ring-primary" {...field} />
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
                          <Input placeholder="(587) 555-0148" className="rounded-none bg-gray-50/50 border-gray-200 focus-visible:ring-primary" {...field} />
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
                        <Input type="email" placeholder="john@example.com" className="rounded-none bg-gray-50/50 border-gray-200 focus-visible:ring-primary" {...field} />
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
                          <SelectItem value="Full Home Renovation">Full Home Renovation</SelectItem>
                          <SelectItem value="Custom Kitchen">Custom Kitchen</SelectItem>
                          <SelectItem value="Bathroom Remodel">Bathroom Remodel</SelectItem>
                          <SelectItem value="Basement Development">Basement Development</SelectItem>
                          <SelectItem value="Feature Wall / Stairs">Feature Wall & Stairs</SelectItem>
                          <SelectItem value="Finish Carpentry">Finish Carpentry</SelectItem>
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
                          placeholder="Tell us a bit about your project..." 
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
          </div>
        </div>

        {/* Right Side: Grand Image */}
        <div className="hidden lg:block lg:w-7/12 absolute right-0 top-0 h-full">
          <img 
            src={staircaseImg} 
            alt="Grand curved staircase with chandelier" 
            className="w-full h-full object-cover object-center animate-in fade-in duration-1000 delay-300"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-transparent to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
}
