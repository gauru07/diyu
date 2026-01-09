import { StoryData } from '../types/story'
import ValuedPeople from '@/components/ValuedPeople'
import PhotoGallery from '@/components/PhotoGallery'
import MemoryPhoto from '@/components/MemoryPhoto'
import InteractiveQuestion from '@/components/InteractiveQuestion'
import BirthdayMessage from '@/components/BirthdayMessage'

export const storyData: StoryData = [
  {
    id: 0,
    title: 'HAPPY BIRTHDAY',
    emoji: '💕',
    backgroundImage: '/photos/image.jpg',
    content: (
      <div className="text-center space-y-4 md:space-y-6">
        <h2 className="text-4xl md:text-7xl font-bold text-glow animate-glow">
          DIYA 💕
        </h2>
        <div className="space-y-3 md:space-y-4">
          <p className="text-lg md:text-2xl text-pink-200">
            A Message From Your GAURAV 💌
          </p>
          <div className="space-y-2">
            <p className="text-base md:text-lg text-pink-300/90">
              Born: January 9, 2004
            </p>
            <p className="text-base md:text-lg text-pink-300/90">
              To the world, you&apos;re Diya. To your family, you&apos;re <span className="font-semibold text-pink-200">Khushi</span>.
            </p>
            <p className="text-base md:text-lg text-pink-300/90">
              To me, you&apos;re <span className="font-semibold text-pink-200">Buggu</span>, <span className="font-semibold text-pink-200">Baby</span>, <span className="font-semibold text-pink-200">Makhan</span>, <span className="font-semibold text-pink-200">Malayi</span>... and so much more.
            </p>
          </div>
          <p className="text-base md:text-xl text-pink-300/80 mt-4">
            Swipe or tap to continue…
          </p>
        </div>
      </div>
    ),
  },
  {
    id: 1,
    title: 'To My Strongest Girl',
    backgroundImage: '/photos/Screenshot-2026-01-08-at-8.11.52-PM.jpg',
    content: (
      <div className="space-y-6 md:space-y-8">
        <div className="space-y-4 md:space-y-6 text-center">
          <p className="text-lg md:text-2xl leading-relaxed text-pink-100 px-2">
            My <span className="font-semibold text-pink-200">Khushi</span>, you are the strongest person I know.
          </p>
          <p className="text-base md:text-xl leading-relaxed text-pink-200/90 px-2">
            Your resilience amazes me every single day. Through every challenge, you stand tall, 
            never letting anything break your spirit. You&apos;ve shown me what true strength looks like.
          </p>
          <p className="text-base md:text-xl leading-relaxed text-pink-200/90 px-2">
            Your strength isn&apos;t just physical—it&apos;s in your heart, your mind, and your beautiful soul. 
            It&apos;s in the way you face adversity with grace, the way you never give up, 
            and the way you inspire everyone around you.
          </p>
        </div>
        
        {/* Photo showcase */}
        <div className="flex justify-center mt-6">
          <MemoryPhoto
            src="/photos/Screenshot-2026-01-08-at-8.11.52-PM.jpg"
            alt="Your strength"
            delay={0.6}
          />
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: 'You Overcame Everything',
    backgroundImage: '/photos/Screenshot-2026-01-08-at-8.13.29-PM.jpg',
    content: (
      <div className="space-y-6 md:space-y-8">
        <div className="space-y-4 md:space-y-6 text-center">
          <p className="text-lg md:text-2xl leading-relaxed text-pink-100 px-2">
            My <span className="font-semibold text-pink-200">Khushi</span>, family struggles, health battles, distance—you&apos;ve faced it all.
          </p>
          <p className="text-base md:text-xl leading-relaxed text-pink-200/90 px-2">
            And yet, here you are, thriving. Not just surviving, but truly living. 
            You&apos;ve turned every challenge into a stepping stone.
          </p>
          <p className="text-base md:text-xl leading-relaxed text-pink-200/90 px-2">
            Every obstacle you&apos;ve overcome has made you the incredible woman you are today. 
            I&apos;m in awe of your journey, your strength, your spirit.
          </p>
        </div>
        
        {/* Birthday Message */}
        <div className="mt-6">
          <BirthdayMessage />
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: 'Your Valued People',
    backgroundImage: '/photos/Screenshot-2026-01-08-at-8.12.25-PM.jpg',
    content: <ValuedPeople />,
  },
  {
    id: 4,
    title: 'Punjab ❤️ Maharashtra',
    backgroundImage: '/photos/Screenshot-2026-01-08-at-8.12.18-PM.jpg',
    content: (
      <div className="space-y-6 md:space-y-8">
        <div className="space-y-4 md:space-y-6 text-center">
          <p className="text-lg md:text-2xl leading-relaxed text-pink-100 px-2">
            Distance means nothing when hearts are connected.
          </p>
          <p className="text-base md:text-xl leading-relaxed text-pink-200/90 px-2">
            From Punjab to Maharashtra, from one state to another, our love knows no boundaries.
          </p>
          <p className="text-base md:text-xl leading-relaxed text-pink-200/90 px-2">
            Every mile between us only makes me realize how much you mean to me. 
            You&apos;re worth every journey, every moment apart.
          </p>
        </div>
        
        {/* Photo Gallery */}
        <div className="mt-8">
          <PhotoGallery
            photos={[
              { src: '/photos/Screenshot-2026-01-08-at-8.12.18-PM.jpg', alt: 'India Gate memories' },
              { src: '/photos/Screenshot-2026-01-08-at-8.13.29-PM.jpg', alt: 'Temple visit' },
              { src: '/photos/Screenshot-2026-01-08-at-8.11.52-PM.jpg', alt: 'Together moments' },
            ]}
          />
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: 'My Happiness Is You',
    backgroundImage: '/photos/Screenshot-2026-01-08-at-8.12.47-PM.jpg',
    content: (
      <div className="space-y-6 md:space-y-8">
        <div className="space-y-4 md:space-y-6 text-center">
          <p className="text-lg md:text-2xl leading-relaxed text-pink-100 px-2">
            My <span className="font-semibold text-pink-200">Baby</span>, your unconditional support, your beautiful smile, your presence in my life—
          </p>
          <p className="text-base md:text-xl leading-relaxed text-pink-200/90 px-2">
            You are my happiness. You are my peace. You are my <span className="font-semibold text-pink-200">Makhan</span>—sweet, pure, and everything I need.
          </p>
          <p className="text-base md:text-xl leading-relaxed text-pink-200/90 px-2">
            On this special day—your 22nd birthday—I want you to know that you bring light to my world 
            in ways I never imagined possible. You&apos;re my <span className="font-semibold text-pink-200">Malayi</span>, my sweetness.
          </p>
        </div>
        
        {/* Interactive Question */}
        <div className="mt-8">
          <InteractiveQuestion
            question="What's one thing that made you smile today? 💕"
            placeholder="Share what brought you joy..."
          />
        </div>
        
        {/* Memory Photo */}
        <div className="flex justify-center mt-6">
          <MemoryPhoto
            src="/photos/image.jpg"
            alt="Our memories together"
            caption="Every moment with you is a treasure 💕"
            delay={0.5}
          />
        </div>
      </div>
    ),
  },
  {
    id: 6,
    title: "You're My Buggu",
    backgroundImage: '/photos/Screenshot-2026-01-08-at-8.13.16-PM.jpg',
    content: (
      <div className="space-y-6 md:space-y-8">
        <div className="space-y-4 md:space-y-6 text-center">
          <p className="text-2xl md:text-4xl font-bold text-glow animate-glow mb-3 md:mb-4 px-2">
            You&apos;re My Buggu 💕
          </p>
          <p className="text-lg md:text-2xl leading-relaxed text-pink-100 px-2">
            My love, my life, my everything.
          </p>
          <div className="space-y-3 px-2">
            <p className="text-base md:text-xl leading-relaxed text-pink-200/90">
              Happy 22nd Birthday, my beautiful <span className="font-semibold text-pink-200">Buggu</span>! 
              Today marks another year of your incredible journey.
            </p>
            <p className="text-base md:text-xl leading-relaxed text-pink-200/90">
              May this year bring you all the joy, success, and love you deserve. 
              You&apos;ve grown into such an amazing woman, and I&apos;m so proud of you.
            </p>
            <p className="text-base md:text-xl leading-relaxed text-pink-200/90">
              I love you more than words can express. Always and forever. ❤️
            </p>
          </div>
        </div>
        
        {/* Final Interactive Question */}
        <div className="mt-8">
          <InteractiveQuestion
            question="What's your biggest dream for this year? ✨"
            placeholder="Share your hopes and dreams..."
          />
        </div>
      </div>
    ),
    cta: 'CELEBRATE NOW',
  },
]

