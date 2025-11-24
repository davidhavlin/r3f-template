import { Wrapper } from '~/shared/components/layout/Wrapper'
import { DeviceDetectionSection } from './_components/DeviceDetectionSection'
import { HeroSection } from './_components/HeroSection'
import { PrefetchSection } from './_components/PrefetchSection'
import { ResponsiveGridSection } from './_components/ResponsiveGridSection'
import { ScrollTriggerSection } from './_components/ScrollTriggerSection'
import { ThemeTokensSection } from './_components/ThemeTokensSection'
import { TypographySection } from './_components/TypographySection'

export default function Showcase() {
  return (
    <Wrapper theme="light" lenis={{}}>
      <HeroSection />
      <ThemeTokensSection />
      <TypographySection />
      <ResponsiveGridSection />
      <ScrollTriggerSection />
      <DeviceDetectionSection />
      <PrefetchSection />
    </Wrapper>
  )
}
