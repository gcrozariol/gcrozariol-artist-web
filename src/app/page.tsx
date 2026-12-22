import Image from "next/image";
import projects from "@/data/projects.json";
import { principles, services, site } from "@/data/site";
import ContactForm from "@/components/contact-form";
import DrumVideos from "@/components/drum-videos";
import { InstagramIcon, SpotifyIcon, YouTubeIcon } from "@/components/icons";
import ReleaseGrid from "@/components/release-grid";
import SiteHeader from "@/components/site-header";

function SectionHeading({
  eyebrow,
  children,
  id,
}: {
  eyebrow: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <div className="mb-10 lg:mb-14">
      <p className="mb-4 text-[0.7rem] uppercase tracking-[0.4em] text-accent">
        <span aria-hidden="true">— </span>
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-3xl font-light uppercase tracking-[0.1em] sm:text-5xl"
      >
        {children}
      </h2>
    </div>
  );
}

const wrap = "mx-auto w-full max-w-7xl px-5 lg:px-10";
const lead = "text-lg leading-relaxed text-fg/80";
const body = "leading-relaxed text-fg/70";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section
          aria-labelledby="hero-title"
          className="relative flex min-h-svh items-center justify-center overflow-hidden"
        >
          <Image
            src="/bg.jpg"
            alt="Guilherme Crozariol playing drums on stage under red light"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[30%_center]"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-black from-0% via-transparent via-12% to-black/60" />

          <div
            className={`${wrap} relative pb-32 pt-32 text-center text-white`}
          >
            <h1
              id="hero-title"
              className="font-display text-5xl font-light uppercase tracking-[0.18em] sm:text-7xl lg:text-8xl"
            >
              Guilherme
              <br className="sm:hidden" /> Crozariol
            </h1>
            <p className="mt-6 text-xs uppercase tracking-[0.4em] text-white/85 sm:text-sm">
              Drummer <span className="text-[#ff4d6d]">/</span> Recording &amp;
              Mixing Engineer <span className="text-[#ff4d6d]">/</span> Musician
            </p>
            <p className="mx-auto mt-10 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
              Bringing music to life through performance, recording, and sound.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="#work"
                className="bg-accent px-8 py-4 text-xs uppercase tracking-[0.3em] text-white transition-colors hover:bg-white hover:text-black"
              >
                Explore my work
              </a>
              <a
                href="#contact"
                className="border border-white/60 px-8 py-4 text-xs uppercase tracking-[0.3em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
              >
                Get in touch
              </a>
            </div>
          </div>
        </section>

        <a
          href="#work"
          aria-label="View selected work"
          className="grid grid-cols-5 md:grid-cols-10"
        >
          {projects.spotify.map((release) => (
            <span
              key={release.id}
              className="relative aspect-square overflow-hidden bg-surface-2"
            >
              <Image
                src={release.artwork}
                alt=""
                fill
                sizes="(min-width: 768px) 10vw, 20vw"
                className="object-cover grayscale transition duration-500 hover:grayscale-0"
              />
            </span>
          ))}
        </a>

        <section
          id="about"
          aria-labelledby="about-title"
          className="py-12 lg:py-24"
        >
          <div
            className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}
          >
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading eyebrow="About" id="about-title">
                Behind the kit, behind the desk
              </SectionHeading>
              <dl className="grid grid-cols-2 gap-6">
                <div className="border-t border-fg/20 pt-4">
                  <dt className="text-[0.65rem] uppercase tracking-[0.3em] text-fg/55">
                    Drumming
                  </dt>
                  <dd className="mt-2 font-display text-4xl font-light">
                    20+ <span className="text-base text-fg/60">years</span>
                  </dd>
                </div>
                <div className="border-t border-fg/20 pt-4">
                  <dt className="text-[0.65rem] uppercase tracking-[0.3em] text-fg/55">
                    Recording, production &amp; mixing
                  </dt>
                  <dd className="mt-2 font-display text-4xl font-light">
                    8+ <span className="text-base text-fg/60">years</span>
                  </dd>
                </div>
              </dl>
            </div>
            <div className="space-y-6">
              <p className={lead}>
                Music has been a part of my life for over two decades. What
                started behind a drum kit gradually evolved into a broader
                journey through recording, sound engineering, music production,
                and everything that happens between an idea and its final sound.
              </p>
              <p className={body}>
                As a drummer, I&apos;ve spent years developing my playing,
                working with different musicians, performing, and exploring the
                language of rock music. My musical roots are strongly connected
                to the sound and attitude of 80s, 90s, and 2000s rock.
              </p>
              <p className={body}>
                Over the years, I also developed a passion for the technical
                side of music. Recording and mixing became natural extensions of
                my musical background, allowing me to understand not only how a
                performance should feel, but also how to capture and translate
                that feeling into a record.
              </p>
              <p className={body}>
                I believe great recordings aren&apos;t necessarily about having
                more equipment, using more plugins, or following endless
                technical rules. They&apos;re about understanding the song,
                making intentional decisions, trusting your ears, and knowing
                when something simply feels right.
              </p>
              <p className={body}>
                Today, I combine my experience as a musician and engineer to
                help bring musical ideas to life, whether that&apos;s behind the
                drums, in the recording room, or behind the mixing desk.
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="services-title"
          className="border-y border-fg/10 bg-surface py-12 lg:py-24"
        >
          <div className={wrap}>
            <SectionHeading eyebrow="What I do" id="services-title">
              Three ways to work together
            </SectionHeading>
            <ul className="grid gap-px bg-fg/10 lg:grid-cols-3">
              {services.map((service, i) => (
                <li key={service.title} className="bg-surface">
                  <a
                    href={service.href}
                    className="group flex h-full flex-col gap-5 p-8 transition-colors hover:bg-fg/[0.04] lg:p-10"
                  >
                    <span className="font-display text-sm tracking-[0.3em] text-accent">
                      0{i + 1}
                    </span>
                    <h3 className="font-display text-2xl font-light uppercase tracking-[0.1em]">
                      {service.title}
                    </h3>
                    <p className="text-fg/90">{service.summary}</p>
                    <p className={`${body} text-sm`}>{service.body}</p>
                    {service.note && (
                      <p className="text-sm text-fg/55">{service.note}</p>
                    )}
                    <span className="mt-auto pt-4 text-[0.65rem] uppercase tracking-[0.3em] text-fg/60 transition-colors group-hover:text-accent">
                      See more →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="drumming"
          aria-labelledby="drumming-title"
          className="py-12 lg:py-24"
        >
          <div className={wrap}>
            <SectionHeading eyebrow="Drumming" id="drumming-title">
              Drum performances
            </SectionHeading>
            <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:gap-20">
              <p className={lead}>
                A collection of drum performances showcasing my approach to
                modern rock and metal, combining precision, dynamics, energy,
                and musical expression.
              </p>
              <p className={body}>
                From heavy grooves to intricate arrangements, my focus is always
                on delivering a performance that captures the character and
                intensity of each song. These recordings reflect my musical
                influences and the styles I enjoy exploring behind the drums.
              </p>
            </div>
            <DrumVideos videos={projects.youtube} />
            <p className="mt-12">
              <a
                href={site.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-fg/70 hover:text-fg"
              >
                <YouTubeIcon className="size-5" /> More on YouTube ↗
              </a>
            </p>
          </div>
        </section>

        <section
          id="mixing"
          aria-labelledby="mixing-title"
          className="border-y border-fg/10 bg-surface py-12 lg:py-24"
        >
          <div className={wrap}>
            <SectionHeading eyebrow="Recording & Mixing" id="mixing-title">
              Mixing is more than processing audio.
            </SectionHeading>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
              <div className="space-y-6">
                <p className={lead}>
                  I don&apos;t believe there&apos;s a universal formula for a
                  great mix.
                </p>
                <p className={body}>
                  Every song has its own personality, and every production
                  deserves an approach that respects its identity. Sometimes the
                  right decision involves sophisticated processing. Other times,
                  it&apos;s simply moving a fader, adjusting a frequency, or
                  leaving something untouched.
                </p>
                <p className={body}>
                  I&apos;m interested in understanding what the song needs
                  rather than trying to fit it into a predefined sound.
                </p>
                <blockquote className="border-l-2 border-accent pl-5 text-lg italic text-fg/85">
                  At the end of the day, I want the listener to connect with the
                  music, not think about the mixing process behind it.
                </blockquote>
              </div>
              <ol className="divide-y divide-fg/10 border-y border-fg/10">
                {principles.map((p, i) => (
                  <li key={p.title} className="flex gap-6 py-6">
                    <span className="font-display text-sm tracking-[0.3em] text-accent">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-sm uppercase tracking-[0.2em]">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-fg/65">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section
          id="work"
          aria-labelledby="work-title"
          className="py-12 lg:py-24"
        >
          <div className={wrap}>
            <SectionHeading eyebrow="Selected Work" id="work-title">
              Recording &amp; mixing
            </SectionHeading>
            <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:gap-20">
              <p className={lead}>
                A selection of music projects I&apos;ve had the opportunity to
                work on as a recording and mixing engineer.
              </p>
              <p className={body}>
                My work spans different styles and production approaches, from
                alternative and hard rock to heavier metal productions and live
                recordings. I approach every project with the same mindset:
                understand the music, respect the artist&apos;s vision, and make
                intentional decisions that bring out the best in the recording.
              </p>
            </div>
            <ReleaseGrid releases={projects.spotify} />
          </div>
        </section>

        <section
          aria-labelledby="why-title"
          className="border-y border-fg/10 bg-surface py-12 lg:py-24"
        >
          <div className={`${wrap} max-w-4xl text-center`}>
            <p className="mb-4 text-[0.7rem] uppercase tracking-[0.4em] text-accent">
              <span aria-hidden="true">— </span>Why I do this
            </p>
            <h2 id="why-title" className="sr-only">
              Why I do this
            </h2>
            <p className="font-display text-2xl font-light leading-snug sm:text-4xl">
              I&apos;ve always been fascinated by the process of making music.
            </p>
            <div className="mx-auto mt-10 max-w-2xl space-y-5 text-left sm:text-center">
              <p className={body}>
                The rehearsals, the mistakes, the experimentation, the recording
                sessions, the small adjustments that suddenly make everything
                click.
              </p>
              <p className={body}>
                I enjoy the technical side of sound just as much as the creative
                side of playing music. But what keeps me involved is the same
                thing that got me started: the feeling of creating something
                that connects with people.
              </p>
            </div>
          </div>
        </section>

        <section
          id="contact"
          aria-labelledby="contact-title"
          className="py-12 lg:py-24"
        >
          <div className={`${wrap} grid gap-14 lg:grid-cols-2 lg:gap-24`}>
            <div>
              <SectionHeading eyebrow="Contact" id="contact-title">
                Let&apos;s make something great.
              </SectionHeading>
              <div className="space-y-5">
                <p className={lead}>
                  Have a project in mind? Looking for a drummer, mixing
                  engineer, or someone to collaborate with on your next
                  production?
                </p>
                <p className={body}>
                  I&apos;d love to hear what you&apos;re working on. I&apos;m
                  always open to working with musicians and artists who care
                  about their music and want to create something meaningful.
                </p>
              </div>
              <a
                href={`mailto:${site.email}`}
                className="mt-10 inline-block border-b border-accent pb-1 text-lg tracking-wide hover:text-accent"
              >
                {site.email}
              </a>
              <ul className="mt-8 flex gap-5">
                {[
                  {
                    href: site.socials.instagram,
                    label: "Instagram",
                    Icon: InstagramIcon,
                  },
                  {
                    href: site.socials.spotify,
                    label: "Spotify",
                    Icon: SpotifyIcon,
                  },
                  {
                    href: site.socials.youtube,
                    label: "YouTube",
                    Icon: YouTubeIcon,
                  },
                ].map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="block text-fg/65 transition-colors hover:text-fg"
                    >
                      <Icon className="size-6" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-fg/10 py-8">
        <div
          className={`${wrap} flex flex-wrap items-center justify-between gap-4 text-[0.65rem] uppercase tracking-[0.3em] text-fg/55`}
        >
          <p>© {new Date().getFullYear()} Guilherme Crozariol</p>
          <a href="#top" className="hover:text-fg">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
