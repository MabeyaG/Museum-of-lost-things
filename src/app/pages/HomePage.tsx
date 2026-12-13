import { useRandomArtifact } from '../../hooks/useRandomArtifact'
import { artifacts } from '../../content/artifacts'
import { almostForgotten } from '../../content/almost-forgot'
import { PageTransition } from '../../components/layout/PageTransition'
import { Hero } from '../../components/home/Hero'
import { Statement } from '../../components/home/Statement'
import { FeaturedArtifact } from '../../components/home/FeaturedArtifact'
import { CollectionIndex } from '../../components/home/CollectionIndex'
import { RecentlyRecovered } from '../../components/home/RecentlyRecovered'
import { AlmostForgot } from '../../components/home/AlmostForgot'
import { ContributeInvite } from '../../components/home/ContributeInvite'
import { useArtifactOfTheDay } from '../../hooks/useArtifactOfTheDay'

export function HomePage() {
  const featured = useArtifactOfTheDay(artifacts)
  const showForgotten = useRandomArtifact()

  return (
    <PageTransition>
      <Hero onRandom={showForgotten} />
      <Statement />
      {featured && <FeaturedArtifact artifact={featured} />}
      <CollectionIndex artifacts={artifacts} />
      <RecentlyRecovered artifacts={artifacts} />
      <AlmostForgot items={almostForgotten} />
      <ContributeInvite />
    </PageTransition>
  )
}
