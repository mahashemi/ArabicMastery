import type { ReactNode } from 'react'

const Svg = ({ children, viewBox = '0 0 64 64', className = '' }: { children: ReactNode; viewBox?: string; className?: string }) => (
  <svg className={className} viewBox={viewBox} role="img" aria-hidden="true" focusable="false">{children}</svg>
)

export function HeroSprite() {
  return <Svg className="game-sprite game-hero" >
    <ellipse cx="32" cy="58" rx="19" ry="4" fill="#071513" opacity=".45"/>
    <path d="M17 56 21 37 43 37 48 56Z" fill="#b58a4b" stroke="#f0d39a" strokeWidth="2"/>
    <path d="M24 39 32 47 40 39 44 55H20Z" fill="#304e48"/>
    <path d="M22 30Q17 16 32 12Q47 16 42 30L39 39H25Z" fill="#d9b77b" stroke="#f4e2bd" strokeWidth="2"/>
    <path d="M20 24Q17 7 32 6Q48 8 44 25L39 20 25 20Z" fill="#304e48" stroke="#e0c58f" strokeWidth="2"/>
    <path d="M26 27h4m8 0h-4" stroke="#192e2a" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M29 33q3 2 6 0" fill="none" stroke="#845a3e" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M17 43 8 51m39-8 9 8" stroke="#d7b16e" strokeWidth="5" strokeLinecap="round"/>
    <path d="M25 55 23 62m16-7 2 7" stroke="#1b2926" strokeWidth="5" strokeLinecap="round"/>
    <path d="M46 35 55 23" stroke="#c7d8d1" strokeWidth="3" strokeLinecap="round"/>
    <path d="m53 24 5-7" stroke="#f0d28e" strokeWidth="2" strokeLinecap="round"/>
  </Svg>
}

export function EnemySprite({ kind = 'walker' }: { kind?: 'walker' | 'runner' | 'armored' | 'ranger' }) {
  return <Svg className={`game-sprite game-enemy enemy-sprite-${kind}`}>
    <ellipse cx="32" cy="58" rx="20" ry="4" fill="#071513" opacity=".5"/>
    {kind === 'runner' && <path d="M5 18 16 22M2 28 14 31M50 18 61 14M51 29 63 25" stroke="#d7a26c" strokeWidth="2.5" strokeLinecap="round" opacity=".9"/>}
    <path d="M13 55 17 34 25 27 42 27 49 37 52 55Z" fill="#526b54" stroke="#9ab18a" strokeWidth="2"/>
    <path d="M19 38 8 48m37-9 10 8" stroke="#6e8b68" strokeWidth="6" strokeLinecap="round"/>
    <path d="M19 24Q17 9 32 8Q48 10 46 27L42 39H20Z" fill="#82956b" stroke="#c2c99a" strokeWidth="2"/>
    <path d="M22 24 27 22m10 0 5 2" stroke="#27362b" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="27" cy="25" r="2" fill="#f3bd72"/><circle cx="38" cy="25" r="2" fill="#f3bd72"/>
    <path d="M27 33q5-5 10 0" fill="none" stroke="#26372c" strokeWidth="3" strokeLinecap="round"/>
    <path d="m24 54-3 8m18-8 4 8" stroke="#273b31" strokeWidth="6" strokeLinecap="round"/>
    {kind === 'armored' && <><path d="M16 35 32 29 48 35 45 52 32 58 19 52Z" fill="#75858b" stroke="#d3d9d4" strokeWidth="2.5"/><path d="m25 39 7-5 7 5-2 10h-10Z" fill="#c6a86e" stroke="#f0d7a0" strokeWidth="1.5"/></>}
    {kind === 'ranger' && <><path d="M49 32Q63 43 50 55" fill="none" stroke="#d8b46b" strokeWidth="3"/><path d="m50 43 12-8m-12 8 12 8" stroke="#e4d7b6" strokeWidth="1.5"/></>}
  </Svg>
}

export function AllySprite() {
  return <Svg className="game-sprite game-ally">
    <path d="M32 6 51 14 48 39 32 57 16 39 13 14Z" fill="#365b57" stroke="#e1c47f" strokeWidth="3"/>
    <path d="m32 13 12 5-2 18-10 12-10-12-2-18Z" fill="#d1b16e"/>
    <path d="m23 29 6 6 13-14" fill="none" stroke="#263d37" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
  </Svg>
}

