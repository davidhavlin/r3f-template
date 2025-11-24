'use client'

import {
  GradientTexture,
  GradientType,
  OrbitControls,
  PerspectiveCamera,
} from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import type { ShaderMaterial } from 'three'
import {
  AdditiveBlending,
  BackSide,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
} from 'three'
import { Group } from '~/features/theatre/components-webgl/Group'

const STARFIELD_VERTEX = `
  attribute float aSize;
  attribute float aPhase;
  attribute float aPersistent;
  varying float vPhase;
  varying float vPersistent;

  void main() {
    vPhase = aPhase;
    vPersistent = aPersistent;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float size = aSize * (300.0 / -mvPosition.z);
    gl_PointSize = max(size, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const STARFIELD_FRAGMENT = `
  precision highp float;

  uniform float uTime;
  uniform float uFadeDuration;
  uniform float uTwinkleContrast;
  uniform float uGlowStrength;
  uniform float uGlowFalloff;
  uniform vec3 uColor;
  uniform vec3 uGlowColor;

  varying float vPhase;
  varying float vPersistent;

  float pulse() {
    float cycle = fract(vPhase + uTime / uFadeDuration);
    float fadeIn = smoothstep(0.0, 0.2, cycle);
    float fadeOut = 1.0 - smoothstep(0.7, 1.0, cycle);
    return fadeIn * fadeOut;
  }

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float dist = length(uv);

    if (dist > 0.5) {
      discard;
    }

    float pulseValue = mix(pulse(), 1.0, vPersistent);
    float twinkle = pow(pulseValue, uTwinkleContrast);

    float core = smoothstep(0.5, 0.0, dist * 2.0);
    float glow = pow(smoothstep(0.5, 0.0, dist), uGlowFalloff) * uGlowStrength;
    vec3 color = mix(uColor, uGlowColor, glow);

    float alpha = clamp(core * twinkle + glow * 0.45, 0.0, 1.0);
    float brightness = twinkle + glow * 0.65;

    gl_FragColor = vec4(color * brightness, alpha);
  }
