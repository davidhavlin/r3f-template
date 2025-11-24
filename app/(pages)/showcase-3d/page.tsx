import { Wrapper } from '~/shared/components/layout/Wrapper'
import { AnimatedGradientSection } from './_components/AnimatedGradientSection'
import { BoxTransformSection } from './_components/BoxTransformSection'
import { CanvasArchitectureSection } from './_components/CanvasArchitectureSection'
import { HeroSection } from './_components/HeroSection'
import { ToolsSection } from './_components/ToolsSection'

export default function Showcase3D() {
  return (
    <Wrapper
      theme="dark"
      lenis={{}}
      webgl={{ force: true }}
      className="mt-header-height o-pt-48 flex flex-col o-gap-y-80"
    >
      <HeroSection />
      <CanvasArchitectureSection />
      <BoxTransformSection />
      <AnimatedGradientSection />
      <ToolsSection />
    </Wrapper>
  )
}
