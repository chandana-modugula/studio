
'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { suggestConsultationTopics } from '@/ai/flows/ai-recommended-consultation-topics';
import { Sparkles, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

const formSchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  industry: z.string().min(2, 'Industry is required'),
  currentCloudUsage: z.string().optional(),
  needsAndChallenges: z.string().min(10, 'Please describe your needs or challenges in at least 10 characters'),
});

type FormValues = z.infer<typeof formSchema>;

export const ConsultationForm: React.FC = () => {
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [suggestedTopics, setSuggestedTopics] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: '',
      industry: '',
      currentCloudUsage: '',
      needsAndChallenges: '',
    },
  });

  const getAiSuggestions = async () => {
    const values = form.getValues();
    if (!values.needsAndChallenges || values.needsAndChallenges.length < 10) {
      toast({
        title: "Missing details",
        description: "Please describe your needs and challenges first for better AI suggestions.",
        variant: "destructive"
      });
      return;
    }

    setIsAiLoading(true);
    try {
      const result = await suggestConsultationTopics({
        companyName: values.companyName,
        industry: values.industry,
        currentCloudUsage: values.currentCloudUsage,
        needsAndChallenges: values.needsAndChallenges,
      });
      setSuggestedTopics(result.suggestedTopics);
    } catch (error) {
      toast({
        title: "AI Suggestion Failed",
        description: "We couldn't generate suggestions at this time. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  async function onSubmit(data: FormValues) {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitted(true);
    toast({
      title: "Success",
      description: "Your consultation request has been sent! Our team will reach out soon.",
    });
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center space-y-4 glass-card rounded-2xl">
        <div className="bg-primary/20 p-4 rounded-full">
          <CheckCircle2 className="w-12 h-12 text-primary" />
        </div>
        <h3 className="text-2xl font-headline font-bold">Request Received</h3>
        <p className="text-muted-foreground max-w-sm">
          Thank you for choosing AetherCloud. A cloud specialist will contact you within 24 hours to discuss your infrastructure needs.
        </p>
        <Button onClick={() => setSubmitted(false)} variant="outline">Request Another</Button>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 md:p-8 rounded-2xl max-w-2xl w-full mx-auto">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-accent" />
        <h3 className="text-xl font-headline font-bold">Smart Consultation Planner</h3>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="companyName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Aether Inc." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="industry"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Industry</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Fintech, Healthcare" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="needsAndChallenges"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Needs & Challenges</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Describe your current pain points, migration goals, or technical requirements..." 
                    className="min-h-[120px]"
                    {...field} 
                  />
                </FormControl>
                <FormDescription>
                  Tell us about your business goals to get AI-powered topic recommendations.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex flex-col gap-4">
            <Button 
              type="button" 
              variant="outline" 
              className="w-fit gap-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground"
              onClick={getAiSuggestions}
              disabled={isAiLoading}
            >
              {isAiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Generate AI Topics
            </Button>

            {suggestedTopics.length > 0 && (
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <p className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <Sparkles className="w-3 h-3" /> Recommended Discussion Topics:
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestedTopics.map((topic, i) => (
                    <Badge key={i} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Button type="submit" className="w-full h-12 text-lg font-headline">
            Request Consultation
          </Button>
        </form>
      </Form>
    </div>
  );
};
