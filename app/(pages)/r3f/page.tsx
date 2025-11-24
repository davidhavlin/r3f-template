import { TheatreProjectProvider } from '~/features/theatre/providers/TheatreProjectProvider'
import { Box } from '~/shared/components/3d/Box'
import { Wrapper } from '~/shared/components/layout/Wrapper'

export default function Home() {
  return (
    <TheatreProjectProvider id="Satus-R3f" config="/config/Satus-R3f.json">
      <Wrapper
        theme="red"
        className="font-mono uppercase"
        webgl={{ force: true }}
      >
        <div className="flex items-center justify-center grow">
          <Box className="size-[250px]" />
        </div>
      </Wrapper>
    </TheatreProjectProvider>
  )
}
