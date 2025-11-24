import { WebGLTunnel } from '~/features/webgl/components/WebGLTunnel'
import { Wrapper } from '~/shared/components/layout/Wrapper'
import { StarsScene } from './_components/StarsScene'

export default function Stars() {
  return (
    <Wrapper theme="light" lenis={{}} webgl>
      <div className="h-screen">Section 1</div>

      <WebGLTunnel>
        <StarsScene />
      </WebGLTunnel>
    </Wrapper>
  )
}
