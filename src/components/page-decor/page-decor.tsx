type PageDecorProps = {
  webpSrcSet: string;
  imageSrc: string;
  imageSrcSet: string;
  width: number;
  height: number;
};

const PageDecor = ({
  webpSrcSet,
  imageSrc,
  imageSrcSet,
  width,
  height,
}: PageDecorProps): React.ReactElement => (
  <div className="decorated-page__decor" aria-hidden="true">
    <picture>
      <source type="image/webp" srcSet={webpSrcSet} />
      <img
        src={imageSrc}
        srcSet={imageSrcSet}
        width={width}
        height={height}
        alt=""
      />
    </picture>
  </div>
);

export default PageDecor;
