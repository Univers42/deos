// Home (PAGE_SPECIFICATIONS.md § Home): the scroll film (stage → Watch it rise → parts → materials), then
// specification and the closing band.
import { Specification } from '@/components/sections/Specification';
import { ScrollFilm } from '@/components/sections/Stage';
import { ClosingBand } from '@/components/ui/Shell';

export default function Home() {
  return (
    <>
      <ScrollFilm />
      <Specification />
      <ClosingBand />
    </>
  );
}
