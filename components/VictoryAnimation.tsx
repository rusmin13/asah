import React from 'react';

const TrophyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-yellow-300 drop-shadow-[0_4px_4px_rgba(0,0,0,0.4)]" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M11.3,2.05c0.1-0.5,0.6-0.8,1.1-0.7c0.5,0.1,0.8,0.6,0.7,1.1l-0.6,2.5h1.1c0.5,0,1,0.4,1,1v0.5c0,0.5-0.4,1-1,1h-1.3l-0.2,0.8c-0.1,0.5-0.6,0.8-1.1,0.7c-0.5-0.1-0.8-0.6-0.7-1.1L11,7.1H9l-0.6,2.5c-0.1,0.5-0.6,0.8-1.1,0.7c-0.5-0.1-0.8-0.6-0.7-1.1l0.2-0.8H5.5c-0.5,0-1-0.4-1-1V5.5c0-0.5,0.4-1,1-1h1.1l-0.6-2.5c-0.1-0.5,0.2-1,0.7-1.1c0.5-0.1,1,0.2,1.1,0.7L8.4,4h3.2L11.3,2.05z" clipRule="evenodd" />
      <path d="M12.5,10.1c-0.4-0.2-0.8-0.2-1.2-0.2h-2.6c-0.4,0-0.8,0.1-1.2,0.2C6.4,10.6,5.5,11.7,5.5,13v1.5c0,0.2,0.2,0.4,0.4,0.4h8.1c0.2,0,0.4-0.2,0.4-0.4V13C14.5,11.7,13.6,10.6,12.5,10.1z" />
      <path d="M14,16H6c-0.5,0-1,0.4-1,1v1h10v-1C15,16.4,14.5,16,14,16z" />
    </svg>
);


export const VictoryAnimation: React.FC = () => {
    return (
        <div className="relative flex flex-col items-center justify-center -mt-8 mb-4">
            <div className="trophy-container animate-trophy-pop-in z-10">
                <TrophyIcon />
            </div>
            {[...Array(15)].map((_, i) => {
                // Fix: Cast style object to React.CSSProperties to allow for custom CSS properties.
                const fireworkStyle = {
                    '--i': i,
                    top: `${Math.random() * 80}%`,
                    left: `${Math.random() * 90 + 5}%`,
                    animationDelay: `${Math.random() * 1.5}s`,
                } as React.CSSProperties;
                return (
                    <div
                        key={i}
                        className="firework absolute"
                        style={fireworkStyle}
                    ></div>
                );
            })}
            <style>{`
                @keyframes trophy-pop-in {
                    0% { transform: scale(0) rotate(-15deg); opacity: 0; }
                    60% { transform: scale(1.1) rotate(5deg); opacity: 1; }
                    100% { transform: scale(1) rotate(0deg); }
                }
                .animate-trophy-pop-in {
                    animation: trophy-pop-in 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
                }

                .firework {
                    width: 5px;
                    height: 5px;
                    border-radius: 50%;
                    box-shadow: 0 0 5px hsl(var(--hue, 0), 100%, 70%), 0 0 10px hsl(var(--hue, 0), 100%, 70%);
                    background-color: hsl(var(--hue, 0), 100%, 70%);
                    opacity: 0;
                    animation: firework-burst 1.2s ease-out forwards;
                }
                
                .firework:nth-child(3n) { --hue: 30; }
                .firework:nth-child(3n + 1) { --hue: 210; }
                .firework:nth-child(3n + 2) { --hue: 120; }
                .firework:nth-child(7n) { --hue: 330; }


                @keyframes firework-burst {
                    0% {
                        transform: scale(0.1);
                        opacity: 1;
                    }
                    30% {
                        opacity: 1;
                    }
                    100% {
                        transform: scale(20) rotate(360deg);
                        opacity: 0;
                    }
                }
            `}</style>
        </div>
    );
};