`

interface StarFieldProps {
  count?: number
  radius?: number
  minRadius?: number
  persistentRatio?: number
  minSize?: number
  maxSize?: number
  fadeDuration?: number
  twinkleContrast?: number
  twinkleSpeed?: number
  glowStrength?: number
  glowFalloff?: number
  color?: string
  glowColor?: string
  frontOnly?: boolean
  forwardConeAngle?: number
}

function StarField({
  count = 2000,
  radius = 80,
  minRadius = 20,
  persistentRatio = 0.12,
  minSize = 0.4,
  maxSize = 1.6,
  fadeDuration = 3.2,
  twinkleContrast = 1.35,
  twinkleSpeed = 1.15,
  glowStrength = 1.4,
  glowFalloff = 1.25,
  color = '#9fb7ff',
  glowColor = '#f9fbff',
  frontOnly = true,
  forwardConeAngle = 160,
}: StarFieldProps) {
  const materialRef = useRef<ShaderMaterial | null>(null)

  const geometry = useMemo(() => {
    const geo = new BufferGeometry()
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const phases = new Float32Array(count)
    const persistence = new Float32Array(count)
    const clampedMinRadius = Math.min(Math.max(minRadius, 0), radius - 0.01)
    const coneAngle = Math.min(Math.max(forwardConeAngle, 1), 179.999)
    const cosHalfAngle = Math.cos((coneAngle * Math.PI * 0.5) / 180)

    function pickDirection() {
      while (true) {
        const z = Math.random() * 2 - 1
        const theta = Math.random() * Math.PI * 2
        const r = Math.sqrt(Math.max(0, 1 - z * z))
        const x = r * Math.cos(theta)
        const y = r * Math.sin(theta)

        if (!frontOnly) {
          return { x, y, z }
        }

        if (-z >= cosHalfAngle) {
          return { x, y, z }
        }
      }
    }

    for (let i = 0; i < count; i += 1) {
      const dir = pickDirection()
      const distance =
        clampedMinRadius +
        (radius - clampedMinRadius) * Math.cbrt(Math.random())
      const index = i * 3
      positions[index] = distance * dir.x
      positions[index + 1] = distance * dir.y
      positions[index + 2] = distance * dir.z

      sizes[i] = minSize + Math.random() * (maxSize - minSize)
      phases[i] = Math.random()
      persistence[i] = Math.random() < persistentRatio ? 1 : 0
    }

    geo.setAttribute('position', new Float32BufferAttribute(positions, 3))
    geo.setAttribute('aSize', new Float32BufferAttribute(sizes, 1))
    geo.setAttribute('aPhase', new Float32BufferAttribute(phases, 1))
    geo.setAttribute('aPersistent', new Float32BufferAttribute(persistence, 1))

    return geo
  }, [
    count,
    radius,
    minRadius,
    minSize,
    maxSize,
    persistentRatio,
    frontOnly,
    forwardConeAngle,
  ])

  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uFadeDuration: { value: 0 },
      uTwinkleContrast: { value: 0 },
      uGlowStrength: { value: 0 },
      uGlowFalloff: { value: 0 },
      uColor: { value: new Color() },
      uGlowColor: { value: new Color() },
    }),
    []
  )

  useEffect(() => {
    uniforms.uFadeDuration.value = fadeDuration
  }, [fadeDuration, uniforms])

  useEffect(() => {
    uniforms.uTwinkleContrast.value = twinkleContrast
  }, [twinkleContrast, uniforms])

  useEffect(() => {
    uniforms.uGlowStrength.value = glowStrength
  }, [glowStrength, uniforms])

  useEffect(() => {
    uniforms.uGlowFalloff.value = glowFalloff
  }, [glowFalloff, uniforms])

  useEffect(() => {
    uniforms.uColor.value.set(color)
  }, [color, uniforms])

  useEffect(() => {
    uniforms.uGlowColor.value.set(glowColor)
  }, [glowColor, uniforms])

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta * twinkleSpeed
    }
  })

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={STARFIELD_VERTEX}
        fragmentShader={STARFIELD_FRAGMENT}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  )
}

interface SpaceGradientProps {
  innerColor?: string
  outerColor?: string
  radius?: number
  radialPower?: number
  verticalPower?: number
  radialWeight?: number
}

function SpaceGradient({
  innerColor = '#0c153e',
  outerColor = '#010109',
  radius = 200,
  radialPower = 2.4,
  verticalPower = 1.6,
  radialWeight = 0.7,
}: SpaceGradientProps) {
  const uniforms = useMemo(
    () => ({
      uInnerColor: { value: new Color() },
      uOuterColor: { value: new Color() },
      uRadialPower: { value: 0 },
      uVerticalPower: { value: 0 },
      uRadialWeight: { value: 0 },
    }),
    []
  )

  useEffect(() => {
    uniforms.uInnerColor.value.set(innerColor)
  }, [innerColor, uniforms])

  useEffect(() => {
    uniforms.uOuterColor.value.set(outerColor)
  }, [outerColor, uniforms])

  useEffect(() => {
    uniforms.uRadialPower.value = radialPower
  }, [radialPower, uniforms])

  useEffect(() => {
    uniforms.uVerticalPower.value = verticalPower
  }, [verticalPower, uniforms])

  useEffect(() => {
    uniforms.uRadialWeight.value = radialWeight
  }, [radialWeight, uniforms])

  return (
    // <mesh scale={-1}>
    //   <sphereGeometry args={[radius, 32, 32]} />
    //   <meshBasicMaterial side={BackSide}>
    //     <GradientTexture
    //       stops={[0, 0.5, 1]} // As many stops as you want
    //       colors={['aquamarine', 'hotpink', 'black']} // Colors need to match the number of stops
    //       size={16} // Size (height) is optional, default = 1024
    //       width={16} // Width of the canvas producing the texture, default = 16
    //       type={GradientType.Radial} // The type of the gradient, default = GradientType.Linear
    //       innerCircleRadius={1} // Optional, the radius of the inner circle of the gradient, default = 0
    //       outerCircleRadius={'auto'} // Optional, the radius of the outer circle of the gradient, default = auto
    //     />
    //   </meshBasicMaterial>
    // </mesh>
    <mesh scale={1000} position={[0, 0, -200]}>
      <planeGeometry />
      <meshBasicMaterial>
        <GradientTexture
          stops={[0, 0.5, 1]} // As many stops as you want
          colors={['grey', 'hotpink', 'black']} // Colors need to match the number of stops
          size={16} // Size (height) is optional, default = 1024
          width={16} // Width of the canvas producing the texture, default = 16
          type={GradientType.Radial} // The type of the gradient, default = GradientType.Linear
          innerCircleRadius={1} // Optional, the radius of the inner circle of the gradient, default = 0
          outerCircleRadius={'auto'} // Optional, the radius of the outer circle of the gradient, default = auto
        />
      </meshBasicMaterial>
    </mesh>
  )
}

export function StarsScene() {
  return (
    <group>
      <PerspectiveCamera makeDefault position={[0, 0, 4.5]} fov={50} />

      <SpaceGradient
        innerColor="#CA2A31"
        outerColor="#03030c"
        radialPower={3}
        verticalPower={1.2}
        radialWeight={0.75}
        radius={180}
      />
      <StarField
        count={1000}
        radius={140}
        minRadius={35}
        persistentRatio={0.18}
        minSize={0.35}
        maxSize={1.8}
        frontOnly
        forwardConeAngle={150}
      />

      <OrbitControls />

      <Group theatreKey="scene-1-box">
        <mesh>
          <boxGeometry />
          <meshBasicMaterial color="red" />
        </mesh>
      </Group>
    </group>
  )
}
