import LightShell from '@/components/LightShell'

export default function AcademyLayout({ children }: { children: React.ReactNode }) {
  return <LightShell cta={{ label: 'Enquire', href: '#enquire' }}>{children}</LightShell>
}
