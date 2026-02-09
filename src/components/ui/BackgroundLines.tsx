export default function BackgroundLines() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">




            <div
                className="absolute top-[-50%] left-[10%] h-[200%] w-[1px] bg-neon/5 rotate-45"
                style={{ boxShadow: "0 0 15px rgba(0,255,136,0.1)" }}
            />

            <div
                className="absolute top-[-50%] left-[35%] h-[200%] w-[1px] bg-neon/5 rotate-45"
                style={{ boxShadow: "0 0 15px rgba(0,255,136,0.1)" }}
            />
            <div
                className="absolute top-[-50%] left-[60%] h-[200%] w-[1px] bg-neon/5 rotate-45"
                style={{ boxShadow: "0 0 20px rgba(0,255,136,0.2)" }}
            />

            <div
                className="absolute top-[-50%] left-[85%] h-[200%] w-[1px] bg-neon/3 rotate-45"
                style={{ boxShadow: "0 0 15px rgba(0,255,136,0.1)" }}
            />

        </div>
    );
}