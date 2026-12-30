import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Welcome = () => {
    const navigate = useNavigate()

  return (
    <main className="relative min-h-dvh overflow-hidden bg-white">

      <div className="relative mx-auto min-h-dvh w-full max-w-[390px]">

        {/* Brand section */}
        <section className="absolute left-0 top-[15.05%] flex w-full flex-col items-center text-center">

          <img
            src="/images/PhiBe-logo.png"
            alt="PhiBe logo"
            className="h-[clamp(110px,34.6vw,135px)] w-[clamp(110px,32.6vw,127px)] rounded-[20px] object-contain"
          />

          <h1 className="absolute top-[145px] w-full font-heading text-3xl font-normal text-brown">
            PhiBe
          </h1>

          <p className="absolute top-[183px] w-full font-body text-base text-brown">
            Plan. Cook. Thrive
          </p>

        </section>

        {/* Hero section */}
        <section className="absolute left-0 top-[42.06%] h-[384px] w-full">

          {/* Decorative circles */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-[21px] h-96 w-64"
          >
            <div className="absolute left-0 top-[120px] size-64 rounded-full bg-gradient-to-b from-slate-500/80 via-slate-400/95 to-green-200/10 opacity-30" />

            <div className="absolute left-0 top-0 size-64 rounded-full bg-gradient-to-b from-slate-500/95 to-green-200/40 opacity-10" />
          </div>

          {/* Plate image */}
          <img
            src="/images/welcome-page-meal.png"
            alt="A colourful meal served on a plate"
            className="absolute left-[18%] top-0 z-10 h-[326px] w-[99.2%] rounded-[20px] object-contain"
          />

        </section>

        {/* Get Started button */}
        <section className="absolute bottom-[8.18%] left-1/2 w-[212px] -translate-x-1/2">

          <button
            type="button"
            onClick={() => navigate('/home')}
            className="flex w-full items-center justify-center gap-3 rounded-full bg-brown px-10 py-3.5 font-body text-sm font-semibold text-white transition-colors hover:bg-olive focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
          >
            <span>Get Started</span>
            <ArrowRight size={18} />
          </button>

        </section>

      </div>
    </main>
  )
}

export default Welcome