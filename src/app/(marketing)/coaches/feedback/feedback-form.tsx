"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useServerAction } from "zsa-react"
import { toast } from "sonner"
import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  createCoachFeedbackSchema,
  type CoachFeedbackFormData,
  type FeedbackQuestionConfig,
} from "@/schemas/coach-feedback.schema"
import { submitCoachFeedbackAction } from "./feedback.action"
import { CheckCircle2 } from "lucide-react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { emptyFeedbackValues, useFeedbackDraft } from "./use-feedback-draft"

interface CoachOption {
  id: string
  name: string
  /** Reviews received this month */
  reviewCount: number
}

export function FeedbackForm({ coaches, questions }: { coaches: CoachOption[]; questions: FeedbackQuestionConfig[] }) {
  const [isSuccess, setIsSuccess] = useState(false)
  const router = useRouter()

  const coachFeedbackSchema = createCoachFeedbackSchema({
    coachIds: coaches.map((c) => c.id),
    questions,
  })

  const form = useForm<CoachFeedbackFormData>({
    resolver: zodResolver(coachFeedbackSchema),
    defaultValues: emptyFeedbackValues(questions),
  })

  const { savedAt, isRestored, clearDraft } = useFeedbackDraft({
    form,
    coachIds: coaches.map((c) => c.id),
    questions,
  })

  function clearForm() {
    clearDraft()
    form.reset(emptyFeedbackValues(questions))
  }

  const selectedReviewer = form.watch("reviewerCoachId")

  const { execute: submitFeedback, isPending } = useServerAction(
    submitCoachFeedbackAction,
    {
      onError: (error) => {
        toast.dismiss()
        toast.error(error.err?.message || "Failed to submit feedback")
      },
      onStart: () => {
        toast.loading("Submitting feedback...")
      },
      onSuccess: () => {
        toast.dismiss()
        toast.success("Feedback submitted successfully!")
        clearForm()
        setIsSuccess(true)
        // Pull fresh review counts for "Submit Another"
        router.refresh()
      },
    }
  )

  const handleSubmit = async (data: CoachFeedbackFormData) => {
    await submitFeedback(data)
  }

  if (isSuccess) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-8 space-y-4">
            <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto" />
            <h2 className="text-2xl font-bold">Thank You!</h2>
            <p className="text-muted-foreground">
              Your feedback has been submitted successfully.
            </p>
            <Button
              onClick={() => {
                setIsSuccess(false)
                clearForm()
              }}
              variant="outline"
            >
              Submit Another
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-8"
          >
            <div className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
              <p aria-live="polite">
                {savedAt
                  ? `${isRestored ? "Restored your saved draft. " : ""}Draft saved on this device at ${new Date(savedAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`
                  : "Your answers save automatically on this device."}
              </p>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button type="button" variant="outline" size="sm" className="shrink-0">
                    Clear form
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Clear the whole form?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This erases every answer and the saved draft on this device. It can&apos;t be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={clearForm}>Clear form</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>

            {/* Coach Selection */}
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="reviewerCoachId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Name</FormLabel>
                    <Select
                      // Radix Select emits "" when its value is set programmatically (draft restore), which would wipe it.
                      onValueChange={(value) => value && field.onChange(value)}
                      value={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your name" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {coaches.map((coach) => (
                          <SelectItem key={coach.id} value={coach.id}>
                            {coach.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="reviewedCoachId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Coach Being Reviewed</FormLabel>
                    <Select
                      // Radix Select emits "" when its value is set programmatically (draft restore), which would wipe it.
                      onValueChange={(value) => value && field.onChange(value)}
                      value={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a coach" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {coaches
                          .filter(
                            (coach) => coach.id !== selectedReviewer
                          )
                          .map((coach) => (
                            <SelectItem key={coach.id} value={coach.id}>
                              {coach.name} ({coach.reviewCount} {coach.reviewCount === 1 ? "review" : "reviews"})
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                    <FormDescription>Counts show reviews received this month.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Dynamic Feedback Sections */}
            {questions.map((question) => (
              <div key={question.id} className="space-y-4">
                <h3 className="text-lg font-semibold">{question.label}</h3>
                <p className="text-sm text-muted-foreground">{question.description}</p>
                {Array.from({ length: question.itemCount }).map((_, index) => (
                  <FormField
                    key={`${question.id}-${index}`}
                    control={form.control}
                    name={`answers.${question.id}.${index}`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>#{index + 1}</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder={question.placeholder}
                            className="resize-none"
                            rows={2}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
              </div>
            ))}

            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Submitting..." : "Submit Feedback"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
