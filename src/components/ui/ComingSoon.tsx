import { Link } from '@/i18n/navigation';
import Breadcrumb from '@/components/ui/Breadcrumb';

type ComingSoonProps = {
  homeLabel: string;
  title: string;
  badge: string;
  intro: string;
  body: string;
  cta: { label: string; href: `/${string}` };
};

/** Lightweight placeholder layout for pages that aren't live yet (Pricing, API). */
export default function ComingSoon({ homeLabel, title, badge, intro, body, cta }: ComingSoonProps) {
  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Breadcrumb items={[{ label: homeLabel, href: '/' }, { label: title }]} />

        <div className="mt-10 text-center">
          <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full border border-blue-200">
            🚧 {badge}
          </span>
          <h1 className="mt-5 text-4xl font-bold text-slate-900">{title}</h1>
        </div>

        <div className="mt-10 max-w-xl mx-auto bg-slate-50 border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
          <p className="text-lg font-medium text-slate-800">{intro}</p>
          <p className="mt-4 text-slate-500 leading-relaxed">{body}</p>
          <Link
            href={cta.href}
            className="mt-8 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            {cta.label} →
          </Link>
        </div>
      </div>
    </div>
  );
}
