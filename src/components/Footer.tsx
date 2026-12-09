import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { DownloadPwAppButton } from './DownloadPwAppButton';

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <BrandLogo />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              High-precision UPSC CSE preparation by Physics Wallah. Structured Sankalp,
              Prahar &amp; Titan batches, Udaan booklets, Mains answer evaluation &amp;
              1-on-1 mentorship across English, Hinglish &amp; Hindi mediums.
            </p>
            <div className="mt-5">
              <DownloadPwAppButton className="min-h-[42px] px-5 py-2.5" />
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-xs font-semibold tracking-widest text-white uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white">
                  Home &amp; Lectures
                </Link>
              </li>
              <li>
                <Link to="/playlists" className="hover:text-white">
                  Playlists &amp; Player
                </Link>
              </li>
              <li>
                <Link to="/results" className="hover:text-white">
                  Results &amp; Toppers
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-white">
                  Aspirant FAQs
                </Link>
              </li>
              <li>
                <Link to="/start" className="hover:text-white">
                  Free UPSC Counseling
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-xs font-semibold tracking-widest text-white uppercase">
              UPSC Exams &amp; Info
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="https://www.pw.live/upsc/exams"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  UPSC Exams Hub
                </a>
              </li>
              <li>
                <a
                  href="https://www.pw.live/upsc/exams/upsc-syllabus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  UPSC CSE Syllabus
                </a>
              </li>
              <li>
                <a
                  href="https://www.pw.live/upsc/exams/upsc-pyq-paper"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  UPSC PYQ Papers
                </a>
              </li>
              <li>
                <a
                  href="https://www.pw.live/upsc/exams/master-upsc-current-affairs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Master Current Affairs
                </a>
              </li>
              <li>
                <a
                  href="https://www.pw.live/upsc/exams/udaan-notes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Udaan Notes
                </a>
              </li>
              <li>
                <a
                  href="https://www.pw.live/upsc/online-course/batches"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  PW UPSC Batches
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono-tech text-xs font-semibold tracking-widest text-white uppercase">
              UPSC Subjects
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              <li>
                <Link to="/playlists/upsc-polity-pyq" className="hover:text-white">
                  Polity &amp; Governance
                </Link>
              </li>
              <li>
                <Link to="/#playlists" className="hover:text-white">
                  Indian Economy
                </Link>
              </li>
              <li>
                <Link to="/#playlists" className="hover:text-white">
                  History &amp; Culture
                </Link>
              </li>
              <li>
                <Link to="/playlists/upsc-indian-geography" className="hover:text-white">
                  Geography
                </Link>
              </li>
              <li>
                <Link to="/#playlists" className="hover:text-white">
                  Environment &amp; Ecology
                </Link>
              </li>
              <li>
                <Link to="/#playlists" className="hover:text-white">
                  Science &amp; Tech
                </Link>
              </li>
              <li>
                <Link to="/#playlists" className="hover:text-white">
                  CSAT Paper-II
                </Link>
              </li>
              <li>
                <Link to="/playlists/upsc-editorial-discussion" className="hover:text-white">
                  Current Affairs
                </Link>
              </li>
              <li>
                <Link to="/#playlists" className="hover:text-white">
                  Ethics (GS-4)
                </Link>
              </li>
              <li>
                <Link to="/#playlists" className="hover:text-white">
                  Essay &amp; Answer Writing
                </Link>
              </li>
              <li>
                <Link to="/#playlists" className="hover:text-white">
                  Optional Subjects
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-zinc-900 pt-5 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} PW OnlyIAS · Physics Wallah. Built for UPSC Aspirants.</p>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://www.pw.live/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Physics Wallah (pw.live)
            </a>
            <span>·</span>
            <a
              href="https://www.pw.live/upsc"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              PW OnlyIAS
            </a>
            <span>·</span>
            <a
              href="https://www.pw.live/upsc/online-course/batches"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              UPSC Batches
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