export function ShellSprite() {
  return <Svg className="game-sprite game-shell">
    <path d="M32 5C17 5 8 18 10 34c2 14 12 23 22 25 10-2 20-11 22-25C56 18 47 5 32 5Z" fill="#b58c55" stroke="#f0d49b" strokeWidth="3"/>
    <path d="M32 10v43M15 25l34 15M49 25 15 40" stroke="#795a37" strokeWidth="2.5" opacity=".75"/>
    <path d="M21 19q11-10 22 0" fill="none" stroke="#f7e5b7" strokeWidth="3" strokeLinecap="round"/>
    <path d="m27 30 5-4 5 4-5 7Z" fill="#f3d48f"/>
  </Svg>
}

export function GuardianSprite() {
  return <Svg className="game-sprite game-guardian">
    <path d="M11 45Q2 26 18 17L25 7 34 15 47 10 52 25Q65 39 48 51L34 59 20 53Z" fill="#3c7770" stroke="#c3d6a0" strokeWidth="2.5"/>
    <path d="m19 21-9-12 17 6m20 6 10-12-4 21" fill="#d4b66e" stroke="#f2d89b" strokeWidth="2"/>
    <path d="M22 32q5-6 10 0m7 0q5-6 10 0" stroke="#f3d38c" strokeWidth="4" strokeLinecap="round"/>
    <path d="M30 43q6 5 12 0" fill="none" stroke="#183b39" strokeWidth="3" strokeLinecap="round"/>
    <path d="m16 48-7 8m39-8 7 8" stroke="#c0d29a" strokeWidth="5" strokeLinecap="round"/>
  </Svg>
}


export function SupportHeroSprite({ heroId }: { heroId: 'guardian' | 'ranger' | 'medic' | 'scholar' | 'warden' }) {
  const tones = { guardian: '#4c7770', ranger: '#7b8d61', medic: '#a65f68', scholar: '#766b9b', warden: '#a47a49' }
  return <svg className={`support-hero-sprite support-${heroId}`} viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="21" fill={tones[heroId]} stroke="#e5d19b" strokeWidth="2"/>
    {heroId === 'guardian' && <path d="M24 7 37 12 35 28 24 40 13 28 11 12Z" fill="none" stroke="#f4e4bc" strokeWidth="3" strokeLinejoin="round"/>}
    {heroId === 'ranger' && <><path d="M12 35 34 13M26 13h8v8" stroke="#f5e6bf" strokeWidth="3" strokeLinecap="round"/><path d="M11 24Q22 6 37 24" fill="none" stroke="#f5e6bf" strokeWidth="2"/></>}
    {heroId === 'medic' && <path d="M20 10h8v10h10v8H28v10h-8V28H10v-8h10Z" fill="#fff0d6"/>}
    {heroId === 'scholar' && <><path d="M10 13Q18 10 24 16Q30 10 38 13V34Q30 31 24 37Q18 31 10 34Z" fill="none" stroke="#f4e8cf" strokeWidth="2.5"/><path d="M24 16v21" stroke="#f4e8cf" strokeWidth="2"/></>}
    {heroId === 'warden' && <path d="m24 7 5 11 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2Z" fill="#f3dfb2"/>}
  </svg>
}

export function PickupSprite({ kind }: { kind: 'soldiers' | 'ammo' | 'weapon' | 'health' }) {
  return <Svg className={`game-pickup-icon pickup-icon-${kind}`}>
    {kind === 'soldiers' && <><path d="M32 8v48M8 32h48" stroke="currentColor" strokeWidth="10" strokeLinecap="round"/><circle cx="32" cy="32" r="23" fill="none" stroke="currentColor" strokeWidth="2.5"/></>}
    {kind === 'ammo' && <><path d="M18 13h28v39H18Z" fill="#7faac7" stroke="#e2eff8" strokeWidth="2"/><path d="M23 7h18v8H23Zm0 17h18v5H23Zm0 12h18v5H23Z" fill="#e1edf4"/></>}
    {kind === 'weapon' && <path d="m36 4-23 32h17l-3 24 24-36H34Z" fill="#f4bd78" stroke="#fff0c8" strokeWidth="2" strokeLinejoin="round"/>}
    {kind === 'health' && <path d="M32 55 9 33C-1 16 18 4 32 19 46 4 65 16 55 33Z" fill="#d9798d" stroke="#ffe0e4" strokeWidth="2.5"/>}
  </Svg>
}
