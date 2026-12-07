import React, { useEffect, useState } from 'react';
import { Heart, Building2, Mail, Globe2, Info, CreditCard, Coffee } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { trpc } from '@/lib/trpc';
import { featureContentCopy } from '@/lib/featureContentCopy';

export default function Sponsor() {
  const { language } = useLanguage();
  const copy = (featureContentCopy[language] ?? featureContentCopy.en).sponsor;
  const [amount, setAmount] = useState('15');
  const [paymentMessage, setPaymentMessage] = useState('');
  const stripeDonationMutation = trpc.payments.createDonationStripeCheckout.useMutation();
  const paypalDonationMutation = trpc.payments.createPayPalDonationOrder.useMutation();
  const capturePaypalMutation = trpc.payments.capturePayPalDonationOrder.useMutation();
  const mailUrl = `mailto:tatik.space@gmail.com?subject=${encodeURIComponent(
    language === 'it' ? 'Contributo o partnership - Tatik.space' : 'Contribution or partnership - Tatik.space'
  )}`;
  const kofiUrl = 'https://ko-fi.com/tatikspace';
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get('order_id') || params.get('token');
    if (params.get('paypal') === 'success' && orderId) {
      capturePaypalMutation.mutate({ orderId }, {
        onSuccess: (result) => setPaymentMessage(result.captured
          ? (language === 'it' ? 'Donazione PayPal completata.' : 'PayPal donation completed.')
          : (language === 'it' ? 'Pagamento PayPal in elaborazione.' : 'PayPal payment is being processed.')),
        onError: () => setPaymentMessage(language === 'it' ? 'Impossibile confermare la donazione PayPal.' : 'Could not confirm the PayPal donation.'),
      });
    } else if (params.get('paypal') === 'cancelled') {
      setPaymentMessage(language === 'it' ? 'Pagamento PayPal annullato.' : 'PayPal payment cancelled.');
    } else if (params.get('payment') === 'stripe_success') {
      setPaymentMessage(language === 'it' ? 'Checkout Stripe completato. Il pagamento è in verifica.' : 'Stripe checkout completed. Payment is being verified.');
    } else if (params.get('payment') === 'stripe_cancelled') {
      setPaymentMessage(language === 'it' ? 'Pagamento Stripe annullato.' : 'Stripe payment cancelled.');
    }
  }, [language, capturePaypalMutation.mutate]);

  const parsedAmount = Math.round(Number(amount) * 100);
  const validAmount = Number.isInteger(parsedAmount) && parsedAmount >= 100 && parsedAmount <= 100000000;

  const startStripeDonation = async () => {
    if (!validAmount) return;
    try {
      const result = await stripeDonationMutation.mutateAsync({ amountCents: parsedAmount });
      window.location.assign(result.checkoutUrl);
    } catch {
      setPaymentMessage(language === 'it' ? 'Impossibile avviare il pagamento Stripe.' : 'Could not start Stripe payment.');
    }
  };

  const startPayPalDonation = async () => {
    if (!validAmount) return;
    try {
      const result = await paypalDonationMutation.mutateAsync({ amountCents: parsedAmount });
      window.location.assign(result.approvalUrl);
    } catch {
      setPaymentMessage(language === 'it' ? 'Impossibile avviare il pagamento PayPal.' : 'Could not start PayPal payment.');
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Globe2 className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{copy.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">{copy.intro}</p>
        </div>

        <Card className="mx-auto mb-8 max-w-3xl p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <div>
              <h2 className="text-xl font-bold">{copy.documentationTitle}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{copy.documentationIntro}</p>
            </div>
          </div>
          <ul className="mt-5 space-y-3 border-t pt-5 text-sm text-muted-foreground">
            {copy.sponsorshipPoints.map((point) => (
              <li key={point} className="flex gap-2">
                <span aria-hidden="true">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="mx-auto max-w-3xl p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <Heart className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div>
              <h2 className="text-xl font-bold">{copy.donateTitle}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{copy.donateIntro}</p>
            </div>
          </div>
          <div className="mt-5 border-t pt-5">
            <h3 className="mb-3 text-sm font-semibold">{copy.paymentTitle}</h3>
            {paymentMessage && (
              <p className="mb-3 rounded-md border border-primary/20 bg-primary/5 px-3 py-2 text-sm" role="status">
                {paymentMessage}
              </p>
            )}
            <label htmlFor="donation-amount" className="mb-2 block text-sm font-medium">{copy.customAmount}</label>
            <div className="mb-3">
              <p className="mb-2 text-xs font-medium text-muted-foreground">{copy.quickAmountsLabel}</p>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {[5, 15, 50, 150, 500, 1000].map((value) => (
                  <Button
                    key={value}
                    type="button"
                    size="sm"
                    variant={amount === String(value) ? 'default' : 'outline'}
                    onClick={() => setAmount(String(value))}
                    aria-pressed={amount === String(value)}
                  >
                    €{value.toLocaleString(language)}
                  </Button>
                ))}
              </div>
            </div>
            <Input
              id="donation-amount"
              type="number"
              min="1"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              className="mb-3"
            />
            <div className="mb-5 grid gap-3 sm:grid-cols-3">
              <Button type="button" onClick={() => void startStripeDonation()} disabled={!validAmount || stripeDonationMutation.isPending}>
                <CreditCard className="h-4 w-4" />
                {copy.stripe}
              </Button>
              <Button type="button" variant="outline" onClick={() => void startPayPalDonation()} disabled={!validAmount || paypalDonationMutation.isPending}>
                <Building2 className="h-4 w-4" />
                {copy.paypal}
              </Button>
              <Button asChild variant="outline">
                <a href={kofiUrl || 'https://ko-fi.com'} target="_blank" rel="noopener noreferrer">
                  <Coffee className="h-4 w-4" />
                  {kofiUrl ? copy.kofiDonate : copy.kofi}
                </a>
              </Button>
            </div>
            <p className="mb-4 text-sm text-muted-foreground">{copy.contactDescription}</p>
            <Button asChild variant="outline">
              <a href={mailUrl}>
                <Mail className="h-4 w-4" />
                <Building2 className="h-4 w-4" />
                {copy.contact}
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </main>
  );
}
