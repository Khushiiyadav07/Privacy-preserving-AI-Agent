import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long.'),
})

export function LoginPlaceholderCard() {
  const [searchParams] = useSearchParams()
  const isGetStarted = searchParams.get('mode') === 'get-started'
  const [submittedEmail, setSubmittedEmail] = useState(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = (data) => {
    setSubmittedEmail(data.email)
  }

  return (
    <Card className="w-full max-w-md border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-lg shadow-slate-900/5 dark:shadow-black/30">
      <CardHeader className="space-y-1.5 pb-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-cyan)]">
          Workspace Access
        </p>
        <CardTitle className="text-2xl font-bold text-[var(--text-primary)]">
          {isGetStarted ? 'Get Started' : 'Sign in to Workspace'}
        </CardTitle>
        <CardDescription className="text-[var(--text-secondary)]">
          Access the Privacy-Preserving AI Browser Agent workspace once backend
          authentication is connected.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
          This is a frontend placeholder route. Authentication, session
          management, and live browser automation will be integrated in later
          phases.
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              autoComplete="email"
              {...register('email')}
            />
            {errors.email && (
              <p className="text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter at least 8 characters"
              autoComplete="current-password"
              {...register('password')}
            />
            {errors.password && (
              <p className="text-xs text-red-500">{errors.password.message}</p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full rounded-full bg-[var(--accent-blue)] text-white hover:brightness-110 dark:bg-[#00B8E8] dark:text-[#0B102B] dark:font-semibold"
            size="lg"
          >
            {isGetStarted ? 'Continue Setup' : 'Sign In'}
          </Button>
        </form>

        {submittedEmail && (
          <div className="rounded-lg border border-[var(--accent-cyan)]/40 bg-[var(--accent-cyan)]/10 px-3.5 py-2.5 text-xs text-[var(--text-primary)]">
            Validation passed for{' '}
            <span className="font-semibold text-[var(--accent-cyan)]">
              {submittedEmail}
            </span>
            . Backend authentication is not connected yet.
          </div>
        )}

        <div className="pt-1 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Landing Page
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
