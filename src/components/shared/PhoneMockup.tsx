type PhoneMockupProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  frameClassName?: string;
  viewportClassName?: string;
  silhouetteClassName?: string;
};

const PhoneMockup = ({
  src,
  alt,
  width,
  height,
  priority = false,
  className = "",
  frameClassName = "rounded-[30px] p-[6.5px] md:rounded-[34px] md:p-[7px] lg:rounded-[40px] lg:p-2",
  viewportClassName = "rounded-[23.5px] md:rounded-[27px] lg:rounded-[32px]",
  silhouetteClassName = "translate-x-[9px] translate-y-[11px] rounded-[30px] md:rounded-[34px] lg:translate-x-[10px] lg:translate-y-[12px] lg:rounded-[40px]",
}: PhoneMockupProps) => {
  return (
    <div className={`relative select-none ${className}`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-ink/12 ${silhouetteClassName}`}
      />
      <div className={`relative h-full w-full bg-ink ${frameClassName}`}>
        <div className={`h-full w-full overflow-hidden bg-cream ${viewportClassName}`}>
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding={priority ? "sync" : "async"}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
};

export default PhoneMockup;
