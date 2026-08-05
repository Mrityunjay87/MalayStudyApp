import Link from 'next/link';
import LearningApp from '../components/LearningApp';

export default function Home() {
  return (
    <>
      <LearningApp />
      <Link
        href="/comics"
        style={{
          position: 'fixed',
          right: 18,
          bottom: 18,
          zIndex: 50,
          padding: '13px 18px',
          borderRadius: 999,
          background: '#e6753f',
          color: '#fff',
          fontWeight: 850,
          textDecoration: 'none',
          boxShadow: '0 12px 30px rgba(69, 42, 20, .22)'
        }}
      >
        Read NCERT Comics
      </Link>
    </>
  );
}
