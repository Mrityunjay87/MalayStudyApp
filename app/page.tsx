import Link from 'next/link';
import LearningApp from '../components/LearningApp';

const floatingLinkStyle = {
  zIndex: 50,
  padding: '13px 18px',
  borderRadius: 999,
  color: '#fff',
  fontWeight: 850,
  textDecoration: 'none',
  boxShadow: '0 12px 30px rgba(69, 42, 20, .22)'
} as const;

export default function Home() {
  return (
    <>
      <LearningApp />
      <div style={{ position: 'fixed', right: 18, bottom: 18, display: 'grid', gap: 10, zIndex: 50 }}>
        <Link href="/river" style={{ ...floatingLinkStyle, background: '#246b8e' }}>
          River Island GK
        </Link>
        <Link href="/culture" style={{ ...floatingLinkStyle, background: '#1d6b5b' }}>
          Indian Culture GK
        </Link>
        <Link href="/comics" style={{ ...floatingLinkStyle, background: '#e6753f' }}>
          Read NCERT Comics
        </Link>
      </div>
    </>
  );
}
