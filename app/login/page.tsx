import Image from 'next/image';
import hero from '@/public/campaign.webp';
import LoginForm from '@/app/ui/login-form';
import AcmeLogo from '@/app/ui/acme-logo';
import { Suspense } from 'react';
export const metadata = { title: 'تسجيل الدخول' };
export default function LoginPage() {
  return (
    <section className="wrap authPage">
      <div className="loginPanel">
        <div className="loginBrand">
          <AcmeLogo />
        </div>
        <Suspense fallback={<div role="status">جارٍ التحميل…</div>}>
          <LoginForm />
        </Suspense>
      </div>
      <div>
        <Image src={hero} alt="" placeholder="blur" fill sizes="50vw" />
      </div>
    </section>
  );
}
