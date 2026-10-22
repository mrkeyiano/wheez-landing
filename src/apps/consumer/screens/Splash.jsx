// Screen: Splash
export default function Splash({ $ }) {
  return (
    <div
      data-screen-label="Splash"
      onClick={$.skipSplash}
      style={{ position: 'absolute', inset: '0', background: '#111111', cursor: 'pointer', zIndex: '35' }}
    >
      <div
        style={{
          position: 'absolute',
          inset: '0',
          background: '#FF0000',
          animation: 'wzBurst .7s cubic-bezier(.7,0,.2,1) both',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '18px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: '180px',
            height: '180px',
            margin: '-90px 0 0 -90px',
            borderRadius: '50%',
            border: '2px solid rgba(255,255,255,.5)',
            opacity: '0',
            animation: 'wzRing 1.4s ease-out .75s',
          }}
        ></div>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: '2px',
            fontFamily: "'Nunito',sans-serif",
            fontWeight: '900',
            fontSize: '68px',
            lineHeight: '.8',
            letterSpacing: '-.035em',
            color: '#fff',
          }}
        >
          <img
            src="/assets/wheez-w-white.png"
            alt="w"
            style={{
              height: '54px',
              width: 'auto',
              marginBottom: '2px',
              opacity: '0',
              animation: 'wzMark .75s cubic-bezier(.2,.8,.2,1) .55s forwards',
            }}
          />
          <span
            style={{
              display: 'inline-block',
              opacity: '0',
              animation: 'wzLetter .5s cubic-bezier(.2,.8,.2,1) 1.05s forwards',
            }}
          >
            h
          </span>
          <span
            style={{
              display: 'inline-block',
              opacity: '0',
              animation: 'wzLetter .5s cubic-bezier(.2,.8,.2,1) 1.13s forwards',
            }}
          >
            e
          </span>
          <span
            style={{
              display: 'inline-block',
              opacity: '0',
              animation: 'wzLetter .5s cubic-bezier(.2,.8,.2,1) 1.21s forwards',
            }}
          >
            e
          </span>
          <span
            style={{
              display: 'inline-block',
              opacity: '0',
              animation: 'wzLetter .5s cubic-bezier(.2,.8,.2,1) 1.29s forwards',
            }}
          >
            z
          </span>
        </div>
        <div
          style={{
            fontSize: '15px',
            fontWeight: '500',
            color: 'rgba(255,255,255,.9)',
            opacity: '0',
            animation: 'wzTag .5s ease 1.75s forwards',
          }}
        >
          Same food. Lower price.
        </div>
      </div>
    </div>
  );
}
