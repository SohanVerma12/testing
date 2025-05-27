import Image from 'next/image';
import { Container } from '@/components/landing/Container';
import zomoto from '../../assets/zomoto.png';
import swiggy from '../../assets/swiggy.png';
import paytm from '../../assets/paytm.png';
import razorpay from '../../assets/razorpay.png';
import googlemybussiness from '../../assets/googlemybussiness.png';
import logo from '../../assets/logo.png';

const integrations = [
  { name: 'Zomato', logoUrl: zomoto, hint: 'food delivery logo' },
  { name: 'Swiggy', logoUrl: swiggy, hint: 'food delivery logo' },
  { name: 'Paytm', logoUrl: paytm, hint: 'payment gateway logo' },
  { name: 'Razorpay', logoUrl: razorpay, hint: 'payment gateway logo' },
  { name: 'logo', logoUrl: logo, hint: 'accounting software logo' },
  { name: 'Google My Business', logoUrl: googlemybussiness, hint: 'business listing logo' },
];

export function IntegrationsSection() {
  return (
    <Container id="integrations" className="bg-secondary/30">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          Seamless Integrations
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/70">
          Connect Grendel Graphs with your favorite tools to streamline operations and enhance customer experience.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
        {integrations.map((integration) => (
          <div key={integration.name} className="flex justify-center" title={integration.name}>
            <Image
              src={integration.logoUrl}
              alt={`${integration.name} logo`}
              width={150}
              height={60}
              objectFit="contain"
              data-ai-hint={integration.hint}
              className="opacity-70 hover:opacity-100 transition-opacity duration-300"
            />
          </div>
        ))}
      </div>
    </Container>
  );
}
