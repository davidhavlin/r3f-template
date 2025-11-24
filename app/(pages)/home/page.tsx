import { Wrapper } from '~/shared/components/layout/Wrapper'

export default function Home() {
  return (
    <Wrapper theme="light" lenis={{}} webgl>
      <div className="h-screen bg-primary">Section 1</div>
      <div className="h-screen bg-black text-contrast flex items-center justify-center">
        <h1>Section 2</h1>

        <div className="mobile-only">mobile only</div>
        <div className="desktop-only">desktop only</div>

        <div className="dr-w-200 dr-h-100 dr-p-16">
          {/* 200px width, 100px height, 16px padding - scales with viewport */}
        </div>
      </div>
      <div className="h-screen bg-red">Section 3</div>

      <div className="h-screen bg-purple">Section 4</div>
      <div className="h-screen bg-blue">Section 5</div>
      <div className="h-screen bg-secondary">Section 6</div>
      <div className="h-screen bg-green">Section 7</div>
      <div className="h-screen bg-pink">Section 8</div>
      <div className="h-screen bg-contrast">Section 9</div>
      <div className="h-screen bg-white">Section 10</div>
    </Wrapper>
  )
}
