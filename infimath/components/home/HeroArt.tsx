import { type Media } from "@/lib/content";
import { responsive, SIZES } from "@/lib/images";

// Hình minh họa bên phải banner: ảnh hoặc video kèm các nét trang trí.
export function HeroArt({ slide, media }: { slide: number; media: Media }) {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-orb" />
      <div className="outer-orbit" />
      <svg
        viewBox="0 0 620 550"
        className="sketches"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g className="fly">
          <g transform="translate(-45 -8) rotate(-11 110 140)" stroke="#00b6ab">
            <path
              d="M-15 228C59 251 110 201 85 188C56 174 54 228 104 205Q139 187 156 132"
              strokeWidth="2"
              strokeDasharray="6 7"
              className="trail"
            />
            <g transform="translate(105 105) rotate(-9)" strokeWidth="3">
              <path fill="#fff" d="M0 0 L93 11 L23 53 L26 23Z" />
              <path fill="#9de4e0" d="M26 23 L93 11 L42 33 L23 53Z" />
              <path d="M42 33 L56 54 L93 11Z" fill="#fff" />
            </g>
          </g>
        </g>
        <g stroke="#ffb52d" strokeWidth="6" className="rays">
          <path d="M246 75l-7 -22m23 20 8 -25m9 32 19 -14" />
        </g>
        <g
          transform="translate(577 251) rotate(12)"
          stroke="#00b6ab"
          strokeWidth="3.1"
          className="drift"
        >
          <path d="m0 0 46 34 -49 11Z M-2 36l11 -2 2 9" />
          <path strokeDasharray="4 5" strokeWidth="1.7" d="M0 0 11 43" />
        </g>
        <path
          className="twinkle"
          d="M82 289l4 15 14 4-14 4-4 15-5-15-14-4 14-4Z"
          fill="#ffb52d"
        />
        <path
          className="twinkle late"
          d="M564 91l5 14 15 5-15 4-5 15-5-15-15-4 15-5Z"
          fill="#00b6ab"
        />
        <g
          transform="translate(585 359) rotate(16)"
          stroke="#FFF"
          strokeWidth="4"
        >
          <path d="M-10 0h20 M0 -10v20" />
        </g>
      </svg>
      {media.type === "video" ? (
        <div className="hero-photo" key={slide}>
          <video
            src={media.src}
            poster={media.poster}
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      ) : media.cutout ? (
        <img
          className="students"
          alt=""
          src={media.src}
          {...responsive(media.src, SIZES.hero)}
          fetchPriority="high"
          width="1402"
          height="1122"
        />
      ) : (
        <div className="hero-photo" key={slide}>
          <img alt="" src={media.src} {...responsive(media.src, SIZES.hero)} />
        </div>
      )}
      <div className="formula f-one">π</div>
      <div className="formula f-two">x²</div>
      <div className="math-note">a² + b² = c²</div>
      <span className="bubble little" />
      <span className="bubble big" />
    </div>
  );
}
