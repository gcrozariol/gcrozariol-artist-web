import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import projects from "../data/projects.json";
import SpotifyCard from "@/components/spotify-card";
import YouTubeCard from "@/components/youtube-card";

export default function Home() {
  return (
    <>
      <main className="min-h-screen text-white">
        <div className="fixed inset-0 z-0">
          <Image
            src="/bg.jpg"
            alt="Artist background"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10">
          <header className="w-screen pl-12 py-12 bg-black">
            <p className="font-bold text-2xl">GUILHERME CROZARIOL</p>
            <span className="font-medium text-md">Drummer / Producer</span>
          </header>
          <article className="flex flex-col gap-10 py-10 px-10 lg:px-20">
            <p className="font-bold text-3xl">DRUMMING</p>
            <div className="px-5 lg:px-0">
              <Carousel className="w-full transition-all">
                <CarouselContent>
                  {projects.youtube.map((item) => (
                    <YouTubeCard key={item.id} item={item} />
                  ))}
                </CarouselContent>
                <CarouselPrevious className="bg-black" />
                <CarouselNext className="bg-black" />
              </Carousel>
            </div>
          </article>
          <article className="flex flex-col gap-10 px-10 lg:px-20 mb-20">
            <p className="font-bold text-3xl">PRODUCED / MIXED</p>
            <div className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid gap-5">
              {projects.spotify.map((item) => (
                <SpotifyCard key={item.id} url={item.url} />
              ))}
            </div>
          </article>
        </div>
      </main>
    </>
  );
}
