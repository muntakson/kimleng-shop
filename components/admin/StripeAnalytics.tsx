'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function StripeAnalytics() {
  const [stripeEnabled, setStripeEnabled] = useState(false);

  useEffect(() => {
    // Check if Stripe is configured
    setStripeEnabled(!!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
  }, []);

  if (!stripeEnabled) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Stripe Analytics</CardTitle>
          <CardDescription>
            Connect your Stripe account to view payment analytics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Stripe integration is not configured. Add your Stripe keys to .env to enable payment analytics.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Stripe Analytics
          <Button
            variant="outline"
            size="sm"
            asChild
          >
            <a
              href="https://dashboard.stripe.com/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              View Full Dashboard
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </CardTitle>
        <CardDescription>
          Payment and transaction insights from Stripe
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border p-4">
            <p className="text-sm font-medium text-muted-foreground">Total Payments</p>
            <p className="text-2xl font-bold">View in Stripe</p>
            <p className="text-xs text-muted-foreground mt-1">
              Last 30 days
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <p className="text-sm font-medium text-muted-foreground">Success Rate</p>
            <p className="text-2xl font-bold">View in Stripe</p>
            <p className="text-xs text-muted-foreground mt-1">
              Last 30 days
            </p>
          </div>

          <div className="rounded-lg border p-4">
            <p className="text-sm font-medium text-muted-foreground">Failed Payments</p>
            <p className="text-2xl font-bold">View in Stripe</p>
            <p className="text-xs text-muted-foreground mt-1">
              Last 30 days
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-muted/50 p-4">
          <h4 className="text-sm font-medium mb-2">Quick Actions</h4>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" asChild>
              <a
                href="https://dashboard.stripe.com/payments"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Payments
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a
                href="https://dashboard.stripe.com/customers"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Customers
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a
                href="https://dashboard.stripe.com/webhooks"
                target="_blank"
                rel="noopener noreferrer"
              >
                Manage Webhooks
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a
                href="https://dashboard.stripe.com/settings/account"
                target="_blank"
                rel="noopener noreferrer"
              >
                Account Settings
              </a>
            </Button>
          </div>
        </div>

        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-950">
          <p className="text-sm">
            💡 <strong>Pro Tip:</strong> Use the Stripe Dashboard to view detailed payment analytics,
            manage refunds, handle disputes, and monitor your account health.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
